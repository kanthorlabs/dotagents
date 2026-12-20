import assert from "node:assert/strict";
import test from "node:test";
import { paginate } from "../src/paginate.mjs";

const items = [1, 2, 3, 4, 5, 6, 7];
test("first page", () => assert.deepEqual(paginate(items, 1, 3), { items: [1, 2, 3], page: 1, pageSize: 3, totalPages: 3 }));
test("last partial page", () => assert.deepEqual(paginate(items, 3, 3).items, [7]));
test("beyond last page", () => assert.deepEqual(paginate(items, 4, 3).items, []));
test("empty list", () => assert.deepEqual(paginate([], 1, 5), { items: [], page: 1, pageSize: 5, totalPages: 0 }));
test("exact pages", () => assert.equal(paginate([1, 2, 3, 4], 2, 2).totalPages, 2));
test("invalid page", () => {
  assert.throws(() => paginate(items, 0, 3), RangeError);
  assert.throws(() => paginate(items, 1.5, 3), RangeError);
});
test("invalid page size", () => {
  assert.throws(() => paginate(items, 1, 0), RangeError);
  assert.throws(() => paginate(items, 1, "3"), RangeError);
});
