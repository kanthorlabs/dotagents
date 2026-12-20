import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createClock, createQueue, createScheduler } from "./lib/api.mjs";

const data = JSON.parse(readFileSync(new URL("./data/due-order.json", import.meta.url), "utf8"));

function play(operations) {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  const leased = [];
  for (const operation of operations) {
    if (operation.op === "set") clock.set(operation.to);
    if (operation.op === "tick") scheduler.tick();
    if (operation.op === "enqueue") {
      const job = { id: operation.id, priority: operation.priority };
      if (operation.runAt === null) queue.enqueue(job);
      else queue.enqueue(job, { runAt: operation.runAt });
    }
    if (operation.op === "lease") {
      const held = queue.lease("w-1");
      leased.push(held ? held.jobId : null);
      if (held) queue.ack(held);
    }
  }
  return leased;
}

test("jobs that are due at one tick with one priority keep the enqueue sequence", () => {
  const leased = play([
    { op: "enqueue", id: "d1", priority: 1, runAt: 1000 },
    { op: "enqueue", id: "i1", priority: 1, runAt: null },
    { op: "enqueue", id: "d2", priority: 1, runAt: 1000 },
    { op: "enqueue", id: "d3", priority: 2, runAt: 1000 },
    { op: "enqueue", id: "i2", priority: 1, runAt: null },
    { op: "enqueue", id: "d4", priority: 1, runAt: 400 },
    { op: "set", to: 1000 },
    { op: "tick" },
    ...Array.from({ length: 7 }, () => ({ op: "lease" }))
  ]);
  assert.deepEqual(leased, ["d3", "d1", "i1", "d2", "i2", "d4", null]);
});

test(`${data.jobs} seeded jobs with priorities and delays are leased in the documented order (seed ${data.seed})`, () => {
  const leased = play(data.operations);
  assert.equal(leased.length, data.expected.length);
  for (let index = 0; index < data.expected.length; index += 1) {
    assert.equal(leased[index], data.expected[index], `lease number ${index + 1}`);
  }
});
