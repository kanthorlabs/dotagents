import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { openIntervals } from "../src/index.mjs";

const data = JSON.parse(readFileSync(new URL("./data/year.json", import.meta.url), "utf8"));

test("the room of the year query has 60 rules", () => {
  assert.equal(data.room.rules.length, 60);
});

test("a window of 1 year returns in less than 3 seconds", () => {
  const started = performance.now();
  const open = openIntervals(data.room, data.from, data.to);
  const elapsed = performance.now() - started;
  assert.ok(elapsed < 3000, `the query needed ${Math.round(elapsed)} ms`);
  assert.ok(open.length > 200);
  for (let index = 0; index < open.length; index += 1) {
    assert.ok(open[index].start < open[index].end);
    assert.ok(open[index].start >= data.from && open[index].end <= data.to);
    if (index > 0) assert.ok(open[index - 1].end < open[index].start);
  }
});
