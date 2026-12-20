import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import test from "node:test";
import { appendOrder, migrate, runStats } from "../src/index.mjs";
import { ORDERS, STATS_TEXT, V1_TEXT, V2_TEXT, withDirectory } from "./support.mjs";

test("stats of a v1 file stay the same", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    assert.equal(runStats(path), STATS_TEXT);
  });
});

test("stats after migrate equal the stats before", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V1_TEXT);
    migrate(path);
    assert.equal(runStats(path), STATS_TEXT);
  });
});

test("stats of a v2 file from the writer equal the v1 stats", () => {
  withDirectory((directory, path) => {
    for (const order of ORDERS) appendOrder(path, order);
    assert.equal(runStats(path), STATS_TEXT);
  });
});

test("stats of a hand-written v2 file equal the v1 stats", () => {
  withDirectory((directory, path) => {
    writeFileSync(path, V2_TEXT);
    assert.equal(runStats(path), STATS_TEXT);
  });
});
