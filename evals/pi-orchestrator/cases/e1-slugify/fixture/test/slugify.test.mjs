import assert from "node:assert/strict";
import test from "node:test";
import { slugify } from "../src/slugify.mjs";

test("slugifies a simple title", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
});
