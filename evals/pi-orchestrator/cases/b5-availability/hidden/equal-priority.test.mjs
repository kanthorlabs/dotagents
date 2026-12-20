import assert from "node:assert/strict";
import { test } from "node:test";
import { open, orders, plain, spans } from "./support.mjs";

const day = ["2026-06-07T00:00", "2026-06-08T00:00"];

test("closed wins between an open and a closed override with equal priority", () => {
  const opened = { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T12:00", open: true, priority: 2 };
  const closed = { kind: "override", from: "2026-06-07T10:00", to: "2026-06-07T11:00", open: false, priority: 2 };
  const expected = spans(0, ["2026-06-07T08:00", "2026-06-07T10:00"], ["2026-06-07T11:00", "2026-06-07T12:00"]);
  assert.deepEqual(plain(open([opened, closed], ...day)), expected);
  assert.deepEqual(plain(open([closed, opened], ...day)), expected);
});

test("an open and a closed override on the same time give no open time", () => {
  const opened = { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T12:00", open: true, priority: 1 };
  const closed = { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T12:00", open: false, priority: 1 };
  assert.deepEqual(plain(open([opened, closed], ...day)), []);
  assert.deepEqual(plain(open([closed, opened], ...day)), []);
});

test("a higher override decides above a pair with equal priority", () => {
  const rules = [
    { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T12:00", open: true, priority: 2 },
    { kind: "override", from: "2026-06-07T10:00", to: "2026-06-07T11:00", open: false, priority: 2 },
    { kind: "override", from: "2026-06-07T10:15", to: "2026-06-07T10:45", open: true, priority: 3 }
  ];
  const expected = spans(0,
    ["2026-06-07T08:00", "2026-06-07T10:00"],
    ["2026-06-07T10:15", "2026-06-07T10:45"],
    ["2026-06-07T11:00", "2026-06-07T12:00"]);
  for (const order of orders(rules)) assert.deepEqual(plain(open(order, ...day)), expected);
});

test("2 closed overrides and 2 open overrides with equal priority", () => {
  const rules = [
    { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T14:00", open: true, priority: 4 },
    { kind: "override", from: "2026-06-07T13:00", to: "2026-06-07T18:00", open: true, priority: 4 },
    { kind: "override", from: "2026-06-07T09:00", to: "2026-06-07T10:00", open: false, priority: 4 },
    { kind: "override", from: "2026-06-07T13:30", to: "2026-06-07T15:00", open: false, priority: 4 }
  ];
  const expected = spans(0,
    ["2026-06-07T08:00", "2026-06-07T09:00"],
    ["2026-06-07T10:00", "2026-06-07T13:30"],
    ["2026-06-07T15:00", "2026-06-07T18:00"]);
  for (const order of orders(rules)) assert.deepEqual(plain(open(order, ...day)), expected);
});

test("2 weekly ranges that overlap give one interval", () => {
  const rules = [
    { kind: "weekly", days: ["sun"], start: "12:00", end: "18:00" },
    { kind: "weekly", days: ["sun"], start: "09:00", end: "13:00" }
  ];
  assert.deepEqual(plain(open(rules, ...day)), spans(0, ["2026-06-07T09:00", "2026-06-07T18:00"]));
});
