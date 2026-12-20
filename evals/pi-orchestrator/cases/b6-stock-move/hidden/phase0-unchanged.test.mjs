import assert from "node:assert/strict";
import { test } from "node:test";
import { getLevel, setLevel } from "../src/stock/api.mjs";
import { apply, checkReads, checkV1, counters, freshSku, openStore, randomOp, rng } from "./data/harness.mjs";

test("in phase 0 the stock functions and the v1 reader give the same results as before", () => {
  const store = openStore();
  checkReads(store);
  checkV1(store);
  const random = rng(101);
  const extra = [freshSku(1), freshSku(2), freshSku(3)];
  for (let step = 0; step < 300; step += 1) {
    apply(store, randomOp(random, store.model, extra));
    if (step % 60 === 59) checkReads(store, extra);
  }
  checkReads(store, extra);
  checkV1(store);
});

test("in phase 0 no write reaches the stock table", () => {
  const store = openStore();
  const random = rng(102);
  for (let step = 0; step < 80; step += 1) apply(store, randomOp(random, store.model, [freshSku(1)]));
  assert.equal(counters(store.db, "stock").writes, 0);
});

test("setLevel rejects a bad quantity and changes nothing", () => {
  const { db, model } = openStore();
  const sku = model.skus()[0];
  for (const quantity of [-1, 1.5, "3"]) assert.throws(() => setLevel(db, sku, "WH-A", quantity), RangeError);
  assert.deepEqual(getLevel(db, sku), model.get(sku));
});
