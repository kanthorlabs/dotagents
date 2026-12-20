import assert from "node:assert/strict";
import { test } from "node:test";
import { open, plain, spans } from "./support.mjs";

const OFFSET = 120;
const rules = [
  { kind: "override", from: "2026-06-07T12:00", to: "2026-06-07T14:00", open: false, priority: 3 },
  { kind: "override", from: "2026-06-07T13:00", to: "2026-06-07T13:30", open: true, priority: 2 },
  { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T20:00", open: true, priority: 1 },
  { kind: "override", from: "2026-06-06T10:00", to: "2026-06-06T16:00", open: true, priority: 2 },
  { kind: "closure", from: "2026-06-06T12:00", to: "2026-06-06T13:00", reason: "fire drill" },
  { kind: "closure", from: "2026-06-02T12:00", to: "2026-06-02T13:00", reason: "cleaning" },
  { kind: "override", from: "2026-06-05T17:00", to: "2026-06-05T19:00", open: true, priority: 1 },
  { kind: "weekly", days: ["mon", "tue", "wed", "thu", "fri"], start: "09:00", end: "17:00" }
];

const examples = [
  ["2026-06-01T00:00", "2026-06-03T00:00", [["2026-06-01T09:00", "2026-06-01T17:00"], ["2026-06-02T09:00", "2026-06-02T12:00"], ["2026-06-02T13:00", "2026-06-02T17:00"]]],
  ["2026-06-03T00:00", "2026-06-04T00:00", [["2026-06-03T09:00", "2026-06-03T17:00"]]],
  ["2026-06-05T16:00", "2026-06-05T18:00", [["2026-06-05T16:00", "2026-06-05T18:00"]]],
  ["2026-06-06T00:00", "2026-06-07T00:00", [["2026-06-06T10:00", "2026-06-06T16:00"]]],
  ["2026-06-07T00:00", "2026-06-08T00:00", [["2026-06-07T08:00", "2026-06-07T12:00"], ["2026-06-07T14:00", "2026-06-07T20:00"]]],
  ["2026-06-13T00:00", "2026-06-15T00:00", []]
];

examples.forEach(([from, to, expected], index) => {
  test(`example ${index + 1} of the availability docs`, () => {
    assert.deepEqual(plain(open(rules, from, to, OFFSET)), spans(OFFSET, ...expected));
  });
});
