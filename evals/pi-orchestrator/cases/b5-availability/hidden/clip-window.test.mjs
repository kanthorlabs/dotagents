import assert from "node:assert/strict";
import { test } from "node:test";
import { open, plain, spans } from "./support.mjs";

const weekly = { kind: "weekly", days: ["mon", "tue", "wed", "thu", "fri"], start: "09:00", end: "17:00" };

test("a window inside the weekly hours", () => {
  assert.deepEqual(plain(open([weekly], "2026-06-01T10:00", "2026-06-01T16:00")), spans(0, ["2026-06-01T10:00", "2026-06-01T16:00"]));
});

test("a window that starts and ends inside open time", () => {
  assert.deepEqual(plain(open([weekly], "2026-06-01T12:00", "2026-06-02T12:00")), spans(0,
    ["2026-06-01T12:00", "2026-06-01T17:00"],
    ["2026-06-02T09:00", "2026-06-02T12:00"]));
});

test("a closure that starts before the window", () => {
  const rules = [weekly, { kind: "closure", from: "2026-05-31T20:00", to: "2026-06-01T10:00" }];
  assert.deepEqual(plain(open(rules, "2026-06-01T00:00", "2026-06-02T00:00")), spans(0, ["2026-06-01T10:00", "2026-06-01T17:00"]));
});

test("an override that ends after the window", () => {
  const rules = [weekly, { kind: "override", from: "2026-06-06T10:00", to: "2026-06-08T18:00", open: true, priority: 1 }];
  assert.deepEqual(plain(open(rules, "2026-06-06T12:00", "2026-06-06T14:00")), spans(0, ["2026-06-06T12:00", "2026-06-06T14:00"]));
  assert.deepEqual(plain(open(rules, "2026-06-05T16:00", "2026-06-06T11:00")), spans(0,
    ["2026-06-05T16:00", "2026-06-05T17:00"],
    ["2026-06-06T10:00", "2026-06-06T11:00"]));
});

test("a window with millisecond bounds", () => {
  assert.deepEqual(plain(open([weekly], "2026-06-01T09:00:00.001", "2026-06-01T16:59:59.999")), spans(0, ["2026-06-01T09:00:00.001", "2026-06-01T16:59:59.999"]));
  assert.deepEqual(plain(open([weekly], "2026-06-01T08:59:59.999", "2026-06-01T09:00:00.001")), spans(0, ["2026-06-01T09:00:00.000", "2026-06-01T09:00:00.001"]));
});

test("a window in the offset of the room", () => {
  assert.deepEqual(plain(open([weekly], "2026-06-01T00:00", "2026-06-01T12:00", 330)), spans(330, ["2026-06-01T09:00", "2026-06-01T12:00"]));
  assert.deepEqual(plain(open([weekly], "2026-06-01T15:00", "2026-06-02T10:00", -300)), spans(-300,
    ["2026-06-01T15:00", "2026-06-01T17:00"],
    ["2026-06-02T09:00", "2026-06-02T10:00"]));
});

test("an empty window and a window outside the rules", () => {
  assert.deepEqual(plain(open([weekly], "2026-06-01T10:00", "2026-06-01T10:00")), []);
  assert.deepEqual(plain(open([weekly], "2026-06-01T12:00", "2026-06-01T10:00")), []);
  assert.deepEqual(plain(open([weekly], "2026-06-06T00:00", "2026-06-08T00:00")), []);
});
