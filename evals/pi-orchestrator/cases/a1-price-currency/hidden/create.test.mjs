import assert from "node:assert/strict";
import test from "node:test";
import { createPrice, isSamePrice } from "../src/index.mjs";

const base = { sku: "GRD-0042", region: "north", amountCents: 1250, validFrom: "2026-01-01" };

test("a price without a currency is EUR", () => {
  assert.equal(createPrice(base).currency, "EUR");
});

test("a price keeps the given currency", () => {
  const price = createPrice({ ...base, currency: "USD" });
  assert.equal(price.currency, "USD");
  assert.equal(price.amountCents, 1250);
  assert.ok(Object.isFrozen(price));
});

test("prices that differ only in currency are different prices", () => {
  const eur = createPrice(base);
  const usd = createPrice({ ...base, currency: "USD" });
  assert.equal(isSamePrice(eur, usd), false);
  assert.equal(isSamePrice(eur, createPrice({ ...base, currency: "EUR", amountCents: 999 })), true);
});
