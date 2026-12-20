import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { openIntervals } from "../src/index.mjs";
import { oracle } from "./oracle.mjs";
import { plain } from "./support.mjs";

const data = JSON.parse(readFileSync(new URL("./data/oracle.json", import.meta.url), "utf8"));

function expectedOf(entry) {
  return entry.expected.map(([start, end]) => ({ start, end }));
}

test("the data holds 300 seeded rule sets on a domain of 2,000 milliseconds", () => {
  assert.equal(data.cases.length, 300);
  for (const entry of data.cases) assert.ok(entry.to - entry.from <= 2000);
});

test("the oracle gives the recorded values", () => {
  for (const entry of data.cases) {
    assert.deepEqual(oracle(entry.room, entry.from, entry.to), expectedOf(entry), `rule set ${entry.number}`);
  }
});

for (let block = 0; block < 10; block += 1) {
  test(`openIntervals equals the oracle for rule sets ${block * 30 + 1} to ${block * 30 + 30}`, () => {
    for (const entry of data.cases.slice(block * 30, block * 30 + 30)) {
      const copy = structuredClone(entry.room);
      assert.deepEqual(plain(openIntervals(copy, entry.from, entry.to)), expectedOf(entry), `rule set ${entry.number}`);
    }
  });
}
