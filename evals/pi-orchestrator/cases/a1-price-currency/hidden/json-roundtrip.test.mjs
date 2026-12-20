import assert from "node:assert/strict";
import test from "node:test";
import { createCatalog, createPrice, decode, encode } from "../src/index.mjs";

const base = { sku: "GRD-0042", region: "north", amountCents: 1250, validFrom: "2026-01-01" };

test("json export writes the currency of each price", () => {
  const text = encode("json", [createPrice({ ...base, currency: "USD" }), createPrice(base)]);
  const document = JSON.parse(text);
  assert.equal(document.version, 1);
  assert.deepEqual(document.prices.map((record) => record.currency), ["USD", "EUR"]);
  assert.equal(document.prices[0].amount, "12.50");
});

test("json decode restores the currency", () => {
  const prices = decode("json", encode("json", [createPrice({ ...base, currency: "CHF" })]));
  assert.equal(prices.length, 1);
  assert.equal(prices[0].currency, "CHF");
  assert.equal(prices[0].amountCents, 1250);
});

test("a json import keeps prices that differ only in currency", () => {
  const catalog = createCatalog();
  const text = encode("json", [createPrice(base), createPrice({ ...base, currency: "USD" })]);
  assert.equal(catalog.importPrices("json", text).changed, 2);
  assert.equal(catalog.store.size, 2);
  const exported = JSON.parse(catalog.exportPrices("json")).prices;
  assert.deepEqual(exported.map((record) => record.currency).sort(), ["EUR", "USD"]);
});
