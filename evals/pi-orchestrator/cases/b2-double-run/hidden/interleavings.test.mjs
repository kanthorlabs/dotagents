import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue, createClock, createScheduler, stats } from "./lib/api.mjs";

const EXPIRY = 30_000;
const OPERATIONS = ["ackA", "nackA", "heartbeatA", "sweep", "leaseB", "ackB"];
const PLANS = {
  "all operations at the expiry instant": () => EXPIRY,
  "operations that cross the expiry instant": (index) => EXPIRY - 3 + index,
  "operations in pairs around the expiry instant": (index) => EXPIRY - 1 + Math.floor(index / 2),
  "all operations before the expiry": () => EXPIRY - 10,
  "all operations after the expiry": (index) => EXPIRY + 5 + index
};

function permutations(items) {
  if (items.length <= 1) return [items];
  return items.flatMap((item, index) => permutations([...items.slice(0, index), ...items.slice(index + 1)]).map((rest) => [item, ...rest]));
}

function play(order, plan) {
  const clock = createClock(0);
  const queue = createQueue({ clock, leaseMs: EXPIRY });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "j" });
  const leaseA = queue.lease("w-a");
  let leaseB = null;
  let completions = 0;
  let leasesAfterCompletion = 0;
  const lease = (worker) => {
    const held = queue.lease(worker);
    if (held && completions > 0) leasesAfterCompletion += 1;
    return held;
  };
  const ack = (held) => {
    if (queue.ack(held) === true) completions += 1;
  };
  order.forEach((operation, index) => {
    clock.set(Math.max(clock.now(), plan(index)));
    if (operation === "ackA") ack(leaseA);
    if (operation === "nackA") queue.nack(leaseA, "failure of worker a");
    if (operation === "heartbeatA") queue.heartbeat(leaseA);
    if (operation === "sweep") scheduler.tick();
    if (operation === "leaseB") leaseB = lease("w-b");
    if (operation === "ackB" && leaseB) ack(leaseB);
  });
  for (let round = 0; round < 6; round += 1) {
    clock.advance(61_000);
    scheduler.tick();
    for (let held = lease("w-c"); held; held = lease("w-c")) ack(held);
  }
  return { completions, leasesAfterCompletion, state: queue.get("j").state, done: stats(queue).done, total: stats(queue).total };
}

for (const [name, plan] of Object.entries(PLANS)) {
  test(`each order completes the job once: ${name}`, () => {
    for (const order of permutations(OPERATIONS)) {
      const result = play(order, plan);
      assert.deepEqual(
        result,
        { completions: 1, leasesAfterCompletion: 0, state: "done", done: 1, total: 1 },
        `order ${order.join(", ")}`
      );
    }
  });
}
