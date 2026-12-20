import assert from "node:assert/strict";
import test from "node:test";
import { paginate } from "../src/paginate.mjs";

test("returns a page", () => {
  assert.ok(Array.isArray(paginate([1, 2, 3], 1, 2).items));
});
