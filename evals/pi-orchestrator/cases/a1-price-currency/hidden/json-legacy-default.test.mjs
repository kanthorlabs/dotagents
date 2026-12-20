import assert from "node:assert/strict";
import test from "node:test";
import { createCatalog, decode } from "../src/index.mjs";

const legacy = JSON.stringify({
  version: 1,
  prices: [
    { sku: "GRD-0042", region: "north", amount: "12.50", validFrom: "2026-01-01" },
    { sku: "GRD-0042", region: "north", currency: "USD", amount: "13.10", validFrom: "2026-01-01" }
  ]
});

test("a json record without currency is EUR", () => {
  const prices = decode("json", legacy);
  assert.deepEqual(prices.map((price) => price.currency), ["EUR", "USD"]);
});

test("a legacy import is found by an EUR lookup", () => {
  const catalog = createCatalog();
  catalog.importPrices("json", legacy);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north", currency: "EUR" }).amountCents, 1250);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north", currency: "USD" }).amountCents, 1310);
});
