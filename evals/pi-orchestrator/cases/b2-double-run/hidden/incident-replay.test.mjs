import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue, createClock, createScheduler, stats } from "./lib/api.mjs";

test("the interleaving of the incident completes the job once", () => {
  const start = Date.UTC(2026, 10, 3, 2, 14, 0);
  const events = [];
  const clock = createClock(start + 6_900);
  const queue = createQueue({ clock, log: (event) => events.push(event) });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "inv-4417", payload: { kind: "invoice" } });
  clock.set(start + 7_120);
  const slow = queue.lease("w-2");
  for (let second = 8; second <= 38; second += 1) {
    clock.set(start + second * 1000);
    scheduler.tick();
  }
  clock.set(start + 38_412);
  const fast = queue.lease("w-1");
  assert.equal(fast.jobId, "inv-4417");
  clock.set(start + 41_903);
  const slowAck = queue.ack(slow);
  assert.equal(queue.get("inv-4417").state, "leased");
  clock.set(start + 52_307);
  const fastAck = queue.ack(fast);
  assert.deepEqual([slowAck, fastAck], [false, true]);
  assert.equal(events.filter((event) => event.type === "completed").length, 1);
  assert.equal(queue.get("inv-4417").state, "done");
  for (let second = 53; second <= 200; second += 1) {
    clock.set(start + second * 1000);
    scheduler.tick();
    assert.equal(queue.lease("w-3"), null);
  }
  assert.equal(stats(queue).done, 1);
  assert.equal(stats(queue).total, 1);
});
