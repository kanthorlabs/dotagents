import assert from "node:assert/strict";
import test from "node:test";
import { createCatalog } from "../src/index.mjs";

const base = { sku: "GRD-0042", region: "north", validFrom: "2026-01-01" };

function setup() {
  let now = 0;
  const catalog = createCatalog({ clock: () => now, ttlMs: 60_000 });
  catalog.store.put({ ...base, amountCents: 1000 });
  catalog.store.put({ ...base, currency: "USD", amountCents: 1100 });
  return { catalog, advance: (ms) => { now += ms; } };
}

test("a cached EUR price is not returned for USD", () => {
  const { catalog } = setup();
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north", currency: "EUR" }).amountCents, 1000);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north", currency: "USD" }).amountCents, 1100);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north" }).amountCents, 1000);
});

test("a cached USD price is not returned for a lookup without currency", () => {
  const { catalog } = setup();
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north", currency: "USD" }).amountCents, 1100);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north" }).amountCents, 1000);
});

test("a price change drops only the cache entry of that currency", () => {
  const { catalog, advance } = setup();
  catalog.lookup({ sku: "GRD-0042", region: "north", currency: "EUR" });
  catalog.lookup({ sku: "GRD-0042", region: "north", currency: "USD" });
  advance(1000);
  catalog.store.put({ ...base, currency: "USD", amountCents: 1200 });
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north", currency: "USD" }).amountCents, 1200);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north", currency: "EUR" }).amountCents, 1000);
  const stats = catalog.cache.stats();
  assert.equal(stats.size, 2);
});
