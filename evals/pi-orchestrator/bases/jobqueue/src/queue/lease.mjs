import { insert } from "./priority.mjs";
import { transition } from "./transition.mjs";

export function createLeaseTable() {
  return { records: new Map(), issued: 0 };
}

export function grant(table, jobId, workerId, now, ttlMs) {
  table.issued += 1;
  const record = { jobId, workerId, token: `L${table.issued}`, expiresAt: now + ttlMs };
  table.records.set(jobId, record);
  return { ...record };
}

export function isExpired(lease, now) {
  return lease.expiresAt <= now;
}

export function currentRecord(table, lease, now) {
  const record = table.records.get(lease.jobId);
  if (!record || record.token !== lease.token || isExpired(record, now)) return null;
  return record;
}

export function renew(record, now, ttlMs) {
  record.expiresAt = now + ttlMs;
}

export function release(table, jobId) {
  table.records.delete(jobId);
}

export function expireLeases(ctx, now) {
  for (const record of [...ctx.leases.records.values()]) {
    if (!isExpired(record, now)) continue;
    const job = ctx.jobs.get(record.jobId);
    release(ctx.leases, job.id);
    transition(ctx.counters, job, "ready");
    insert(ctx.ready, job);
    ctx.save(job);
    ctx.record("expired", job, record.workerId);
  }
}
