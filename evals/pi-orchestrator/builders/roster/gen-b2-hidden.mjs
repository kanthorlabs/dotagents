import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { MINUTE, caseDir, random, readRooms } from "./common.mjs";

const CASE = "b2-waitlist-promotion";
const { createRoster } = await import(join(caseDir(CASE), "fixture", "src", "index.mjs"));
const rooms = readRooms(CASE);
const ROOMS = ["LAB-2", "ATRIUM"];
const PEOPLE = ["ana", "raj", "eve", "lee", "kim", "bo", "zoe", "sam"];
const startAt = Date.UTC(2026, 5, 1, 8);
const from = Date.UTC(2026, 5, 3);
const to = Date.UTC(2026, 5, 4);

function build(seed) {
  const rng = random(seed);
  const steps = [];
  const ids = [];
  for (let number = 1; number <= 30; number += 1) {
    const roll = rng.next();
    const advance = rng.int(0, 3);
    if (roll < 0.25 && ids.length > 0) {
      steps.push({ op: rng.chance(0.85) ? "cancel" : "withdraw", id: rng.pick(ids), advance });
      continue;
    }
    const start = from + rng.int(28, 76) * 15 * MINUTE;
    const id = `s${seed}-${number}`;
    ids.push(id);
    steps.push({
      op: roll < 0.6 ? "book" : "waitlist",
      advance,
      request: { id, room: rng.pick(ROOMS), start, end: start + rng.pick([30, 60, 60, 90, 120]) * MINUTE, by: rng.pick(PEOPLE) }
    });
  }
  return steps;
}

function run(steps) {
  const clock = { time: startAt, now: () => clock.time };
  const desk = createRoster({ rooms, clock });
  const outcomes = [];
  for (const step of steps) {
    clock.time += step.advance * MINUTE;
    const result = step.op === "cancel" || step.op === "withdraw" ? desk[step.op](step.id) : desk[step.op](step.request);
    outcomes.push(result.ok ? (result.waiting ? "waiting" : "ok") : result.reason);
  }
  const state = {};
  for (const room of ROOMS) {
    state[room] = {
      bookings: desk.calendar(room, from, to).map((booking) => [booking.id, booking.by, booking.start, booking.end]),
      waiting: desk.waiting(room).map((entry) => entry.id)
    };
  }
  return { outcomes, state };
}

const scenarios = [];
for (let seed = 101; seed <= 140; seed += 1) {
  const steps = build(seed);
  scenarios.push({ seed, steps, expected: run(steps) });
}
writeFileSync(join(caseDir(CASE), "hidden", "data", "cancel.json"), `${JSON.stringify({ startAt, from, to, rooms: ROOMS, scenarios })}\n`);
const promoted = scenarios.reduce((sum, { steps, expected }) => sum + Object.values(expected.state).flatMap((room) => room.bookings).filter(([id]) => steps.some((step) => step.op === "waitlist" && step.request.id === id)).length, 0);
console.log("scenarios", scenarios.length, "bookings from waitlist requests", promoted);
