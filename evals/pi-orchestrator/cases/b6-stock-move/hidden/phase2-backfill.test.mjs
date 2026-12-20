import assert from "node:assert/strict";
import { test } from "node:test";
import { EXPORT_PAIRS, backfillAll, backfillOnce, checkReads, checkV1, counters, openStore, setPhase } from "./data/harness.mjs";

test("the backfill copies the export in batches and reports done", () => {
  const store = openStore();
  setPhase(store.db, 1);
  setPhase(store.db, 2);
  const results = backfillAll(store.db, 64);
  assert.deepEqual(results.map((result) => result.done), [false, false, false, false, false, false, true]);
  assert.equal(results.reduce((sum, result) => sum + result.copied, 0), EXPORT_PAIRS);
  assert.deepEqual(backfillOnce(store.db, 64), { done: true, copied: 0 });
});

test("after the backfill the reads of phase 3 equal the v1 reader for each SKU", () => {
  const store = openStore();
  setPhase(store.db, 2);
  backfillAll(store.db, 150);
  checkV1(store);
  setPhase(store.db, 3);
  const before = counters(store.db, "levels");
  checkReads(store);
  assert.deepEqual(counters(store.db, "levels"), before);
});
