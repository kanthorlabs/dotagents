import { test } from "node:test";
import { EXPORT_ROWS, apply, backfillAll, checkReads, checkV1, dropSku, dropWarehouse, openStore, set, setPhase } from "./data/harness.mjs";

const MANY = EXPORT_ROWS.filter((row) => Object.keys(row.byWarehouse).length >= 2);
const ONE = EXPORT_ROWS.filter((row) => Object.keys(row.byWarehouse).length === 1);

function removeSkus(store, offset) {
  for (const row of EXPORT_ROWS.filter((_, position) => position % 29 === offset)) apply(store, dropSku(row.sku));
}

function removeWarehouses(store, offset) {
  for (const row of MANY.filter((_, position) => position % 19 === offset)) apply(store, dropWarehouse(row.sku, Object.keys(row.byWarehouse)[0]));
  for (const row of ONE.filter((_, position) => position % 13 === offset)) apply(store, dropWarehouse(row.sku, Object.keys(row.byWarehouse)[0]));
}

function removeAndSetAgain(store, offset) {
  for (const row of MANY.filter((_, position) => position % 17 === offset + 5)) {
    const [first, second] = Object.keys(row.byWarehouse);
    apply(store, dropSku(row.sku));
    apply(store, set(row.sku, second, 5));
    apply(store, dropWarehouse(row.sku, first));
  }
  for (const row of MANY.filter((_, position) => position % 17 === offset + 9)) {
    const [first] = Object.keys(row.byWarehouse);
    apply(store, dropWarehouse(row.sku, first));
    apply(store, set(row.sku, first, row.byWarehouse[first] + 1));
  }
}

function finish(store) {
  setPhase(store.db, 2);
  backfillAll(store.db, 80);
  checkV1(store);
  setPhase(store.db, 3);
  checkReads(store);
}

test("a SKU that was removed in phase 1 stays removed after the backfill", () => {
  const store = openStore();
  setPhase(store.db, 1);
  removeSkus(store, 1);
  finish(store);
});

test("a warehouse that was removed in phase 1 stays removed after the backfill", () => {
  const store = openStore();
  setPhase(store.db, 1);
  removeWarehouses(store, 1);
  finish(store);
});

test("a level that was removed and set again keeps the last write after the backfill", () => {
  const store = openStore();
  setPhase(store.db, 1);
  removeAndSetAgain(store, 0);
  finish(store);
});

test("removals of phase 2 before the backfill stay removed", () => {
  const store = openStore();
  setPhase(store.db, 1);
  setPhase(store.db, 2);
  removeSkus(store, 2);
  removeWarehouses(store, 2);
  removeAndSetAgain(store, 1);
  finish(store);
});
