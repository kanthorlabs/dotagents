import assert from "node:assert/strict";
import { test } from "node:test";
import { createIndex } from "../src/booking/index.mjs";

function entry(id, start, end, room = "R") {
  return { id, room, start, end };
}

test("overlapping returns the entries that overlap the window", () => {
  const index = createIndex();
  index.put(entry("a", 0, 10));
  index.put(entry("b", 10, 20));
  index.put(entry("c", 30, 90));
  index.put(entry("d", 50, 60));
  assert.deepEqual(index.overlapping("R", 10, 30).map((found) => found.id), ["b"]);
  assert.deepEqual(index.overlapping("R", 55, 56).map((found) => found.id), ["c", "d"]);
  assert.deepEqual(index.overlapping("R", 90, 100), []);
  assert.deepEqual(index.overlapping("S", 0, 100), []);
});

test("drop removes one entry", () => {
  const index = createIndex();
  index.put(entry("a", 0, 10));
  index.put(entry("b", 0, 10));
  assert.equal(index.drop(entry("a", 0, 10)), true);
  assert.equal(index.drop(entry("a", 0, 10)), false);
  assert.deepEqual(index.overlapping("R", 0, 10).map((found) => found.id), ["b"]);
  assert.equal(index.size("R"), 1);
});

test("put replaces the entry of a booking that changed", () => {
  const index = createIndex();
  index.put(entry("a", 0, 10));
  index.put(entry("a", 0, 5));
  assert.equal(index.size("R"), 1);
  assert.deepEqual(index.overlapping("R", 5, 10), []);
  index.put(entry("a", 40, 50));
  assert.equal(index.size("R"), 1);
  index.put(entry("a", 40, 50, "S"));
  assert.equal(index.size("R"), 0);
  assert.equal(index.size("S"), 1);
});

test("entries stay sorted for many bookings", () => {
  const index = createIndex();
  for (let number = 199; number >= 0; number -= 1) index.put(entry(`b${number}`, number * 10, number * 10 + 10));
  assert.deepEqual(index.overlapping("R", 995, 1015).map((found) => found.id), ["b99", "b100", "b101"]);
});
