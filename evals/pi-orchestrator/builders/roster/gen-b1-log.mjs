import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { MINUTE, caseDir, random, readRooms, wallTime } from "./common.mjs";

const CASE = "b1-ghost-conflict";
const { openRoster, replay, formatLog } = await import(join(caseDir(CASE), "fixture", "src", "index.mjs"));
const rooms = readRooms(CASE);
const rng = random(20260614);
const PEOPLE = ["lee", "kim", "bo", "eve", "raj", "noor", "omar", "ines", "tom", "uma", "sam", "zoe"];
const TOTAL = 180;

const { roster, clock } = openRoster({ rooms });
const events = [];
const live = new Map();
let now = Date.parse("2026-06-01T07:05:00.000Z");
let count = 0;

function push(event) {
  const step = rng.int(15, 110) * MINUTE;
  const stamped = { at: new Date(now + step).toISOString(), ...event };
  const [{ result }] = replay([stamped], { roster, setTime: clock.set });
  if (!result.ok) return false;
  now += step;
  events.push(stamped);
  return true;
}

function must(event) {
  if (!push(event)) throw new Error(`story event failed: ${JSON.stringify(event)}`);
}

function nextId() {
  count += 1;
  return `b-${String(count).padStart(3, "0")}`;
}

function reserved(room, day) {
  return (room === "LAB-2" && day === 14) || (room === "ATRIUM" && (day === 18 || day === 19));
}

function randomSlot(room) {
  for (;;) {
    const day = rng.int(13, 30);
    if (reserved(room, day)) continue;
    const start = rng.int(14, 38) * 30;
    const length = rng.pick([60, 60, 90, 120]);
    return { start: wallTime(day, start), end: wallTime(day, start + length), day, minutes: start, length };
  }
}

function book(room, slot = randomSlot(room), by = rng.pick(PEOPLE)) {
  const id = nextId();
  const ok = push({ op: "book", id, room, start: slot.start, end: slot.end, by });
  if (ok) live.set(id, { room, ...slot, moved: false });
  else count -= 1;
  return ok ? id : null;
}

function storyBook(room, day, start, length, by) {
  const id = nextId();
  must({ op: "book", id, room, start: wallTime(day, start), end: wallTime(day, start + length), by });
  return id;
}

function candidates(filter) {
  return [...live.entries()].filter(([, booking]) => filter(booking)).map(([id]) => id);
}

function cancel(id) {
  if (push({ op: "cancel", id })) live.delete(id);
}

function move(id, room) {
  const slot = randomSlot(room);
  if (push({ op: "reschedule", id, room, start: slot.start, end: slot.end })) live.set(id, { room, ...slot, moved: true });
}

function shorten(id) {
  const booking = live.get(id);
  if (booking.length < 90) return;
  const length = booking.length - 30;
  if (push({ op: "shorten", id, end: wallTime(booking.day, booking.minutes + length) })) live.set(id, { ...booking, length });
}

function adjacent(room) {
  const ids = candidates((booking) => booking.room === room);
  if (ids.length === 0) return;
  const before = live.get(rng.pick(ids));
  const start = before.minutes + before.length;
  book(room, { start: wallTime(before.day, start), end: wallTime(before.day, start + 60), day: before.day, minutes: start, length: 60 });
}

function filler() {
  const room = rng.pick(["HALL-1", "HALL-1", "ATRIUM", "ATRIUM", "LAB-2", "LAB-2", "STUDIO-4"]);
  const roll = rng.next();
  if (room === "STUDIO-4") {
    const day = rng.int(15, 19);
    return void book(room, { start: wallTime(day, 600), end: wallTime(day, 660), day, minutes: 600, length: 60 });
  }
  const ids = candidates((booking) => booking.room === room);
  if (roll < 0.5 || ids.length < 3) return void book(room);
  if (roll < 0.62) return void cancel(rng.pick(ids));
  if (roll < 0.7) return void shorten(rng.pick(ids));
  if (room === "HALL-1") return void adjacent(room);
  const target = rng.chance(0.25) ? (room === "ATRIUM" ? "LAB-2" : "ATRIUM") : room;
  move(rng.pick(ids), target);
}

const story = new Map();
const steps = [
  [6, () => story.set("decoy", storyBook("LAB-2", 14, 540, 60, "noor"))],
  [10, () => story.set("lab", storyBook("LAB-2", 14, 600, 60, "omar"))],
  [18, () => story.set("atrium", storyBook("ATRIUM", 18, 780, 90, "ines"))],
  [26, () => story.set("twice", storyBook("ATRIUM", 22, 600, 60, "tom"))],
  [34, () => story.set("across", storyBook("LAB-2", 20, 840, 60, "uma"))],
  [48, () => must({ op: "reschedule", id: story.get("lab"), room: "LAB-2", start: wallTime(16, 900), end: wallTime(16, 960) })],
  [57, () => must({ op: "reschedule", id: story.get("atrium"), room: "ATRIUM", start: wallTime(19, 780), end: wallTime(19, 870) })],
  [66, () => must({ op: "reschedule", id: story.get("twice"), room: "ATRIUM", start: wallTime(24, 660), end: wallTime(24, 720) })],
  [75, () => must({ op: "reschedule", id: story.get("across"), room: "ATRIUM", start: wallTime(21, 840), end: wallTime(21, 900) })],
  [90, () => must({ op: "reschedule", id: story.get("twice"), room: "ATRIUM", start: wallTime(25, 960), end: wallTime(25, 1020) })],
  [104, () => must({ op: "cancel", id: story.get("lab") })],
  [117, () => must({ op: "cancel", id: story.get("atrium") })],
  [131, () => must({ op: "cancel", id: story.get("twice") })],
  [146, () => must({ op: "cancel", id: story.get("across") })]
];

while (events.length < TOTAL) {
  if (steps.length > 0 && events.length >= steps[0][0]) steps.shift()[1]();
  else filler();
}

writeFileSync(join(caseDir(CASE), "fixture", "data", "events-2026-06.jsonl"), formatLog(events));
const tally = {};
for (const event of events) tally[event.op] = (tally[event.op] ?? 0) + 1;
console.log(events.length, tally, events.at(-1).at, Object.fromEntries(story));
