import assert from "node:assert/strict";
import { test } from "node:test";
import { renderTable } from "../src/render/table.mjs";
import { reconcileReport } from "../src/reports/reconcile.mjs";

const rows = [
  { sku: "CB-3003", name: "Cable, USB-C", expected: 120, counted: 124, delta: 4, note: "" },
  { sku: "KB-1001", name: "Keyboard", expected: 50, counted: 52, delta: 2, note: "over" },
  { sku: "MS-2002", name: "Mouse, wireless", expected: 0, counted: 3, delta: 3, note: "new" }
];

test("the reconcile report builds its table with the renderer of the render option", () => {
  let calls = 0;
  const render = (...args) => {
    calls += 1;
    return renderTable(...args);
  };
  const text = reconcileReport(rows, { render });
  assert.ok(calls >= 1);
  assert.equal(text, reconcileReport(rows));
});
