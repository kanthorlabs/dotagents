import assert from "node:assert/strict";
import test from "node:test";
import { exportReport, supportedFormats } from "../src/api.mjs";

const report = {
  title: "Q3 Revenue",
  columns: [
    { key: "region", label: "Region" },
    { key: "orders", label: "Orders", type: "integer" },
    { key: "revenue", label: "Revenue", type: "money" },
    { key: "growth", label: "Growth %", type: "decimal", decimals: 1 },
    { key: "closed", label: "Closed On", type: "date" },
    { key: "active", label: "Active", type: "boolean" }
  ],
  rows: [
    { region: "North", orders: 120, revenue: 1234550, growth: 4.2, closed: "2026-09-30", active: true },
    { region: "South", orders: 87, revenue: -4500, growth: null, closed: "2026-09-29T18:00:00Z", active: false },
    { region: "West", orders: 0, revenue: 7, growth: -1, closed: null, active: null }
  ]
};

const EXPECTED =
  "Region\tOrders\tRevenue\tGrowth %\tClosed On\tActive\n" +
  "North\t120\t12345.50\t4.2\t2026-09-30\ttrue\n" +
  "South\t87\t-45.00\t\t2026-09-29\tfalse\n" +
  "West\t0\t0.07\t-1.0\t\t\n";

test("tsv export writes labels, tabs, and LF lines", () => {
  const file = exportReport(report, "tsv");
  assert.equal(file.body, EXPECTED);
});

test("tsv export has the documented file metadata", () => {
  const file = exportReport(report, "tsv");
  assert.equal(file.fileName, "q3-revenue.tsv");
  assert.equal(file.contentType, "text/tab-separated-values; charset=utf-8");
});

test("tsv is reachable by id, alias, and any case", () => {
  assert.equal(exportReport(report, "TSV").body, EXPECTED);
  assert.equal(exportReport(report, "tab").body, EXPECTED);
  assert.equal(exportReport(report, "Tab").fileName, "q3-revenue.tsv");
});

test("tsv is a supported format", () => {
  assert.ok(supportedFormats().includes("tsv"));
});

test("a report without rows gives only the header line", () => {
  const file = exportReport({ title: "Empty", columns: [{ key: "a", label: "A" }, { key: "b" }] }, "tsv");
  assert.equal(file.body, "A\tb\n");
});
