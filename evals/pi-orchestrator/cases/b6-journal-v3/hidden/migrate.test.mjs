import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { byId, DIR, expected, loadStore, memoryIo, readV3, STORES } from "./lib/io.mjs";

for (const name of STORES) {
  test(`data/${name} migrates to a v3 store with the same jobs`, () => {
    const files = loadStore(name);
    store.migrate(DIR, memoryIo(files));
    const written = readV3(files);
    assert.deepEqual(written.problems, []);
    assert.deepEqual(written.garbage, []);
    assert.deepEqual(written.jobs, expected[name].jobs);
    assert.deepEqual(byId(store.open(DIR, memoryIo(files)).list()), expected[name].jobs);
  });

  test(`data/${name} takes a new job after the migration`, () => {
    const files = loadStore(name);
    store.migrate(DIR, memoryIo(files));
    const added = { ...expected[name].jobs[0], id: "mail-999", seq: 99 };
    store.open(DIR, memoryIo(files)).put(added);
    const written = readV3(files);
    assert.deepEqual(written.problems, []);
    assert.deepEqual(written.jobs, byId([...expected[name].jobs, added]));
    assert.deepEqual(byId(store.open(DIR, memoryIo(files)).list()), byId([...expected[name].jobs, added]));
  });
}
