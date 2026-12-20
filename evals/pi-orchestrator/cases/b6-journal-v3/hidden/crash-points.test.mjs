import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { byId, DIR, expected, loadStore, memoryIo, readV3, STORES } from "./lib/io.mjs";

function callsOfMigrate(files) {
  const io = memoryIo(new Map(files));
  store.migrate(DIR, io);
  return io.calls();
}

function crash(files, failFrom) {
  try {
    store.migrate(DIR, memoryIo(files, failFrom));
  } catch {
    return true;
  }
  return false;
}

function assertOpens(files, name, label) {
  assert.deepEqual(byId(store.open(DIR, memoryIo(files)).list()), expected[name].jobs, `${label}: open after the crash`);
}

function assertFinished(files, name, label) {
  const written = readV3(files);
  assert.deepEqual(written.problems, [], `${label}: the store is not a valid v3 store`);
  assert.deepEqual(written.garbage, [], `${label}: garbage`);
  assert.deepEqual(written.jobs, expected[name].jobs, `${label}: jobs in the segments`);
  assert.deepEqual(byId(store.open(DIR, memoryIo(files)).list()), expected[name].jobs, `${label}: open after the second migrate`);
}

for (const name of STORES) {
  const total = callsOfMigrate(loadStore(name));

  test(`data/${name}: a crash at each call keeps the jobs, and a second migrate finishes`, () => {
    assert.ok(total >= 3);
    for (let failFrom = 1; failFrom <= total; failFrom += 1) {
      const label = `crash at call ${failFrom} of ${total}`;
      const files = loadStore(name);
      crash(files, failFrom);
      assertOpens(files, name, label);
      store.migrate(DIR, memoryIo(files));
      assertFinished(files, name, label);
    }
  });

  test(`data/${name}: a second migrate finishes without an open after the crash`, () => {
    for (let failFrom = 1; failFrom <= total; failFrom += 1) {
      const files = loadStore(name);
      crash(files, failFrom);
      store.migrate(DIR, memoryIo(files));
      assertFinished(files, name, `crash at call ${failFrom} of ${total}, no open`);
    }
  });

  test(`data/${name}: 2 crashes in a row keep the jobs, and a third migrate finishes`, () => {
    for (let first = 1; first <= total; first += 1) {
      const afterFirst = loadStore(name);
      crash(afterFirst, first);
      const again = callsOfMigrate(afterFirst);
      for (let second = 1; second <= again; second += 1) {
        const label = `crashes at call ${first} and then at call ${second}`;
        const files = new Map(afterFirst);
        crash(files, second);
        assertOpens(files, name, label);
        store.migrate(DIR, memoryIo(files));
        assertFinished(files, name, label);
      }
    }
  });
}
