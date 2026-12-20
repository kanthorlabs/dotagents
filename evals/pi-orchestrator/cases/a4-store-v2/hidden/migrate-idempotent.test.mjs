import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import test from "node:test";
import { appendOrder, migrate } from "../src/index.mjs";
import { ORDERS, V1_TEXT, V2_TEXT, withDirectory } from "./support.mjs";

test("a second migrate changes nothing", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    migrate(path);
    const once = readFileSync(path);
    assert.deepEqual(migrate(path), { migrated: false, records: 4 });
    assert.deepEqual(readFileSync(path), once);
  });
});

test("migrate keeps a v2 file byte-equal", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V2_TEXT);
    assert.deepEqual(migrate(path), { migrated: false, records: 4 });
    assert.equal(readFileSync(path, "utf8"), V2_TEXT);
  });
});

test("migrate keeps a file from the current writer byte-equal", () => {
  withDirectory((directory, path) => {
    for (const order of ORDERS) appendOrder(path, order);
    const written = readFileSync(path);
    assert.deepEqual(migrate(path), { migrated: false, records: 4 });
    assert.deepEqual(readFileSync(path), written);
  });
});
