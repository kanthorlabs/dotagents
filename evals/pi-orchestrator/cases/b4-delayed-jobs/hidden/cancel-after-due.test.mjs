import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock, createQueue, createScheduler, stats } from "./lib/api.mjs";

function drain(queue) {
  const order = [];
  for (let held = queue.lease("w-1"); held; held = queue.lease("w-1")) {
    order.push(held.jobId);
    queue.ack(held);
  }
  return order;
}

test("cancel removes a job that became due in a small ready list", () => {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "d", priority: 2 }, { runAt: 1000 });
  queue.enqueue({ id: "a", priority: 1 });
  queue.enqueue({ id: "b", priority: 3 });
  queue.enqueue({ id: "c", priority: 2 });
  clock.set(1000);
  scheduler.tick();
  assert.equal(queue.cancel("d"), true);
  assert.equal(queue.get("d").state, "cancelled");
  assert.deepEqual(drain(queue), ["b", "c", "a"]);
});

test("cancel removes jobs that became due in a ready list of 500 jobs", () => {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  const immediate = [];
  const delayed = [];
  for (let index = 0; index < 520; index += 1) {
    const job = { id: `job-${index}`, priority: (index * 7) % 5 };
    if (index % 26 === 0) {
      delayed.push(job);
      queue.enqueue(job, { runAt: 1000 + (index % 3) * 500 });
    } else {
      immediate.push(job);
      queue.enqueue(job);
    }
  }
  assert.equal(delayed.length, 20);
  clock.set(2000);
  scheduler.tick();
  const cancelled = delayed.filter((job, index) => index % 4 !== 3);
  const kept = delayed.filter((job, index) => index % 4 === 3);
  for (const job of cancelled) assert.equal(queue.cancel(job.id), true, job.id);
  for (const job of cancelled) assert.equal(queue.get(job.id).state, "cancelled");
  assert.equal(stats(queue).cancelled, cancelled.length);
  assert.equal(stats(queue).ready, immediate.length + kept.length);
  const number = (job) => Number(job.id.slice(4));
  const expected = [...immediate, ...kept]
    .sort((left, right) => right.priority - left.priority || number(left) - number(right))
    .map((job) => job.id);
  assert.deepEqual(drain(queue), expected);
  for (const job of cancelled) assert.equal(queue.get(job.id).attempts, 0);
});
