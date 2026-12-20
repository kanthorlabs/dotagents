import assert from "node:assert/strict";
import { test } from "node:test";
import { EXPORT_ROWS, apply, checkLevels, checkReads, checkV1, counters, freshSku, openStore, set, setPhase } from "./data/harness.mjs";

function writeInPhase1(store) {
  const written = [];
  for (let number = 1; number <= 6; number += 1) {
    const sku = freshSku(number);
    apply(store, set(sku, "WH-A", number));
    apply(store, set(sku, "WH-C", number * 10));
    apply(store, set(sku, "WH-A", number + 20));
    written.push(sku);
  }
  for (const row of EXPORT_ROWS.filter((_, position) => position % 40 === 3)) {
    for (const warehouse of Object.keys(row.byWarehouse)) apply(store, set(row.sku, warehouse, row.byWarehouse[warehouse] + 5));
    apply(store, set(row.sku, "WH-F", 0));
    written.push(row.sku);
  }
  return written;
}

test("writes of phase 1 reach the v1 reader and the reads of phase 1", () => {
  const store = openStore();
  setPhase(store.db, 1);
  const written = writeInPhase1(store);
  checkV1(store);
  checkReads(store, written);
});

test("writes of phase 1 reach the new table", () => {
  const store = openStore();
  setPhase(store.db, 1);
  const written = writeInPhase1(store);
  assert.ok(counters(store.db, "stock").writes >= written.length * 2);
  setPhase(store.db, 3);
  const before = counters(store.db, "levels");
  checkLevels(store, written);
  assert.deepEqual(counters(store.db, "levels"), before);
});

test("the phase can change between 2 calls on 1 database", () => {
  const store = openStore();
  const sku = freshSku(9);
  apply(store, set(sku, "WH-A", 1));
  setPhase(store.db, 1);
  apply(store, set(sku, "WH-A", 2));
  apply(store, set(sku, "WH-B", 3));
  checkV1(store);
  setPhase(store.db, 3);
  checkLevels(store, [sku]);
});
