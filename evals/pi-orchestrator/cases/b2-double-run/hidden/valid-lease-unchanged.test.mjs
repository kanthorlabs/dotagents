import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as api from "./lib/api.mjs";
import { validLeaseTrace } from "./lib/scenarios.mjs";

const expected = JSON.parse(readFileSync(new URL("./data/valid-lease.json", import.meta.url), "utf8"));

test("ack, nack and heartbeat with the current lease work as before", () => {
  const trace = JSON.parse(JSON.stringify(validLeaseTrace(api)));
  assert.equal(trace.length, expected.length);
  for (let index = 0; index < expected.length; index += 1) assert.deepEqual(trace[index], expected[index]);
});
