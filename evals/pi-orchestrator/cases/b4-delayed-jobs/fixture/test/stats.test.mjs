import assert from "node:assert/strict";
import { test } from "node:test";
import { countByType, eventsOfJob, leaseDurations, parseEventLog } from "../src/admin/events.mjs";
import { backlog, formatStats, oldestReady, stats } from "../src/admin/stats.mjs";
import { createQueue } from "../src/queue/queue.mjs";
import { createClock } from "../src/sched/clock.mjs";

test("stats count 3 jobs by state", () => {
  const queue = createQueue({ clock: createClock(0) });
  queue.enqueue({ id: "a" });
  queue.enqueue({ id: "b" });
  queue.enqueue({ id: "c" });
  queue.ack(queue.lease("w-1"));
  queue.lease("w-1");
  const values = stats(queue);
  assert.equal(values.ready, 1);
  assert.equal(values.leased, 1);
  assert.equal(values.done, 1);
  assert.equal(values.total, 3);
  assert.match(formatStats(values), /^ready {10}1\n/);
});

test("backlog groups the ready jobs by priority", () => {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  queue.enqueue({ id: "a", priority: 2 });
  clock.advance(5);
  queue.enqueue({ id: "b" });
  queue.enqueue({ id: "c", priority: 2 });
  assert.deepEqual(backlog(queue), [
    { priority: 2, count: 2 },
    { priority: 0, count: 1 }
  ]);
  assert.equal(oldestReady(queue), "a");
});

test("the queue logs each event of a job", () => {
  const clock = createClock(Date.UTC(2026, 0, 5, 8, 0, 0));
  const events = [];
  const queue = createQueue({ clock, log: (event) => events.push(event) });
  queue.enqueue({ id: "a" });
  queue.enqueue({ id: "b" });
  clock.advance(250);
  const held = queue.lease("w-1");
  clock.advance(4000);
  queue.ack(held);
  const text = events.map((event) => `${JSON.stringify({ ...event, at: new Date(event.at).toISOString() })}\n`).join("");
  const parsed = parseEventLog(text);
  assert.deepEqual(parsed, events);
  assert.deepEqual(eventsOfJob(parsed, "a").map((event) => event.type), ["enqueued", "leased", "completed"]);
  assert.deepEqual(countByType(parsed), { enqueued: 2, leased: 1, completed: 1 });
  assert.deepEqual(leaseDurations(parsed), [{ job: "a", worker: "w-1", attempt: 1, ms: 4000, end: "completed" }]);
});
