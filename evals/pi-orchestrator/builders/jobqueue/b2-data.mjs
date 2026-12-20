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
const { retryTrace, validLeaseTrace } = await load(join(hidden, "lib/scenarios.mjs"));

const policies = [null, { maxAttempts: 3, baseMs: 500, factor: 3, capMs: 2000 }, { maxAttempts: 8, baseMs: 1000, factor: 2, capMs: 60_000 }];
writeFileSync(join(hidden, "data/retry.json"), `${JSON.stringify(policies.map((policy) => ({ policy, trace: retryTrace(api, policy ?? undefined) })), null, 1)}\n`);
writeFileSync(join(hidden, "data/valid-lease.json"), `${JSON.stringify(validLeaseTrace(api), null, 1)}\n`);
