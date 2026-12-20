import assert from "node:assert/strict";
import { test } from "node:test";
import { open, orders, plain, spans } from "./support.mjs";

const weekly = { kind: "weekly", days: ["mon", "tue", "wed", "thu", "fri"], start: "09:00", end: "17:00" };

test("a closed override inside an open override inside a closure", () => {
  const rules = [
    weekly,
    { kind: "closure", from: "2026-06-02T10:00", to: "2026-06-02T16:00" },
    { kind: "override", from: "2026-06-02T11:00", to: "2026-06-02T15:00", open: true, priority: 1 },
    { kind: "override", from: "2026-06-02T12:00", to: "2026-06-02T13:00", open: false, priority: 2 }
  ];
  const expected = spans(0,
    ["2026-06-02T09:00", "2026-06-02T10:00"],
    ["2026-06-02T11:00", "2026-06-02T12:00"],
    ["2026-06-02T13:00", "2026-06-02T15:00"],
    ["2026-06-02T16:00", "2026-06-02T17:00"]);
  for (const order of orders(rules)) {
    assert.deepEqual(plain(open(order, "2026-06-02T00:00", "2026-06-03T00:00")), expected);
  }
});

test("3 override levels on a day without weekly hours", () => {
  const rules = [
    { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T20:00", open: true, priority: 1 },
    { kind: "override", from: "2026-06-07T10:00", to: "2026-06-07T18:00", open: false, priority: 2 },
    { kind: "override", from: "2026-06-07T12:00", to: "2026-06-07T14:00", open: true, priority: 3 }
  ];
  const expected = spans(0,
    ["2026-06-07T08:00", "2026-06-07T10:00"],
    ["2026-06-07T12:00", "2026-06-07T14:00"],
    ["2026-06-07T18:00", "2026-06-07T20:00"]);
  for (const order of orders(rules)) {
    assert.deepEqual(plain(open(order, "2026-06-07T00:00", "2026-06-08T00:00")), expected);
  }
});

test("an open override inside a closed override inside a closure of the whole day", () => {
  const rules = [
    weekly,
    { kind: "closure", from: "2026-06-01T00:00", to: "2026-06-02T00:00" },
    { kind: "override", from: "2026-06-01T10:00", to: "2026-06-01T16:00", open: false, priority: 3 },
    { kind: "override", from: "2026-06-01T12:00", to: "2026-06-01T13:00", open: true, priority: 5 }
  ];
  const expected = spans(0, ["2026-06-01T12:00", "2026-06-01T13:00"]);
  for (const order of orders(rules)) {
    assert.deepEqual(plain(open(order, "2026-06-01T00:00", "2026-06-02T00:00")), expected);
  }
});

test("each override is above each closure", () => {
  const rules = [
    { kind: "override", from: "2026-06-01T08:00", to: "2026-06-01T11:00", open: false, priority: 1 },
    { kind: "override", from: "2026-06-01T10:00", to: "2026-06-01T10:30", open: true, priority: 2 },
    { kind: "override", from: "2026-06-01T16:30", to: "2026-06-01T19:00", open: true, priority: 1 },
    { kind: "closure", from: "2026-06-01T16:00", to: "2026-06-01T18:00" },
    weekly
  ];
  const expected = spans(0,
    ["2026-06-01T10:00", "2026-06-01T10:30"],
    ["2026-06-01T11:00", "2026-06-01T16:00"],
    ["2026-06-01T16:30", "2026-06-01T19:00"]);
  for (const order of orders(rules)) {
    assert.deepEqual(plain(open(order, "2026-06-01T00:00", "2026-06-02T00:00")), expected);
  }
});

test("levels that overlap in steps with millisecond times", () => {
  const rules = [
    { kind: "override", from: "2026-06-07T10:00:00.000", to: "2026-06-07T10:00:00.900", open: true, priority: 2 },
    { kind: "override", from: "2026-06-07T10:00:00.300", to: "2026-06-07T10:00:01.200", open: false, priority: 4 },
    { kind: "override", from: "2026-06-07T10:00:00.600", to: "2026-06-07T10:00:01.500", open: true, priority: 3 }
  ];
  const expected = spans(0,
    ["2026-06-07T10:00:00.000", "2026-06-07T10:00:00.300"],
    ["2026-06-07T10:00:01.200", "2026-06-07T10:00:01.500"]);
  for (const order of orders(rules)) {
    assert.deepEqual(plain(open(order, "2026-06-07T00:00", "2026-06-08T00:00")), expected);
  }
});
