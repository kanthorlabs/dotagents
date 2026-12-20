import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import test from "node:test";
import { appendOrder, loadOrders } from "../src/index.mjs";
import { HEADER, NEW_ORDER, ORDERS, V1_TEXT, fileLines, withDirectory } from "./support.mjs";

test("a new store file starts with the v2 header and holds v2 records", () => {
  withDirectory((directory, path) => {
    appendOrder(path, ORDERS[0]);
    appendOrder(path, ORDERS[2]);
    const text = readFileSync(path, "utf8");
    assert.ok(text.endsWith("\n"));
    assert.deepEqual(fileLines(text), [HEADER, ORDERS[0], ORDERS[2]]);
  });
});

test("appending to a v1 file migrates the file first, so versions never mix", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    appendOrder(path, NEW_ORDER);
    assert.deepEqual(fileLines(readFileSync(path, "utf8")), [HEADER, ...ORDERS, NEW_ORDER]);
    assert.deepEqual(loadOrders(path), [...ORDERS, NEW_ORDER]);
  });
});
