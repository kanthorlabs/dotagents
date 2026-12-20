import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock, createQueue, createScheduler } from "./lib/api.mjs";

test("cancel removes a delayed job before runAt", () => {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "a" }, { runAt: 4000 });
  queue.enqueue({ id: "b" }, { runAt: 4000 });
  clock.set(1000);
  scheduler.tick();
  assert.equal(queue.cancel("a"), true);
  assert.equal(queue.cancel("a"), false);
  assert.equal(queue.get("a").state, "cancelled");
  for (const time of [3999, 4000, 4001, 90_000]) {
    clock.set(time);
    scheduler.tick();
    const held = queue.lease("w-1");
    if (time < 4000) assert.equal(held, null);
    if (time === 4000) {
      assert.equal(held.jobId, "b");
      assert.equal(queue.ack(held), true);
    }
    if (time > 4000) assert.equal(held, null);
  }
  assert.equal(queue.get("a").state, "cancelled");
  assert.equal(queue.get("a").attempts, 0);
});

test("cancel removes a delayed job at the instant before it is due", () => {
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "a", priority: 3 }, { runAt: 2000 });
  queue.enqueue({ id: "b" });
  clock.set(1999);
  scheduler.tick();
  assert.equal(queue.cancel("a"), true);
  clock.set(2000);
  scheduler.tick();
  assert.equal(queue.lease("w-1").jobId, "b");
  assert.equal(queue.lease("w-1"), null);
  assert.equal(queue.get("a").state, "cancelled");
});
