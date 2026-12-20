import assert from "node:assert/strict";
import test from "node:test";
import { LRUCache } from "../src/lru.mjs";

test("stores a value", () => {
  const cache = new LRUCache(2);
  cache.set("a", 1);
  assert.equal(cache.get("a"), 1);
});
