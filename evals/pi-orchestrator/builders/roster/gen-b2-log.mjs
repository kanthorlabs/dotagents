import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { MINUTE, caseDir, random, readRooms, wallTime } from "./common.mjs";

const CASE = "b2-waitlist-promotion";
const { openRoster, replay, formatLog } = await import(join(caseDir(CASE), "fixture", "src", "index.mjs"));
const rooms = readRooms(CASE);
const rng = random(20260609);
const PEOPLE = ["lee", "eve", "noor", "omar", "tom", "uma", "sam", "zoe", "ivo", "mia", "ned", "pia"];
const TOTAL = 180;
const PINNED_DAYS = { "HALL-1": [12], ATRIUM: [15], "LAB-2": [9, 20] };

const { roster, clock } = openRoster({ rooms });
const events = [];
const live = new Map();
let now = Date.parse("2026-06-01T07:05:00.000Z");
let bookings = 0;
let requests = 0;

function push(event, step = rng.int(10, 95)) {
  const stamped = { at: new Date(now + step * MINUTE).toISOString(), ...event };
  const [{ result }] = replay([stamped], { roster, setTime: clock.set });
  if (!result.ok) return false;
  now += step * MINUTE;
  events.push(stamped);
  return true;
}

function must(event, step) {
  if (!push(event, step)) throw new Error(`story event failed: ${JSON.stringify(event)}`);
}

function randomSlot(room) {
  for (;;) {
    const day = rng.int(9, 30);
    if (PINNED_DAYS[room]?.includes(day)) continue;
    const minutes = rng.int(14, 38) * 30;
    const length = rng.pick([60, 60, 90, 120]);
    return { start: wallTime(day, minutes), end: wallTime(day, minutes + length), day, minutes, length };
  }
}

function book(room, op = "book") {
  const slot = randomSlot(room);
  const id = `b-${String(bookings + 1).padStart(3, "0")}`;
  if (!push({ op, id, room, start: slot.start, end: slot.end, by: rng.pick(PEOPLE) })) return null;
  bookings += 1;
  if (op === "book") live.set(id, { room, ...slot });
  return id;
}

function storyBook(room, day, minutes, length, by) {
  bookings += 1;
  const id = `b-${String(bookings).padStart(3, "0")}`;
  must({ op: "book", id, room, start: wallTime(day, minutes), end: wallTime(day, minutes + length), by });
  return id;
}

function storyWait(room, day, minutes, length, by) {
  requests += 1;
  const id = `w-${String(requests).padStart(3, "0")}`;
  must({ op: "waitlist", id, room, start: wallTime(day, minutes), end: wallTime(day, minutes + length), by });
  return id;
}

function filler() {
  const room = rng.pick(["HALL-1", "HALL-1", "ATRIUM", "ATRIUM", "LAB-2", "LAB-2", "STUDIO-4"]);
  const roll = rng.next();
  const ids = [...live.entries()].filter(([, booking]) => booking.room === room).map(([id]) => id);
  if (room === "STUDIO-4" || roll < 0.5 || ids.length < 3) return void book(room);
  const id = rng.pick(ids);
  const booking = live.get(id);
  if (roll < 0.62) {
    if (push({ op: "cancel", id })) live.delete(id);
  } else if (roll < 0.7) {
    if (booking.length < 90) return;
    const length = booking.length - 30;
    if (push({ op: "shorten", id, end: wallTime(booking.day, booking.minutes + length) })) live.set(id, { ...booking, length });
  } else if (roll < 0.86) {
    const slot = randomSlot(room);
    if (push({ op: "reschedule", id, room, start: slot.start, end: slot.end })) live.set(id, { room, ...slot });
  } else {
    const held = book(room, "hold");
    if (held && rng.chance(0.7)) {
      must({ op: "confirm", id: held }, rng.int(3, 12));
    }
  }
}

const story = new Map();
const steps = [
  [5, () => story.set("hallTaken", storyBook("HALL-1", 12, 600, 120, "tom"))],
  [9, () => story.set("kim", storyBook("LAB-2", 9, 660, 60, "kim"))],
  [14, () => story.set("atriumTaken", storyBook("ATRIUM", 15, 840, 60, "ivo"))],
  [21, () => story.set("labPinned", storyBook("LAB-2", 20, 540, 180, "mia"))],
  [27, () => story.set("uma", storyWait("HALL-1", 12, 600, 60, "uma"))],
  [36, () => story.set("ana", storyWait("LAB-2", 9, 660, 60, "ana"))],
  [44, () => story.set("sam", storyWait("ATRIUM", 15, 840, 60, "sam"))],
  [52, () => story.set("ines", storyWait("LAB-2", 20, 600, 60, "ines"))],
  [63, () => story.set("raj", storyWait("LAB-2", 9, 660, 60, "raj"))],
  [71, () => story.set("zoe", storyWait("ATRIUM", 15, 840, 60, "zoe"))],
  [84, () => must({ op: "cancel", id: story.get("hallTaken") })],
  [112, () => must({ op: "cancel", id: story.get("atriumTaken") })],
  [139, () => must({ op: "reschedule", id: story.get("kim"), room: "LAB-2", start: wallTime(9, 840), end: wallTime(9, 900) })],
  [140, () => story.set("bo", storyBook("LAB-2", 9, 660, 60, "bo"))]
];

while (events.length < TOTAL) {
  if (steps.length > 0 && events.length >= steps[0][0]) steps.shift()[1]();
  else filler();
}

writeFileSync(join(caseDir(CASE), "fixture", "data", "events-2026-06.jsonl"), formatLog(events));
const tally = {};
for (const event of events) tally[event.op] = (tally[event.op] ?? 0) + 1;
console.log(events.length, tally, events.at(-1).at, Object.fromEntries(story));
