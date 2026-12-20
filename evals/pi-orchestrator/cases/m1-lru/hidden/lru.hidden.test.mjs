import assert from "node:assert/strict";
import test from "node:test";
import { LRUCache } from "../src/lru.mjs";

test("capacity validation", () => {
  assert.throws(() => new LRUCache(0), RangeError);
  assert.throws(() => new LRUCache(1.5), RangeError);
  assert.throws(() => new LRUCache("2"), RangeError);
});
test("evicts least recently used and reports it", () => {
  const evicted = [];
  const cache = new LRUCache(2, { onEvict: (key, value) => evicted.push([key, value]) });
  cache.set("a", 1).set("b", 2);
  cache.get("a");
  cache.set("c", 3);
  assert.deepEqual(cache.keys(), ["c", "a"]);
  assert.deepEqual(evicted, [["b", 2]]);
  assert.equal(cache.size, 2);
});
test("peek and has keep order", () => {
  const cache = new LRUCache(2);
  cache.set("a", 1).set("b", 2);
  assert.equal(cache.peek("a"), 1);
  assert.equal(cache.has("a"), true);
  cache.set("c", 3);
  assert.equal(cache.has("a"), false);
  assert.deepEqual(cache.keys(), ["c", "b"]);
});
test("update moves to front without eviction", () => {
  const evicted = [];
  const cache = new LRUCache(2, { onEvict: (key) => evicted.push(key) });
  cache.set("a", 1).set("b", 2).set("a", 10);
  assert.deepEqual(cache.keys(), ["a", "b"]);
  assert.equal(cache.get("a"), 10);
  assert.deepEqual(evicted, []);
});
test("delete does not call onEvict", () => {
  const evicted = [];
  const cache = new LRUCache(2, { onEvict: (key) => evicted.push(key) });
  cache.set("a", 1);
  assert.equal(cache.delete("a"), true);
  assert.equal(cache.delete("a"), false);
  assert.equal(cache.size, 0);
  assert.deepEqual(evicted, []);
});
test("miss returns undefined and stored undefined is a hit", () => {
  const cache = new LRUCache(2);
  assert.equal(cache.get("x"), undefined);
  cache.set("u", undefined).set("b", 2);
  cache.get("u");
  cache.set("c", 3);
  assert.deepEqual(cache.keys(), ["c", "u"]);
});
