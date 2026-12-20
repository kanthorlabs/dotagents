import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const fixture = resolve(process.argv[2]);
const hidden = resolve(process.argv[3]);
const load = (path) => import(pathToFileURL(path).href);
const api = {
  ...(await load(join(fixture, "src/queue/queue.mjs"))),
  ...(await load(join(fixture, "src/sched/clock.mjs"))),
  ...(await load(join(fixture, "src/sched/scheduler.mjs"))),
  ...(await load(join(fixture, "src/admin/stats.mjs")))
};
const { immediateTrace, random } = await load(join(hidden, "lib/scenarios.mjs"));

const keys = ["ready", "leased", "backoff", "done", "dead", "cancelled", "total"];
const seeds = [20261, 20262, 20263];
writeFileSync(join(hidden, "data/immediate.json"), `${JSON.stringify({ keys, runs: seeds.map((seed) => ({ seed, ...immediateTrace(api, seed, keys) })) })}\n`);

function dueOrder(seed) {
  const next = random(seed);
  const pickInt = (limit) => Math.floor(next() * limit);
  const operations = [];
  const expected = [];
  const waiting = [];
  let jobs = 0;
  for (let phase = 0; phase <= 12; phase += 1) {
    const now = phase * 1000;
    operations.push({ op: "set", to: now });
    const batch = phase < 9 ? 20 + pickInt(6) : 0;
    for (let index = 0; index < batch && jobs < 200; index += 1) {
      jobs += 1;
      const roll = next();
      let runAt = null;
      if (roll < 0.35) runAt = now + 1000 * (1 + pickInt(4));
      else if (roll < 0.5) runAt = now + 250 * (1 + pickInt(12));
      else if (roll < 0.56) runAt = now - 1000 * pickInt(3);
      const job = { id: `job-${jobs}`, priority: pickInt(4), runAt, seq: jobs };
      waiting.push(job);
      operations.push({ op: "enqueue", id: job.id, priority: job.priority, runAt });
    }
    operations.push({ op: "tick" });
    const leases = phase < 12 ? 10 + pickInt(12) : 260;
    for (let index = 0; index < leases; index += 1) {
      const visible = waiting.filter((job) => job.runAt === null || job.runAt <= now);
      visible.sort((left, right) => right.priority - left.priority || left.seq - right.seq);
      operations.push({ op: "lease" });
      if (visible.length === 0) {
        expected.push(null);
        if (phase === 12) break;
        continue;
      }
      expected.push(visible[0].id);
      waiting.splice(waiting.indexOf(visible[0]), 1);
    }
  }
  if (waiting.length > 0) throw new Error(`${waiting.length} jobs never ran`);
  return { seed, jobs, operations, expected };
}

function statsOperations(seed) {
  const next = random(seed);
  const pickInt = (limit) => Math.floor(next() * limit);
  const operations = [];
  let now = 0;
  let jobs = 0;
  while (operations.length < 300) {
    const roll = next();
    if (roll < 0.34) {
      jobs += 1;
      const delayed = next() < 0.55;
      operations.push({ op: "enqueue", id: `job-${jobs}`, priority: pickInt(3), runAt: delayed ? now + 500 * (1 + pickInt(10)) : null });
    } else if (roll < 0.54) {
      const ms = 300 + pickInt(1700);
      now += ms;
      operations.push({ op: "step", ms });
    } else if (roll < 0.72) operations.push({ op: "lease", worker: `w-${1 + pickInt(3)}` });
    else if (roll < 0.82) operations.push({ op: "ack", pick: pickInt(1000) });
    else if (roll < 0.9) operations.push({ op: "nack", pick: pickInt(1000) });
    else operations.push({ op: "cancel", pick: pickInt(1000) });
  }
  return { seed, operations };
}

writeFileSync(join(hidden, "data/due-order.json"), `${JSON.stringify(dueOrder(4107))}\n`);
writeFileSync(join(hidden, "data/stats-ops.json"), `${JSON.stringify(statsOperations(5519))}\n`);
