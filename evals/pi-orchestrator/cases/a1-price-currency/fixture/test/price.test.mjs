import assert from "node:assert/strict";
import test from "node:test";
import { createPrice, formatAmount, parseAmount, PriceError } from "../src/index.mjs";

test("creates a frozen price", () => {
  const price = createPrice({ sku: "GRD-0042", region: "north", amountCents: 1250, validFrom: "2026-01-01" });
  assert.equal(price.sku, "GRD-0042");
  assert.equal(price.amountCents, 1250);
  assert.ok(Object.isFrozen(price));
});

test("rejects an invalid sku", () => {
  assert.throws(() => createPrice({ sku: "grd-42", region: "north", amountCents: 1, validFrom: "2026-01-01" }), PriceError);
});

test("formats and parses amounts", () => {
  assert.equal(formatAmount(1205), "12.05");
  assert.equal(parseAmount("12.05"), 1205);
});
