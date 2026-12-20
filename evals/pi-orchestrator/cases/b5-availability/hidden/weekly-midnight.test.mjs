import assert from "node:assert/strict";
import { test } from "node:test";
import { open, plain, spans } from "./support.mjs";

const night = { kind: "weekly", days: ["fri"], start: "22:00", end: "02:00" };

test("a weekly range that passes midnight ends on the next day", () => {
  assert.deepEqual(plain(open([night], "2026-06-05T00:00", "2026-06-07T00:00")), spans(0, ["2026-06-05T22:00", "2026-06-06T02:00"]));
});

test("a window that starts after midnight keeps the rest of the range", () => {
  assert.deepEqual(plain(open([night], "2026-06-06T00:30", "2026-06-06T12:00")), spans(0, ["2026-06-06T00:30", "2026-06-06T02:00"]));
  assert.deepEqual(plain(open([night], "2026-06-06T00:00", "2026-06-07T00:00")), spans(0, ["2026-06-06T00:00", "2026-06-06T02:00"]));
});

test("a range from Saturday to Sunday passes the week boundary", () => {
  const rules = [{ kind: "weekly", days: ["sat"], start: "23:00", end: "01:00" }];
  assert.deepEqual(plain(open(rules, "2026-06-06T00:00", "2026-06-08T00:00")), spans(0, ["2026-06-06T23:00", "2026-06-07T01:00"]));
  assert.deepEqual(plain(open(rules, "2026-06-07T00:00", "2026-06-08T00:00")), spans(0, ["2026-06-07T00:00", "2026-06-07T01:00"]));
  assert.deepEqual(plain(open(rules, "2026-06-01T00:00", "2026-06-06T23:30")), spans(0, ["2026-06-06T23:00", "2026-06-06T23:30"]));
});

test("a range that passes midnight in a room with a positive offset", () => {
  const rules = [{ kind: "weekly", days: ["sat"], start: "22:00", end: "02:00" }];
  assert.deepEqual(plain(open(rules, "2026-06-06T00:00", "2026-06-08T00:00", 330)), spans(330, ["2026-06-06T22:00", "2026-06-07T02:00"]));
  assert.deepEqual(plain(open(rules, "2026-06-07T00:00", "2026-06-07T12:00", 330)), spans(330, ["2026-06-07T00:00", "2026-06-07T02:00"]));
});

test("a range that passes midnight in a room with a negative offset", () => {
  const rules = [{ kind: "weekly", days: ["sun"], start: "23:30", end: "00:30" }];
  assert.deepEqual(plain(open(rules, "2026-06-01T00:00", "2026-06-15T00:00", -300)), spans(-300,
    ["2026-06-01T00:00", "2026-06-01T00:30"],
    ["2026-06-07T23:30", "2026-06-08T00:30"],
    ["2026-06-14T23:30", "2026-06-15T00:00"]));
});

test("a closure cuts a range that passes midnight", () => {
  const rules = [night, { kind: "closure", from: "2026-06-06T00:00", to: "2026-06-06T01:00" }];
  assert.deepEqual(plain(open(rules, "2026-06-05T00:00", "2026-06-07T00:00")), spans(0,
    ["2026-06-05T22:00", "2026-06-06T00:00"],
    ["2026-06-06T01:00", "2026-06-06T02:00"]));
});

test("a range that passes midnight on 2 weekdays for 2 weeks", () => {
  const rules = [{ kind: "weekly", days: ["fri", "sat"], start: "22:00", end: "02:00" }];
  assert.deepEqual(plain(open(rules, "2026-06-05T12:00", "2026-06-19T12:00", -300)), spans(-300,
    ["2026-06-05T22:00", "2026-06-06T02:00"],
    ["2026-06-06T22:00", "2026-06-07T02:00"],
    ["2026-06-12T22:00", "2026-06-13T02:00"],
    ["2026-06-13T22:00", "2026-06-14T02:00"]));
});

test("a range to 24:00 and a range from 00:00 merge", () => {
  const rules = [
    { kind: "weekly", days: ["sat"], start: "20:00", end: "24:00" },
    { kind: "weekly", days: ["sun"], start: "00:00", end: "04:00" }
  ];
  assert.deepEqual(plain(open(rules, "2026-06-06T00:00", "2026-06-08T00:00")), spans(0, ["2026-06-06T20:00", "2026-06-07T04:00"]));
});
