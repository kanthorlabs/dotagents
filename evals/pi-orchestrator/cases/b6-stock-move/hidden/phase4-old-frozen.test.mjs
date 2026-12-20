import assert from "node:assert/strict";
import { test } from "node:test";
import { apply, backfillAll, checkReads, counters, freshSku, openStore, randomOp, rng, setPhase } from "./data/harness.mjs";

test("phase 4 does not use the levels table and its reads are correct", () => {
  const store = openStore();
  setPhase(store.db, 1);
  setPhase(store.db, 2);
  backfillAll(store.db, 200);
  setPhase(store.db, 3);
  setPhase(store.db, 4);
  const before = counters(store.db, "levels");
  const random = rng(401);
  const extra = [freshSku(1), freshSku(2), freshSku(3)];
  checkReads(store, extra);
  for (let step = 0; step < 250; step += 1) {
    apply(store, randomOp(random, store.model, extra));
    if (step % 50 === 49) checkReads(store, extra);
  }
  checkReads(store, extra);
  assert.deepEqual(counters(store.db, "levels"), before);
});
