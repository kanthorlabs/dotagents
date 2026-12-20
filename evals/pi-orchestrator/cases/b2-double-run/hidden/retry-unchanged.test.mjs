import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as api from "./lib/api.mjs";
import { retryTrace } from "./lib/scenarios.mjs";

const expected = JSON.parse(readFileSync(new URL("./data/retry.json", import.meta.url), "utf8"));

for (const entry of expected) {
  test(`a failing job retries as before with policy ${JSON.stringify(entry.policy)}`, () => {
    assert.deepEqual(JSON.parse(JSON.stringify(retryTrace(api, entry.policy ?? undefined))), entry.trace);
  });
}
