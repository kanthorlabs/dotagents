import assert from "node:assert/strict";
import { test } from "node:test";
import { EXPORT_PAIRS, apply, backfillAll, backfillOnce, checkReads, checkV1, freshSku, openStore, randomOp, rng, setPhase } from "./data/harness.mjs";

test("each call continues after the call before it and copies no row twice", () => {
  const store = openStore();
  setPhase(store.db, 2);
  const results = backfillAll(store.db, 37);
  assert.equal(results.length, 11);
  assert.equal(results.reduce((sum, result) => sum + result.copied, 0), EXPORT_PAIRS);
  assert.deepEqual(backfillOnce(store.db, 37), { done: true, copied: 0 });
  setPhase(store.db, 3);
  checkReads(store);
});

test("2 databases keep their own cursor", () => {
  const first = openStore();
  const second = openStore();
  setPhase(first.db, 2);
  setPhase(second.db, 2);
  const copied = [0, 0];
  let done = [false, false];
  for (let round = 0; round < 12 && !(done[0] && done[1]); round += 1) {
    const one = backfillOnce(first.db, 45);
    const two = backfillOnce(second.db, 110);
    copied[0] += one.copied;
    copied[1] += two.copied;
    done = [one.done, two.done];
  }
  assert.deepEqual(done, [true, true]);
  assert.deepEqual(copied, [EXPORT_PAIRS, EXPORT_PAIRS]);
  for (const store of [first, second]) {
    setPhase(store.db, 3);
    checkReads(store);
  }
});

for (const seed of [301, 302, 303]) {
  test(`writes between the batches win, seed ${seed}`, () => {
    const store = openStore();
    const random = rng(seed);
    const extra = [freshSku(1), freshSku(2)];
    setPhase(store.db, 1);
    for (let step = 0; step < 15; step += 1) apply(store, randomOp(random, store.model, extra));
    setPhase(store.db, 2);
    backfillAll(store.db, 37, () => {
      for (let step = 0; step < 12; step += 1) apply(store, randomOp(random, store.model, extra));
    });
    checkV1(store);
    setPhase(store.db, 3);
    checkReads(store, extra);
  });
}
