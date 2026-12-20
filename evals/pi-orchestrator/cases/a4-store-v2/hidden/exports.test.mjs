import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import test from "node:test";
import * as api from "../src/index.mjs";
import { V1_TEXT, withDirectory } from "./support.mjs";

const FUNCTIONS = [
  "OrderError", "StoreError", "appendOrder", "computeStats", "customerSummaries", "findOrder", "formatCents",
  "loadOrders", "migrate", "normalizeOrder", "orderTotalCents", "queryOrders", "runStats", "topSkus"
];

test("the entry keeps every export and adds migrate", () => {
  for (const name of FUNCTIONS) assert.equal(typeof api[name], "function", name);
  assert.deepEqual(api.STATUSES, ["pending", "paid", "cancelled"]);
});

test("the query exports work on a migrated store", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    api.migrate(path);
    assert.deepEqual(api.queryOrders(path, { customer: "C-17" }).map((order) => order.id), ["O-1001", "O-1003"]);
    assert.deepEqual(api.customerSummaries(path).map((summary) => [summary.customer, summary.paidCents]), [["C-19", 990], ["C-17", 900], ["C-18", 0]]);
    assert.deepEqual(api.topSkus(path, 2), [{ sku: "BAG-10", quantity: 10 }, { sku: "TEA-01", quantity: 2 }]);
    assert.equal(api.computeStats(path).revenueCents, 1890);
  });
});
