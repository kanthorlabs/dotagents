import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULTS } from "../src/config/defaults.mjs";
import { createMemoryFiles } from "../src/config/files.mjs";
import { loadConfig } from "../src/config/load.mjs";
import { dumpTable, openDatabase, seedTable } from "../src/db/memory.mjs";
import { createTable } from "../src/db/table.mjs";

test("a table returns copies and counts reads and writes", () => {
  const table = createTable("demo", (row) => row.id);
  table.put({ id: "a", tags: ["x"] });
  const row = table.get("a");
  row.tags.push("y");
  assert.deepEqual(table.get("a"), { id: "a", tags: ["x"] });
  assert.equal(table.get("b"), null);
  assert.deepEqual(table.counters, { reads: 3, writes: 1 });
});

test("a scan returns the rows of a key prefix in key order", () => {
  const table = createTable("demo", (row) => row.id);
  for (const id of ["b/2", "a/1", "b/1", "c/1"]) table.put({ id });
  assert.deepEqual(table.scan("b/").map((row) => row.id), ["b/1", "b/2"]);
  assert.deepEqual(table.scan().map((row) => row.id), ["a/1", "b/1", "b/2", "c/1"]);
  assert.equal(table.delete("a/1"), true);
  assert.equal(table.delete("a/1"), false);
  assert.equal(table.count(), 3);
});

test("a database rejects a table that the schema does not list", () => {
  const db = openDatabase();
  assert.equal(db.table("levels").count(), 0);
  assert.throws(() => db.table("nothing"));
});

test("seedTable loads JSON Lines and dumpTable writes them in key order", () => {
  const text = '{"sku":"MS-2002","price":"3.10"}\n{"sku":"KB-1001","price":"45.50"}\n';
  const db = openDatabase({}, createMemoryFiles({ "prices.jsonl": text }));
  assert.equal(seedTable(db, "price_list", "prices.jsonl"), 2);
  assert.equal(dumpTable(db, "price_list"), '{"sku":"KB-1001","price":"45.50"}\n{"sku":"MS-2002","price":"3.10"}\n');
  assert.throws(() => seedTable(db, "price_list", "missing.jsonl"));
});

test("loadConfig merges the overrides into a copy of the defaults", () => {
  const config = loadConfig({ push: { batchSize: 5 } });
  assert.equal(config.push.batchSize, 5);
  assert.equal(config.lowStockThreshold, DEFAULTS.lowStockThreshold);
  config.priceMove.phase = 2;
  assert.equal(DEFAULTS.priceMove.phase, 4);
});

test("loadConfig rejects a phase outside 0 to 4", () => {
  assert.throws(() => loadConfig({ priceMove: { phase: 5 } }), RangeError);
  assert.throws(() => loadConfig({ push: { batchSize: 0 } }), RangeError);
});
