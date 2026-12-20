import assert from "node:assert/strict";
import test from "node:test";
import { quote } from "../src/index.mjs";
import { readData } from "./data/load.mjs";

const quirks = readData("quirks.json");

const TITLES = {
  "volume-tiers": "quantities at the edges of the volume tiers",
  "coupon-and-tax-order": "a coupon with tax in Norway and in other regions",
  "line-rounding": "discounted lines that end on half a unit",
  "shipping-rounding": "shipping weights that end on half a unit",
  "free-shipping-threshold": "the free-shipping threshold with coupons",
  "two-coupons": "2 coupons in each order of entry",
  "negative-total": "coupons that exceed the price",
  "zero-quantity": "lines with quantity 0",
  "zero-decimal-currency": "a currency without minor units",
  "rule-name-order": "the sequence of the applied rule names"
};

for (const [name, title] of Object.entries(TITLES)) {
  test(title, () => {
    assert.ok(quirks[name].length > 0);
    for (const { order, expected } of quirks[name]) {
      assert.deepEqual(quote(order), expected, JSON.stringify(order));
    }
  });
}
