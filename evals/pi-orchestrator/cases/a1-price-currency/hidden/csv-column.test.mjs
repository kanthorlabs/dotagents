import assert from "node:assert/strict";
import test from "node:test";
import { createCatalog, createPrice, encode } from "../src/index.mjs";

test("csv export puts the currency column after region", () => {
  const text = encode("csv", [
    createPrice({ sku: "GRD-0042", region: "north", amountCents: 1250, validFrom: "2026-01-01" }),
    createPrice({ sku: "GRD-0042", region: "north", currency: "USD", amountCents: 1310, validFrom: "2026-02-01" })
  ]);
  assert.equal(text, "sku,region,currency,amount,valid_from\nGRD-0042,north,EUR,12.50,2026-01-01\nGRD-0042,north,USD,13.10,2026-02-01\n");
});

test("catalog csv export lists every currency", () => {
  const catalog = createCatalog();
  catalog.store.put({ sku: "SEE-0007", region: "east", amountCents: 399, validFrom: "2026-03-01" });
  catalog.store.put({ sku: "SEE-0007", region: "east", currency: "SEK", amountCents: 4500, validFrom: "2026-03-01" });
  const lines = catalog.exportPrices("csv").trimEnd().split("\n");
  assert.equal(lines[0], "sku,region,currency,amount,valid_from");
  assert.deepEqual(lines.slice(1).sort(), ["SEE-0007,east,EUR,3.99,2026-03-01", "SEE-0007,east,SEK,45.00,2026-03-01"]);
});
