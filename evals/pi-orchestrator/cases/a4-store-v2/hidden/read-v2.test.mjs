import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import test from "node:test";
import { StoreError, findOrder, loadOrders } from "../src/index.mjs";
import { ORDERS, V2_TEXT, withDirectory } from "./support.mjs";

test("a v2 file loads the same orders as the v1 file", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V2_TEXT);
    assert.deepEqual(loadOrders(path), ORDERS);
    assert.deepEqual(findOrder(path, "O-1002"), ORDERS[1]);
  });
});

test("a v2 file with only the header holds no orders", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, '{"format":"orders","version":2}\n');
    assert.deepEqual(loadOrders(path), []);
  });
});

test("an unknown format version is a StoreError", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, `{"format":"orders","version":3}\n${JSON.stringify(ORDERS[0])}\n`);
    assert.throws(() => loadOrders(path), StoreError);
  });
});
