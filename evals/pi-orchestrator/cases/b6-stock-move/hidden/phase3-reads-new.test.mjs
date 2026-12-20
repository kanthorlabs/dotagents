import assert from "node:assert/strict";
import { test } from "node:test";
import { getLevel, listLow } from "../src/stock/api.mjs";
import { EXPORT_ROWS, apply, backfillAll, checkReads, checkV1, counters, dropSku, freshSku, openStore, set, setPhase } from "./data/harness.mjs";

function openPhase3() {
  const store = openStore();
  setPhase(store.db, 1);
  setPhase(store.db, 2);
  backfillAll(store.db, 200);
  setPhase(store.db, 3);
  return store;
}

test("getLevel and listLow of phase 3 read the stock table", () => {
  const store = openPhase3();
  const levels = counters(store.db, "levels");
  const stock = counters(store.db, "stock");
  for (const row of EXPORT_ROWS.slice(0, 10)) assert.deepEqual(getLevel(store.db, row.sku), store.model.get(row.sku));
  assert.deepEqual(listLow(store.db, 12), store.model.low(12));
  assert.deepEqual(counters(store.db, "levels"), levels);
  assert.ok(counters(store.db, "stock").reads > stock.reads);
  assert.equal(counters(store.db, "stock").writes, stock.writes);
});

test("writes of phase 3 reach the v1 reader and the reads", () => {
  const store = openPhase3();
  const extra = [freshSku(1), freshSku(2)];
  for (const row of EXPORT_ROWS.filter((_, position) => position % 37 === 4)) {
    apply(store, set(row.sku, Object.keys(row.byWarehouse)[0], 77));
    apply(store, set(row.sku, "WH-F", 3));
  }
  for (const row of EXPORT_ROWS.filter((_, position) => position % 41 === 6)) apply(store, dropSku(row.sku));
  apply(store, set(extra[0], "WH-A", 2));
  apply(store, set(extra[1], "WH-B", 0));
  apply(store, dropSku(extra[0]));
  checkV1(store);
  checkReads(store, extra);
});
