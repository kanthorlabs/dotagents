import { bury } from "./deadletter.mjs";
import { insert } from "./priority.mjs";
import { transition } from "./transition.mjs";

export const DEFAULT_POLICY = { maxAttempts: 5, baseMs: 1000, factor: 2, capMs: 60_000 };

export function backoffMs(policy, attempts) {
  return Math.min(policy.capMs, policy.baseMs * policy.factor ** (attempts - 1));
}

export function fail(ctx, job, error, now) {
  job.lastError = String(error?.message ?? error);
  if (job.attempts >= ctx.policy.maxAttempts) {
    bury(ctx, job, now);
    return "dead";
  }
  job.retryAt = now + backoffMs(ctx.policy, job.attempts);
  transition(ctx.counters, job, "backoff");
  ctx.save(job);
  return "failed";
}

export function releaseDue(ctx, now) {
  for (const job of ctx.jobs.values()) {
    if (job.state !== "backoff" || job.retryAt > now) continue;
    job.retryAt = null;
    transition(ctx.counters, job, "ready");
    insert(ctx.ready, job);
    ctx.save(job);
  }
}
