import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const fixture = resolve(process.argv[2]);
const load = (path) => import(pathToFileURL(join(fixture, path)).href);
const { createQueue } = await load("src/queue/queue.mjs");
const { createClock } = await load("src/sched/clock.mjs");
const { createScheduler } = await load("src/sched/scheduler.mjs");

const start = Date.UTC(2026, 10, 3, 2, 12, 0);
const events = [];
const clock = createClock(start);
const queue = createQueue({ clock, log: (event) => events.push(event) });
const scheduler = createScheduler({ clock, queue });
const held = new Map();

const at = (text) => {
  const [minute, second] = text.split(":");
  return start + (Number(minute) - 12) * 60_000 + Math.round(Number(second) * 1000);
};

const steps = [
  ["12:01.310", "enqueue", "inv-4410"],
  ["12:01.322", "enqueue", "inv-4411"],
  ["12:01.340", "enqueue", "inv-4412", 5],
  ["12:02.105", "lease", "w-1", "inv-4412"],
  ["12:02.230", "lease", "w-2", "inv-4410"],
  ["12:02.611", "lease", "w-3", "inv-4411"],
  ["12:06.870", "ack", "w-1", "inv-4412"],
  ["12:09.120", "ack", "w-2", "inv-4410"],
  ["12:11.004", "nack", "w-3", "inv-4411", "upstream timeout"],
  ["12:14.550", "lease", "w-3", "inv-4411"],
  ["12:19.930", "ack", "w-3", "inv-4411"],
  ["12:40.118", "enqueue", "inv-4413"],
  ["12:40.127", "enqueue", "inv-4414"],
  ["12:41.300", "lease", "w-2", "inv-4413"],
  ["12:41.720", "lease", "w-1", "inv-4414"],
  ["12:47.915", "ack", "w-1", "inv-4414"],
  ["12:52.480", "ack", "w-2", "inv-4413"],
  ["13:30.201", "enqueue", "inv-4415"],
  ["13:30.640", "enqueue", "inv-4416", 5],
  ["13:31.090", "lease", "w-3", "inv-4416"],
  ["13:31.512", "lease", "w-1", "inv-4415"],
  ["13:35.777", "nack", "w-1", "inv-4415", "ledger locked"],
  ["13:38.203", "lease", "w-1", "inv-4415"],
  ["13:39.060", "ack", "w-3", "inv-4416"],
  ["13:41.940", "nack", "w-1", "inv-4415", "ledger locked"],
  ["13:44.350", "lease", "w-3", "inv-4415"],
  ["13:50.108", "ack", "w-3", "inv-4415"],
  ["14:06.900", "enqueue", "inv-4417"],
  ["14:07.120", "lease", "w-2", "inv-4417"],
  ["14:20.415", "enqueue", "inv-4418"],
  ["14:20.990", "lease", "w-3", "inv-4418"],
  ["14:26.300", "ack", "w-3", "inv-4418"],
  ["14:38.412", "lease", "w-1", "inv-4417"],
  ["14:41.903", "ack", "w-2", "inv-4417"],
  ["14:44.050", "enqueue", "inv-4419"],
  ["14:44.610", "lease", "w-3", "inv-4419"],
  ["14:49.870", "ack", "w-3", "inv-4419"],
  ["14:52.307", "ack", "w-1", "inv-4417"],
  ["15:10.220", "enqueue", "inv-4420"],
  ["15:10.905", "lease", "w-2", "inv-4420"],
  ["15:16.400", "ack", "w-2", "inv-4420"]
];

let nextTick = start + 1000;
for (const [time, action, first, second, third] of steps) {
  const target = at(time);
  while (nextTick <= target) {
    clock.set(nextTick);
    scheduler.tick();
    nextTick += 1000;
  }
  clock.set(target);
  if (action === "enqueue") queue.enqueue({ id: first, payload: { kind: "invoice" }, priority: second ?? 0 });
  if (action === "lease") {
    const granted = queue.lease(first);
    if (granted?.jobId !== second) throw new Error(`${time}: ${first} got ${granted?.jobId}, not ${second}`);
    held.set(`${first}/${second}`, granted);
  }
  if (action === "ack") queue.ack(held.get(`${first}/${second}`));
  if (action === "nack") queue.nack(held.get(`${first}/${second}`), third);
}

const text = events.map((event) => `${JSON.stringify({ ...event, at: new Date(event.at).toISOString() })}\n`).join("");
mkdirSync(join(fixture, "data", "incidents"), { recursive: true });
writeFileSync(join(fixture, "data", "incidents", "2026-11-03.log"), text);
console.log(text);
