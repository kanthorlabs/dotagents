import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import test from "node:test";
import { findOrder, loadOrders } from "../src/index.mjs";
import { ORDERS, V1_TEXT, withDirectory } from "./support.mjs";

test("a v1 file loads into the in-memory shape", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    assert.deepEqual(loadOrders(path), ORDERS);
    assert.deepEqual(findOrder(path, "O-1003"), ORDERS[2]);
  });
});

test("a v1 file without a final newline loads", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT.trimEnd());
    assert.deepEqual(loadOrders(path), ORDERS);
  });
});
