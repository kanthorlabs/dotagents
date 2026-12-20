import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { listLevelsV1, readLevelV1 } from "../src/compat/reader-v1.mjs";
import { openDatabase, seedTable } from "../src/db/memory.mjs";
import { backfillPrices, getPrice, setPrice } from "../src/moves/price-list.mjs";
import { getLevel, listLow, removeSku, removeWarehouse, setLevel } from "../src/stock/api.mjs";

const exportPath = fileURLToPath(new URL("../data/prices-export.jsonl", import.meta.url));

test("setLevel and getLevel keep a total for each SKU", () => {
  const db = openDatabase();
  setLevel(db, "KB-1001", "WH-A", 4);
  setLevel(db, "KB-1001", "WH-B", 7);
  setLevel(db, "KB-1001", "WH-A", 5);
  assert.deepEqual(getLevel(db, "KB-1001"), { sku: "KB-1001", total: 12, byWarehouse: { "WH-A": 5, "WH-B": 7 } });
  assert.equal(getLevel(db, "KB-9999"), null);
  assert.throws(() => setLevel(db, "KB-1001", "WH-A", -1), RangeError);
});

test("removeWarehouse removes 1 warehouse and removeSku removes the SKU", () => {
  const db = openDatabase();
  setLevel(db, "KB-1001", "WH-A", 4);
  setLevel(db, "KB-1001", "WH-B", 7);
  setLevel(db, "MS-2002", "WH-A", 1);
  assert.equal(removeWarehouse(db, "KB-1001", "WH-A"), true);
  assert.equal(removeWarehouse(db, "KB-1001", "WH-A"), false);
  assert.deepEqual(getLevel(db, "KB-1001"), { sku: "KB-1001", total: 7, byWarehouse: { "WH-B": 7 } });
  assert.equal(removeSku(db, "MS-2002"), true);
  assert.equal(removeSku(db, "MS-2002"), false);
  assert.equal(getLevel(db, "MS-2002"), null);
});

test("listLow lists the SKUs below the threshold in SKU order", () => {
  const db = openDatabase();
  setLevel(db, "MS-2002", "WH-A", 3);
  setLevel(db, "KB-1001", "WH-A", 40);
  setLevel(db, "CB-3003", "WH-B", 0);
  assert.deepEqual(listLow(db, 10), [{ sku: "CB-3003", total: 0 }, { sku: "MS-2002", total: 3 }]);
});

test("the v1 reader reads the levels that the stock functions write", () => {
  const db = openDatabase();
  setLevel(db, "KB-1001", "WH-B", 7);
  setLevel(db, "KB-1001", "WH-A", 5);
  setLevel(db, "CB-3003", "WH-A", 0);
  assert.deepEqual(readLevelV1(db, "KB-1001"), {
    sku: "KB-1001",
    total: 12,
    warehouses: [{ code: "WH-A", quantity: 5 }, { code: "WH-B", quantity: 7 }]
  });
  assert.equal(readLevelV1(db, "MS-2002"), null);
  assert.deepEqual(listLevelsV1(db).map((level) => level.sku), ["CB-3003", "KB-1001"]);
});

test("the v1 reader stops when a total does not match its warehouses", () => {
  const db = openDatabase();
  db.table("levels").put({ sku: "KB-1001", total: 9, byWarehouse: { "WH-A": 5 } });
  assert.throws(() => readLevelV1(db, "KB-1001"));
});

test("the price backfill copies the export in batches", () => {
  const db = openDatabase({ priceMove: { phase: 1 } });
  assert.equal(seedTable(db, "price_list", exportPath), 40);
  setPrice(db, "CB-5389", 100);
  db.config.priceMove.phase = 2;
  const results = [];
  for (let call = 0; call < 3; call += 1) results.push(backfillPrices(db, { exportPath, batchSize: 16 }));
  assert.deepEqual(results, [{ done: false, copied: 15 }, { done: false, copied: 16 }, { done: true, copied: 8 }]);
  assert.deepEqual(backfillPrices(db, { exportPath, batchSize: 16 }), { done: true, copied: 0 });
  db.config.priceMove.phase = 3;
  assert.equal(getPrice(db, "CB-5389"), 100);
  assert.equal(getPrice(db, "CB-5442"), 41162);
});

test("a price in phase 4 lives in the new table only", () => {
  const db = openDatabase();
  setPrice(db, "KB-1001", 1999);
  assert.equal(getPrice(db, "KB-1001"), 1999);
  assert.equal(db.table("price_list").counters.writes, 0);
});
