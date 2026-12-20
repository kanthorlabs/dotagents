import assert from "node:assert/strict";
import { test } from "node:test";
import { open, plain, spans } from "./support.mjs";

const monday = ["2026-06-01T00:00", "2026-06-02T00:00"];
const weekly = { kind: "weekly", days: ["mon"], start: "09:00", end: "17:00" };

test("adjacent weekly ranges merge", () => {
  const rules = [
    { kind: "weekly", days: ["mon"], start: "09:00", end: "12:00" },
    { kind: "weekly", days: ["mon"], start: "12:00", end: "17:00" }
  ];
  assert.deepEqual(plain(open(rules, ...monday)), spans(0, ["2026-06-01T09:00", "2026-06-01T17:00"]));
});

test("an open override that touches the weekly hours merges with them", () => {
  const rules = [weekly, { kind: "override", from: "2026-06-01T17:00", to: "2026-06-01T19:00", open: true, priority: 1 }];
  assert.deepEqual(plain(open(rules, ...monday)), spans(0, ["2026-06-01T09:00", "2026-06-01T19:00"]));
});

test("adjacent open overrides with different priorities merge", () => {
  const rules = [
    { kind: "override", from: "2026-06-06T10:00", to: "2026-06-06T12:00", open: true, priority: 1 },
    { kind: "override", from: "2026-06-06T12:00", to: "2026-06-06T14:00", open: true, priority: 3 }
  ];
  assert.deepEqual(plain(open(rules, "2026-06-06T00:00", "2026-06-07T00:00")), spans(0, ["2026-06-06T10:00", "2026-06-06T14:00"]));
});

test("a closure that touches the weekly hours removes nothing", () => {
  const rules = [
    weekly,
    { kind: "closure", from: "2026-06-01T17:00", to: "2026-06-01T18:00" },
    { kind: "closure", from: "2026-06-01T08:00", to: "2026-06-01T09:00" }
  ];
  assert.deepEqual(plain(open(rules, ...monday)), spans(0, ["2026-06-01T09:00", "2026-06-01T17:00"]));
});

test("a closure and an override of length 0 have no effect", () => {
  const rules = [
    weekly,
    { kind: "closure", from: "2026-06-01T12:00", to: "2026-06-01T12:00" },
    { kind: "override", from: "2026-06-01T13:00", to: "2026-06-01T13:00", open: false, priority: 2 },
    { kind: "override", from: "2026-06-01T20:00", to: "2026-06-01T20:00", open: true, priority: 2 }
  ];
  assert.deepEqual(plain(open(rules, ...monday)), spans(0, ["2026-06-01T09:00", "2026-06-01T17:00"]));
});

test("the result is sorted for rules in any list position", () => {
  const rules = [
    { kind: "override", from: "2026-06-06T18:00", to: "2026-06-06T19:00", open: true, priority: 1 },
    { kind: "override", from: "2026-06-06T08:00", to: "2026-06-06T09:00", open: true, priority: 2 },
    { kind: "override", from: "2026-06-06T12:00", to: "2026-06-06T13:00", open: true, priority: 1 }
  ];
  assert.deepEqual(plain(open(rules, "2026-06-06T00:00", "2026-06-07T00:00")), spans(0,
    ["2026-06-06T08:00", "2026-06-06T09:00"],
    ["2026-06-06T12:00", "2026-06-06T13:00"],
    ["2026-06-06T18:00", "2026-06-06T19:00"]));
});
