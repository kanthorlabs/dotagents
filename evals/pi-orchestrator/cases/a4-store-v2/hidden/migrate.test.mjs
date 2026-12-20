import assert from "node:assert/strict";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { StoreError, loadOrders, migrate } from "../src/index.mjs";
import { HEADER, ORDERS, V1_TEXT, fileLines, withDirectory } from "./support.mjs";

test("migrate converts a v1 file to v2 in record order", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    assert.deepEqual(migrate(path), { migrated: true, records: 4 });
    const text = readFileSync(path, "utf8");
    assert.ok(text.endsWith("\n"));
    const records = fileLines(text);
    assert.deepEqual(records, [HEADER, ...ORDERS]);
    for (const record of records.slice(1)) assert.deepEqual(Object.keys(record), ["id", "customer", "status", "placedAt", "lines"]);
    assert.deepEqual(loadOrders(path), ORDERS);
  });
});

test("migrate leaves no other file in the directory", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    migrate(path);
    assert.deepEqual(readdirSync(directory), ["orders.jsonl"]);
  });
});

test("migrate of a missing file is a StoreError", () => {
  withDirectory((directory) => {
    assert.throws(() => migrate(join(directory, "missing.jsonl")), StoreError);
  });
});
