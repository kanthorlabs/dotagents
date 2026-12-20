import { insert } from "./priority.mjs";
import { transition } from "./transition.mjs";

export function bury(ctx, job, now) {
  job.retryAt = null;
  job.diedAt = now;
  transition(ctx.counters, job, "dead");
  ctx.save(job);
}

export function listDead(jobs) {
  return [...jobs.values()]
    .filter((job) => job.state === "dead")
    .map(({ id, attempts, lastError, diedAt }) => ({ id, attempts, lastError, diedAt }));
}

export function revive(ctx, job) {
  job.attempts = 0;
  job.diedAt = null;
  transition(ctx.counters, job, "ready");
  insert(ctx.ready, job);
  ctx.save(job);
}
