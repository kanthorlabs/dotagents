import assert from "node:assert/strict";
import test from "node:test";
import { createCatalog, listFormats } from "../src/index.mjs";

const shovel = { sku: "GRD-0042", region: "north", amountCents: 1250, validFrom: "2026-01-01" };

test("stores and looks up a price", () => {
  const catalog = createCatalog();
  catalog.store.put(shovel);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "north" }).amountCents, 1250);
});

test("lists the registered formats", () => {
  assert.deepEqual(listFormats().map((format) => format.name), ["json", "csv"]);
});

test("exports csv with one line per price", () => {
  const catalog = createCatalog();
  catalog.store.put(shovel);
  const lines = catalog.exportPrices("csv").trimEnd().split("\n");
  assert.equal(lines.length, 2);
  assert.ok(lines[1].includes("12.50"));
});

test("reprices the matching prices", () => {
  const catalog = createCatalog();
  catalog.store.put(shovel);
  catalog.store.put({ ...shovel, region: "south", amountCents: 1000 });
  const updated = catalog.reprice({ sku: "GRD-0042", region: "south", percent: 10, validFrom: "2026-04-01" });
  assert.equal(updated.length, 1);
  assert.equal(catalog.lookup({ sku: "GRD-0042", region: "south" }).amountCents, 1100);
  assert.deepEqual(catalog.regionsOf("GRD-0042"), ["north", "south"]);
});
