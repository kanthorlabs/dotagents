import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { toCsv, toIcs } from "../src/index.mjs";

const rooms = JSON.parse(readFileSync(new URL("../data/rooms.json", import.meta.url), "utf8"));
const bookings = [
  { id: "b-1", room: "STUDIO-4", start: Date.UTC(2026, 5, 3, 4, 30), end: Date.UTC(2026, 5, 3, 5, 30), by: "Lee, Kim", status: "active" },
  { id: "b-2", room: "HALL-1", start: Date.UTC(2026, 5, 3, 9), end: Date.UTC(2026, 5, 3, 10), by: "the \"A\" team", status: "held" }
];

test("the calendar export has one event for each booking", () => {
  const lines = toIcs(bookings, rooms).split("\r\n");
  assert.equal(lines[0], "BEGIN:VCALENDAR");
  assert.equal(lines.at(-2), "END:VCALENDAR");
  assert.equal(lines.filter((line) => line === "BEGIN:VEVENT").length, 2);
  assert.ok(lines.includes("UID:b-1@roster"));
  assert.ok(lines.includes("DTSTART:20260603T043000Z"));
  assert.ok(lines.includes("DTEND:20260603T053000Z"));
  assert.ok(lines.includes("SUMMARY:Studio 4: Lee\\, Kim"));
  assert.ok(lines.includes("STATUS:TENTATIVE"));
});

test("the CSV export uses the local time of the room", () => {
  const lines = toCsv(bookings, rooms).split("\n");
  assert.equal(lines[0], "id,room,start,end,offset,by,status");
  assert.equal(lines[1], "b-1,STUDIO-4,2026-06-03T10:00,2026-06-03T11:00,+05:30,\"Lee, Kim\",active");
  assert.equal(lines[2], "b-2,HALL-1,2026-06-03T09:00,2026-06-03T10:00,+00:00,\"the \"\"A\"\" team\",held");
  assert.equal(lines[3], "");
});
