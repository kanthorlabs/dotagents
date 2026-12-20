import assert from "node:assert/strict";
import test from "node:test";
import { parseCsv } from "../src/csv.mjs";

test("parses simple rows", () => {
  assert.deepEqual(parseCsv("a,b\n1,2\n"), [["a", "b"], ["1", "2"]]);
});
