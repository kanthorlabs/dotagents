import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { DIR, job, loadStore, memoryIo, STORES } from "./lib/io.mjs";

for (const name of STORES) {
  test(`a second migrate of data/${name} changes no file`, () => {
    const files = loadStore(name);
    store.migrate(DIR, memoryIo(files));
    const before = new Map(files);
    store.migrate(DIR, memoryIo(files));
    assert.deepEqual([...files.entries()].sort(), [...before.entries()].sort());
    store.migrate(DIR, memoryIo(files));
    assert.deepEqual([...files.entries()].sort(), [...before.entries()].sort());
  });
}

test("migrate of a store that is v3 from the start changes no file", () => {
  const files = new Map();
  const opened = store.open(DIR, memoryIo(files));
  opened.put(job("a", 1));
  opened.put(job("b", 2));
  const before = new Map(files);
  store.migrate(DIR, memoryIo(files));
  assert.deepEqual([...files.entries()].sort(), [...before.entries()].sort());
});
