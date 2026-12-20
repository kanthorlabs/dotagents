import assert from "node:assert/strict";
import { test } from "node:test";
import { EXPORT_ROWS, apply, checkLevels, checkReads, checkV1, counters, dropSku, dropWarehouse, freshSku, openStore, set, setPhase } from "./data/harness.mjs";

function removeInPhase1(store) {
  const touched = [];
  for (let number = 1; number <= 4; number += 1) {
    const sku = freshSku(number);
    for (const warehouse of ["WH-A", "WH-B", "WH-C"]) apply(store, set(sku, warehouse, number * 3));
    touched.push(sku);
  }
  apply(store, dropWarehouse(freshSku(1), "WH-B"));
  apply(store, dropWarehouse(freshSku(1), "WH-B"));
  apply(store, dropSku(freshSku(2)));
  apply(store, dropSku(freshSku(2)));
  for (const warehouse of ["WH-A", "WH-B", "WH-C"]) apply(store, dropWarehouse(freshSku(3), warehouse));
  apply(store, dropWarehouse(freshSku(4), "WH-A"));
  apply(store, set(freshSku(4), "WH-A", 44));
  apply(store, dropWarehouse(freshSku(4), "WH-C"));
  const rows = EXPORT_ROWS.filter((row) => Object.keys(row.byWarehouse).length >= 3).slice(0, 4);
  for (const row of rows) {
    const warehouses = Object.keys(row.byWarehouse);
    for (const warehouse of warehouses) apply(store, set(row.sku, warehouse, 7));
    apply(store, dropWarehouse(row.sku, warehouses[1]));
    touched.push(row.sku);
  }
  const removed = EXPORT_ROWS.filter((_, position) => position % 50 === 7).map((row) => row.sku);
  for (const sku of removed) apply(store, dropSku(sku));
  return [...touched, ...removed];
}

test("removals of phase 1 show in the v1 reader and in the reads of phase 1", () => {
  const store = openStore();
  setPhase(store.db, 1);
  const touched = removeInPhase1(store);
  checkV1(store);
  checkReads(store, touched);
});

test("removals of phase 1 show in the reads of phase 3", () => {
  const store = openStore();
  setPhase(store.db, 1);
  const touched = removeInPhase1(store);
  setPhase(store.db, 3);
  const before = counters(store.db, "levels");
  checkLevels(store, touched);
  assert.deepEqual(counters(store.db, "levels"), before);
});
