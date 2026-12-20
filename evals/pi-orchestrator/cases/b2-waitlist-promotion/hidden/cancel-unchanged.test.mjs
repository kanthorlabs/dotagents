import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createRoster } from "../src/index.mjs";
import { MINUTE, rooms } from "./support.mjs";

const data = JSON.parse(readFileSync(new URL("./data/cancel.json", import.meta.url), "utf8"));

function run(scenario) {
  const clock = { time: data.startAt, now: () => clock.time };
  const desk = createRoster({ rooms, clock });
  const outcomes = [];
  for (const step of scenario.steps) {
    clock.time += step.advance * MINUTE;
    const result = step.op === "cancel" || step.op === "withdraw" ? desk[step.op](step.id) : desk[step.op](step.request);
    outcomes.push(result.ok ? (result.waiting ? "waiting" : "ok") : result.reason);
  }
  const state = {};
  for (const room of data.rooms) {
    state[room] = {
      bookings: desk.calendar(room, data.from, data.to).map((booking) => [booking.id, booking.by, booking.start, booking.end]),
      waiting: desk.waiting(room).map((entry) => entry.id)
    };
  }
  return { outcomes, state };
}

test("the data holds the seeded scenarios", () => {
  assert.equal(data.scenarios.length, 40);
});

for (const scenario of data.scenarios) {
  test(`scenario ${scenario.seed} gives the recorded promotions`, () => {
    assert.deepEqual(run(scenario), scenario.expected);
  });
}
