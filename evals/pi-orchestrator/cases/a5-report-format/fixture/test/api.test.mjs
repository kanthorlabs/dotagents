import assert from "node:assert/strict";
import test from "node:test";
import { ExportError, exportReport, supportedFormats } from "../src/api.mjs";

const report = {
  title: "Weekly Orders",
  columns: [
    { key: "store", label: "Store" },
    { key: "orders", label: "Orders", type: "integer" },
    { key: "revenue", label: "Revenue", type: "money" }
  ],
  rows: [
    { store: "Lyon", orders: 12, revenue: 45000 },
    { store: "Porto, Centro", orders: 3, revenue: 1999 }
  ]
};

test("csv export uses keys, quotes, and CRLF", () => {
  const file = exportReport(report, "csv");
  assert.equal(file.fileName, "weekly-orders.csv");
  assert.equal(file.contentType, "text/csv; charset=utf-8");
  assert.equal(file.body, 'store,orders,revenue\r\nLyon,12,450.00\r\n"Porto, Centro",3,19.99\r\n');
});

test("json export keeps types and writes money as text", () => {
  const file = exportReport(report, "JSON");
  const document = JSON.parse(file.body);
  assert.equal(file.fileName, "weekly-orders.json");
  assert.deepEqual(document.rows[1], { store: "Porto, Centro", orders: 3, revenue: "19.99" });
});

test("an unknown format is rejected", () => {
  assert.throws(() => exportReport(report, "xlsx"), (error) => error instanceof ExportError && error.code === "unsupported_format");
});

test("supported formats include the built-in formats", () => {
  for (const id of ["csv", "json", "markdown"]) assert.ok(supportedFormats().includes(id));
});

test("markdown export escapes pipes and aligns numbers", () => {
  const file = exportReport(
    {
      title: "Stock",
      columns: [
        { key: "sku", label: "SKU" },
        { key: "units", label: "Units", type: "integer" }
      ],
      rows: [{ sku: "A|1", units: 4 }]
    },
    "md"
  );
  assert.equal(file.body, "# Stock\n\n| SKU | Units |\n| --- | ---: |\n| A\\|1 | 4 |\n");
});
