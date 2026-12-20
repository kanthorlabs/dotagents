import { listDead, revive } from "./deadletter.mjs";
import { createLeaseTable, expireLeases, grant, release, renew } from "./lease.mjs";
import { insert, removeById, takeFirst } from "./priority.mjs";
import { DEFAULT_POLICY, fail, releaseDue } from "./retry.mjs";
import { createCounters, discard, FINISHED, transition } from "./transition.mjs";

export function createQueue({ clock, store = null, leaseMs = 30_000, policy = DEFAULT_POLICY, log = () => {} }) {
  const ctx = {
    jobs: new Map(),
    ready: [],
    counters: createCounters(),
    leases: createLeaseTable(),
    policy,
    save(job) {
      if (store) store.put(job);
    },
    record(type, job, workerId = null) {
      log({ at: clock.now(), type, job: job.id, worker: workerId, attempt: job.attempts });
    }
  };
  let sequence = 0;

  if (store) {
    for (const saved of store.list()) {
      const job = { ...saved, state: null };
      ctx.jobs.set(job.id, job);
      sequence = Math.max(sequence, job.seq);
      transition(ctx.counters, job, saved.state === "leased" ? "ready" : saved.state);
      if (job.state === "ready") insert(ctx.ready, job);
    }
  }

  function enqueue({ id, payload = null, priority = 0 }) {
    if (typeof id !== "string" || id === "") throw new TypeError("a job needs an id");
    if (ctx.jobs.has(id)) throw new Error(`duplicate job id: ${id}`);
    sequence += 1;
    const job = {
      id,
      payload,
      priority,
      seq: sequence,
      state: null,
      attempts: 0,
      enqueuedAt: clock.now(),
      retryAt: null,
      lastError: null,
      diedAt: null
    };
    ctx.jobs.set(id, job);
    transition(ctx.counters, job, "ready");
    insert(ctx.ready, job);
    ctx.save(job);
    ctx.record("enqueued", job);
    return id;
  }

  function lease(workerId) {
    const job = takeFirst(ctx.ready);
    if (!job) return null;
    job.attempts += 1;
    transition(ctx.counters, job, "leased");
    ctx.save(job);
    const granted = grant(ctx.leases, job.id, workerId, clock.now(), leaseMs);
    ctx.record("leased", job, workerId);
    return granted;
  }

  function guarded(operation) {
    return (held, ...rest) => {
      const record = ctx.leases.records.get(held?.jobId);
      const job = ctx.jobs.get(held?.jobId);
      if (!record || !job || job.state !== "leased" || record.token !== held.token) return false;
      operation(job, record, ...rest);
      return true;
    };
  }

  const ack = guarded((job, record) => {
    release(ctx.leases, job.id);
    transition(ctx.counters, job, "done");
    ctx.save(job);
    ctx.record("completed", job, record.workerId);
  });

  const nack = guarded((job, record, error) => {
    release(ctx.leases, job.id);
    ctx.record(fail(ctx, job, error, clock.now()), job, record.workerId);
  });

  const heartbeat = guarded((job, record) => {
    renew(ctx.leases, record, clock.now(), leaseMs);
  });

  function sweep() {
    const now = clock.now();
    expireLeases(ctx, now);
    releaseDue(ctx, now);
  }

  function cancel(id) {
    const job = ctx.jobs.get(id);
    if (!job || job.state === "leased" || FINISHED.includes(job.state)) return false;
    if (job.state === "ready") removeById(ctx.ready, id, ctx.jobs);
    job.retryAt = null;
    transition(ctx.counters, job, "cancelled");
    ctx.save(job);
    ctx.record("cancelled", job);
    return true;
  }

  function requeue(id) {
    const job = ctx.jobs.get(id);
    if (!job || job.state !== "dead") return false;
    revive(ctx, job);
    ctx.record("requeued", job);
    return true;
  }

  function forget(id) {
    const job = ctx.jobs.get(id);
    if (!job || !FINISHED.includes(job.state)) return false;
    discard(ctx.counters, job);
    ctx.jobs.delete(id);
    if (store) store.remove(id);
    return true;
  }

  function get(id) {
    const job = ctx.jobs.get(id);
    return job ? { ...job } : null;
  }

  return {
    enqueue,
    lease,
    ack,
    nack,
    heartbeat,
    sweep,
    cancel,
    requeue,
    forget,
    get,
    list: () => [...ctx.jobs.values()].map((job) => ({ ...job })),
    deadLetters: () => listDead(ctx.jobs),
    counters: () => ({ ...ctx.counters }),
    size: () => ctx.jobs.size
  };
}
