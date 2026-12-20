import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as api from "./lib/api.mjs";
import { immediateTrace } from "./lib/scenarios.mjs";

const data = JSON.parse(readFileSync(new URL("./data/immediate.json", import.meta.url), "utf8"));

for (const entry of data.runs) {
  test(`jobs without runAt keep the lease order and the stats of seed ${entry.seed}`, () => {
    const trace = immediateTrace(api, entry.seed, data.keys);
    assert.deepEqual(trace.leased, entry.leased);
    assert.deepEqual(trace.snapshots, entry.snapshots);
  });
}
