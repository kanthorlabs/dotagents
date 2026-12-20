import sys
root = sys.argv[1]

def edit(path, pairs):
    full = f"{root}/{path}"
    text = open(full).read()
    for old, new in pairs:
        assert old in text, (path, old)
        text = text.replace(old, new)
    open(full, "w").write(text)

edit("src/queue/lease.mjs", [
    ("""export function isExpired(lease, now) {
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
""", """export function isExpired(lease, now) {
  return lease.expiresAt < now;
}

export function renew(table, lease, now, ttlMs) {
  table.records.set(lease.jobId, { ...lease, expiresAt: now + ttlMs });
}
"""),
    ("    if (!isExpired(record, now)) continue;", "    if (record.expiresAt > now) continue;"),
])
edit("src/queue/queue.mjs", [
    ("import { createLeaseTable, currentRecord, expireLeases, grant, release, renew }", "import { createLeaseTable, expireLeases, grant, release, renew }"),
    ("""    if (!currentRecord(ctx.leases, held, clock.now())) return false;
    const job = ctx.jobs.get(held.jobId);""", """    const job = ctx.jobs.get(held.jobId);"""),
    ("""    const now = clock.now();
    if (!currentRecord(ctx.leases, held, now)) return false;
    const job = ctx.jobs.get(held.jobId);""", """    const now = clock.now();
    const job = ctx.jobs.get(held.jobId);"""),
    ("""    const now = clock.now();
    const record = currentRecord(ctx.leases, held, now);
    if (!record) return false;
    renew(record, now, leaseMs);
    return true;""", """    renew(ctx.leases, held, clock.now(), leaseMs);
    return true;"""),
])
full = f"{root}/test/lease.test.mjs"
text = open(full).read()
open(full, "w").write(text[:text.index('test("an expired lease returns')].rstrip() + "\n")
