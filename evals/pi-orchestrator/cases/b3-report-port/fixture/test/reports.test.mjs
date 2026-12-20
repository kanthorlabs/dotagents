import assert from "node:assert/strict";
import { test } from "node:test";
import { openDatabase } from "../src/db/memory.mjs";
import { classify, diffCounts, summarize } from "../src/reconcile/diff.mjs";
import { adjustmentsReport } from "../src/reports/adjustments.mjs";
import { lowStockReport } from "../src/reports/low-stock.mjs";
import { reconcileReport } from "../src/reports/reconcile.mjs";
import { valuationReport } from "../src/reports/valuation.mjs";
import { setLevel } from "../src/stock/api.mjs";

test("the reconcile report lists each counted SKU and a totals line", () => {
  const rows = [
    { sku: "CB-3003", name: "Cable, USB-C", expected: 120, counted: 124, delta: 4, note: "" },
    { sku: "KB-1001", name: "Keyboard", expected: 50, counted: 52, delta: 2, note: "over" },
    { sku: "MS-2002", name: "Mouse, wireless", expected: 0, counted: 3, delta: 3, note: "new" },
    { sku: "PW-4004", name: "Power supply", expected: 9, counted: 10, delta: 1, note: "" }
  ];
  assert.equal(reconcileReport(rows), [
    "SKU      ITEM             EXPECTED  COUNTED  DELTA  NOTE",
    "-------  ---------------  --------  -------  -----  ----",
    "CB-3003  Cable, USB-C          120      124      4",
    "KB-1001  Keyboard               50       52      2  over",
    "MS-2002  Mouse, wireless         0        3      3  new",
    "PW-4004  Power supply            9       10      1",
    "TOTAL rows=4 short=0 over=4 net=10",
    ""
  ].join("\n"));
});

test("the low stock report lists the SKUs below the threshold", () => {
  const levels = [
    { sku: "CB-3003", total: 0, byWarehouse: { "WH-B": 0 } },
    { sku: "KB-1001", total: 12, byWarehouse: { "WH-A": 5, "WH-B": 7 } },
    { sku: "MS-2002", total: 3, byWarehouse: { "WH-B": 1, "WH-A": 2 } }
  ];
  assert.equal(lowStockReport(levels), [
    "SKU      TOTAL  WAREHOUSES",
    "-------  -----  -------------",
    "CB-3003      0  WH-B:0",
    "MS-2002      3  WH-A:2 WH-B:1",
    ""
  ].join("\n"));
});

test("the adjustments report shows each change with its sign", () => {
  const adjustments = [
    { day: "2026-03-02", sku: "KB-1001", warehouse: "WH-A", change: 12, reason: "return" },
    { day: "2026-03-02", sku: "MS-2002", warehouse: "WH-B", change: 3, reason: "found" }
  ];
  assert.equal(adjustmentsReport(adjustments), [
    "DAY         SKU      WH    CHANGE  REASON",
    "----------  -------  ----  ------  ------",
    "2026-03-02  KB-1001  WH-A     +12  return",
    "2026-03-02  MS-2002  WH-B      +3  found",
    "net change: +15",
    ""
  ].join("\n"));
});

test("the valuation report puts the highest value first", () => {
  const items = [
    { sku: "KB-1001", name: "Keyboard", quantity: 12, cents: 4550 },
    { sku: "CB-3003", name: "Cable, USB-C", quantity: 300, cents: 799 }
  ];
  assert.equal(valuationReport(items), [
    "SKU      ITEM          QTY  PRICE     VALUE",
    "-------  ------------  ---  -----  --------",
    "CB-3003  Cable, USB-C  300   7.99  2,397.00",
    "KB-1001  Keyboard       12  45.50    546.00",
    "TOTAL 2,943.00",
    ""
  ].join("\n"));
});

test("diffCounts compares each count with the level of the SKU", () => {
  const db = openDatabase();
  setLevel(db, "KB-1001", "WH-A", 40);
  setLevel(db, "KB-1001", "WH-B", 10);
  const rows = diffCounts(db, [{ sku: "KB-1001", counted: 52 }, { sku: "MS-2002", counted: 3, note: "found" }], {
    names: { "KB-1001": "Keyboard" }
  });
  assert.deepEqual(rows, [
    { sku: "KB-1001", name: "Keyboard", expected: 50, counted: 52, delta: 2, note: "over" },
    { sku: "MS-2002", name: "", expected: 0, counted: 3, delta: 3, note: "found" }
  ]);
});

test("classify names the kind of a difference", () => {
  assert.equal(classify(10, 10), "");
  assert.equal(classify(100, 95), "short");
  assert.equal(classify(100, 70), "recount");
  assert.equal(classify(100, 40), "write-off");
  assert.equal(classify(0, 4), "new");
  assert.deepEqual(summarize([{ delta: 2 }, { delta: 0 }, { delta: 5 }]), { rows: 3, short: 0, over: 2, net: 7 });
});
