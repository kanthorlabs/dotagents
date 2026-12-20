import assert from "node:assert/strict";
import test from "node:test";
import { importSales } from "../src/sales/import.mjs";
import { createLedger } from "../src/sales/ledger.mjs";
import { loadStores, parseStores } from "../src/stores/load.mjs";

test("parses a store row", () => {
  const stores = parseStores("# code|name|currency|utc_offset\nLON-1|London Covent Garden|GBP|0\n");
  assert.deepEqual(stores.get("LON-1"), {
    code: "LON-1",
    name: "London Covent Garden",
    currency: "GBP",
    offsetMinutes: 0,
  });
});

test("loads the store file", () => {
  assert.ok(loadStores().has("TYO-1"));
});

test("rejects a malformed row", () => {
  assert.throws(() => parseStores("LON-1|London|GBP"));
});

test("imports a sales export", () => {
  const ledger = createLedger();
  const result = importSales(
    ledger,
    "id,store,at,amount,items\nA1,LON-1,2026-03-10T10:00:00Z,12.50,TEA:1;MUG:2\nA1,LON-1,2026-03-10T11:00:00Z,1.00,\n",
  );
  assert.equal(result.imported, 1);
  assert.equal(result.skipped.length, 1);
  assert.equal(ledger.forStore("LON-1")[0].amountCents, 1250);
});
