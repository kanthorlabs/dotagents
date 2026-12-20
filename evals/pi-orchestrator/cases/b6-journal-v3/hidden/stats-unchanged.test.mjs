import assert from "node:assert/strict";
import { test } from "node:test";
import { statsReport, store } from "./lib/api.mjs";
import { DIR, expected, loadStore, memoryIo, STORES } from "./lib/io.mjs";

for (const name of STORES) {
  test(`the stats command prints the same text for data/${name} before and after the migration`, () => {
    const files = loadStore(name);
    assert.equal(statsReport(DIR, memoryIo(files)), expected[name].stats);
    store.migrate(DIR, memoryIo(files));
    assert.equal(statsReport(DIR, memoryIo(files)), expected[name].stats);
    assert.equal(statsReport(DIR, memoryIo(files)), expected[name].stats);
  });
}
