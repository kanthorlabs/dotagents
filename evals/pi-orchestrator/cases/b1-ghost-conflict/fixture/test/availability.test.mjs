import assert from "node:assert/strict";
import { test } from "node:test";
import { exceptionsIn, isOpen, openIntervals } from "../src/index.mjs";

const at = (text) => Date.parse(`${text}:00Z`);
const weekly = { kind: "weekly", days: ["mon", "tue", "wed", "thu", "fri"], start: "09:00", end: "17:00" };

function room(rules, offsetMinutes = 0) {
  return { id: "T", offsetMinutes, rules };
}

test("weekly hours alone", () => {
  const open = openIntervals(room([weekly]), at("2026-06-01T00:00"), at("2026-06-03T00:00"));
  assert.deepEqual(open, [
    { start: at("2026-06-01T09:00"), end: at("2026-06-01T17:00") },
    { start: at("2026-06-02T09:00"), end: at("2026-06-02T17:00") }
  ]);
});

test("a closure removes time from the weekly hours", () => {
  const closure = { kind: "closure", from: "2026-06-02T12:00", to: "2026-06-02T13:00" };
  const open = openIntervals(room([weekly, closure]), at("2026-06-02T00:00"), at("2026-06-03T00:00"));
  assert.deepEqual(open, [
    { start: at("2026-06-02T09:00"), end: at("2026-06-02T12:00") },
    { start: at("2026-06-02T13:00"), end: at("2026-06-02T17:00") }
  ]);
});

test("an open override opens a closed day", () => {
  const override = { kind: "override", from: "2026-06-06T10:00", to: "2026-06-06T14:00", open: true, priority: 1 };
  const open = openIntervals(room([weekly, override]), at("2026-06-06T00:00"), at("2026-06-07T00:00"));
  assert.deepEqual(open, [{ start: at("2026-06-06T10:00"), end: at("2026-06-06T14:00") }]);
});

test("an override is above a closure, in each list order", () => {
  const closure = { kind: "closure", from: "2026-06-06T12:00", to: "2026-06-06T13:00" };
  const override = { kind: "override", from: "2026-06-06T10:00", to: "2026-06-06T16:00", open: true, priority: 1 };
  const expected = [{ start: at("2026-06-06T10:00"), end: at("2026-06-06T16:00") }];
  for (const rules of [[weekly, closure, override], [override, closure, weekly]]) {
    assert.deepEqual(openIntervals(room(rules), at("2026-06-06T00:00"), at("2026-06-07T00:00")), expected);
  }
});

test("closed wins between overrides with equal priority", () => {
  const opened = { kind: "override", from: "2026-06-07T08:00", to: "2026-06-07T12:00", open: true, priority: 2 };
  const closed = { kind: "override", from: "2026-06-07T10:00", to: "2026-06-07T11:00", open: false, priority: 2 };
  const expected = [
    { start: at("2026-06-07T08:00"), end: at("2026-06-07T10:00") },
    { start: at("2026-06-07T11:00"), end: at("2026-06-07T12:00") }
  ];
  for (const rules of [[opened, closed], [closed, opened]]) {
    assert.deepEqual(openIntervals(room(rules), at("2026-06-07T00:00"), at("2026-06-08T00:00")), expected);
  }
});

test("weekly hours use the offset of the room and can pass midnight", () => {
  const night = { kind: "weekly", days: ["sat"], start: "22:00", end: "02:00" };
  const open = openIntervals(room([night], -300), at("2026-06-07T00:00"), at("2026-06-08T00:00"));
  assert.deepEqual(open, [{ start: at("2026-06-07T03:00"), end: at("2026-06-07T07:00") }]);
});

test("isOpen needs the whole interval", () => {
  assert.equal(isOpen(room([weekly]), at("2026-06-01T09:00"), at("2026-06-01T17:00")), true);
  assert.equal(isOpen(room([weekly]), at("2026-06-01T16:00"), at("2026-06-01T17:30")), false);
  assert.equal(isOpen(room([weekly]), at("2026-06-06T10:00"), at("2026-06-06T11:00")), false);
});

test("exceptionsIn lists the closures and the overrides of a window", () => {
  const closure = { kind: "closure", from: "2026-06-02T12:00", to: "2026-06-02T13:00", reason: "cleaning" };
  const found = exceptionsIn(room([weekly, closure]), at("2026-06-02T00:00"), at("2026-06-03T00:00"));
  assert.deepEqual(found.map((rule) => rule.reason), ["cleaning"]);
  assert.throws(() => openIntervals(room([{ kind: "holiday" }]), 0, 10), RangeError);
});
