import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { formatLog, openRoster, parseLog, readLog, readRooms } from "../src/index.mjs";

const io = { readFile: (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8") };
const rooms = readRooms(io, "data/rooms.json");
const at = (text) => Date.parse(`${text}:00Z`);

const events = [
  { at: "2026-06-01T08:00:00.000Z", op: "book", id: "b-1", room: "HALL-1", start: "2026-06-03T09:00", end: "2026-06-03T10:00", by: "lee" },
  { at: "2026-06-01T08:05:00.000Z", op: "book", id: "b-2", room: "STUDIO-4", start: "2026-06-03T10:00", end: "2026-06-03T11:00", by: "kim" },
  { at: "2026-06-01T08:10:00.000Z", op: "hold", id: "b-3", room: "HALL-1", start: "2026-06-03T12:00", end: "2026-06-03T13:00", by: "bo" },
  { at: "2026-06-01T08:12:00.000Z", op: "book", id: "b-4", room: "HALL-1", start: "2026-06-03T09:30", end: "2026-06-03T10:30", by: "eve" },
  { at: "2026-06-01T08:20:00.000Z", op: "confirm", id: "b-3" },
  { at: "2026-06-01T09:00:00.000Z", op: "cancel", id: "b-1" }
];

test("a log replays on a new roster", () => {
  const { roster, clock, results } = openRoster({ rooms, events });
  assert.deepEqual(results.map(({ result }) => result.ok), [true, true, true, false, true, true]);
  assert.equal(results[3].result.reason, "conflict");
  assert.equal(clock.now(), at("2026-06-01T09:00"));
  assert.deepEqual(roster.calendar("HALL-1", at("2026-06-03T00:00"), at("2026-06-04T00:00")).map((booking) => booking.id), ["b-3"]);
  assert.equal(roster.get("b-2").start, Date.UTC(2026, 5, 3, 4, 30));
});

test("the log text keeps one operation on each line", () => {
  const text = formatLog(events);
  assert.equal(text.split("\n").length, events.length + 1);
  assert.deepEqual(parseLog(text), events);
  assert.throws(() => parseLog("{\"at\":\"2026-06-01T08:00:00.000Z\",\"op\":\"erase\"}\n"), RangeError);
  assert.throws(() => parseLog("not json\n"), SyntaxError);
});

test("readLog reads through the injected file access", () => {
  const memory = { readFile: (path) => (path === "log.jsonl" ? formatLog(events.slice(0, 2)) : "") };
  assert.equal(readLog(memory, "log.jsonl").length, 2);
});
