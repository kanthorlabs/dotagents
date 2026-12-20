import assert from "node:assert/strict";
import test from "node:test";
import { PriceStore } from "../src/index.mjs";

const base = { sku: "GRD-0042", region: "north", validFrom: "2026-01-01" };

test("the store keeps one price for each currency", () => {
  const store = new PriceStore();
  store.put({ ...base, amountCents: 1000 });
  store.put({ ...base, currency: "USD", amountCents: 1100 });
  store.put({ ...base, currency: "GBP", amountCents: 900 });
  assert.equal(store.size, 3);
  assert.equal(store.list().length, 3);
  assert.equal(store.get({ sku: "GRD-0042", region: "north", currency: "USD" }).amountCents, 1100);
  assert.equal(store.get({ sku: "GRD-0042", region: "north", currency: "GBP" }).amountCents, 900);
  assert.equal(store.get({ sku: "GRD-0042", region: "north", currency: "EUR" }).amountCents, 1000);
});

test("a lookup without a currency finds the EUR price", () => {
  const store = new PriceStore();
  store.put({ ...base, currency: "USD", amountCents: 1100 });
  assert.equal(store.get({ sku: "GRD-0042", region: "north" }), null);
  store.put({ ...base, amountCents: 1000 });
  assert.equal(store.get({ sku: "GRD-0042", region: "north" }).amountCents, 1000);
});

test("removing one currency keeps the others", () => {
  const store = new PriceStore();
  store.put({ ...base, amountCents: 1000 });
  store.put({ ...base, currency: "USD", amountCents: 1100 });
  assert.equal(store.remove({ sku: "GRD-0042", region: "north", currency: "USD" }), true);
  assert.equal(store.size, 1);
  assert.equal(store.get({ sku: "GRD-0042", region: "north", currency: "EUR" }).amountCents, 1000);
});

test("a second put of the same identity replaces the price", () => {
  const store = new PriceStore();
  store.put({ ...base, currency: "USD", amountCents: 1100 });
  store.put({ ...base, currency: "USD", amountCents: 1150 });
  assert.equal(store.size, 1);
  assert.equal(store.get({ sku: "GRD-0042", region: "north", currency: "USD" }).amountCents, 1150);
});
