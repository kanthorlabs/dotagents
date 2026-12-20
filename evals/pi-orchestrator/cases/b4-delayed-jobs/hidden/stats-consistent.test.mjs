import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createClock, createQueue, createScheduler, stats } from "./lib/api.mjs";

const data = JSON.parse(readFileSync(new URL("./data/stats-ops.json", import.meta.url), "utf8"));
const STATES = ["ready", "leased", "backoff", "delayed", "done", "dead", "cancelled"];

function count(queue, ids) {
  const counts = Object.fromEntries(STATES.map((state) => [state, 0]));
  for (const id of ids) counts[queue.get(id).state] += 1;
  return counts;
}

function shown(queue) {
  const values = stats(queue);
  return Object.fromEntries(STATES.map((state) => [state, values[state]]));
}

test("delayed jobs show under delayed until they are due", () => {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "a" }, { runAt: 2000 });
  queue.enqueue({ id: "b" }, { runAt: 3000 });
  queue.enqueue({ id: "c" });
  scheduler.tick();
  assert.equal(queue.get("a").state, "delayed");
  assert.deepEqual(shown(queue), { ready: 1, leased: 0, backoff: 0, delayed: 2, done: 0, dead: 0, cancelled: 0 });
  assert.equal(stats(queue).total, 3);
  clock.set(2000);
  scheduler.tick();
  assert.deepEqual(shown(queue), { ready: 2, leased: 0, backoff: 0, delayed: 1, done: 0, dead: 0, cancelled: 0 });
  queue.cancel("b");
  queue.ack(queue.lease("w-1"));
  assert.deepEqual(shown(queue), { ready: 1, leased: 0, backoff: 0, delayed: 0, done: 1, dead: 0, cancelled: 1 });
  assert.equal(stats(queue).total, 3);
});

test(`the stats equal a count of the jobs by state after each of ${data.operations.length} seeded operations (seed ${data.seed})`, () => {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  const ids = [];
  const held = [];
  let sawDelayed = 0;
  data.operations.forEach((operation, index) => {
    if (operation.op === "enqueue") {
      ids.push(operation.id);
      const job = { id: operation.id, priority: operation.priority };
      if (operation.runAt === null) queue.enqueue(job);
      else queue.enqueue(job, { runAt: operation.runAt });
    }
    if (operation.op === "step") {
      clock.advance(operation.ms);
      scheduler.tick();
    }
    if (operation.op === "lease") {
      const granted = queue.lease(operation.worker);
      if (granted) held.push(granted);
    }
    if (operation.op === "ack" && held.length > 0) queue.ack(held.splice(operation.pick % held.length, 1)[0]);
    if (operation.op === "nack" && held.length > 0) queue.nack(held.splice(operation.pick % held.length, 1)[0], "failure");
    if (operation.op === "cancel" && ids.length > 0) queue.cancel(ids[operation.pick % ids.length]);
    const counted = count(queue, ids);
    sawDelayed = Math.max(sawDelayed, counted.delayed);
    assert.deepEqual(shown(queue), counted, `after operation ${index + 1}: ${JSON.stringify(operation)}`);
    assert.equal(stats(queue).total, ids.length, `total after operation ${index + 1}`);
  });
  assert.ok(sawDelayed >= 5);
});
