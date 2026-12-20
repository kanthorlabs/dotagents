import assert from "node:assert/strict";
import test from "node:test";
import { parseDuration } from "../src/duration.mjs";

test("valid values", () => {
  assert.equal(parseDuration("1h30m"), 5400000);
  assert.equal(parseDuration("1m5s"), 65000);
  assert.equal(parseDuration("500ms"), 500);
  assert.equal(parseDuration("2d"), 172800000);
  assert.equal(parseDuration("1h 15m 10s"), 4510000);
  assert.equal(parseDuration(" 0s "), 0);
  assert.equal(parseDuration("1s250ms"), 1250);
});
test("invalid values", () => {
  for (const value of ["", "   ", "30m1h", "1h1h", "5x", "1.5h", "h", "1h-5m", "ms5"]) {
    assert.throws(() => parseDuration(value), SyntaxError, value);
  }
});
