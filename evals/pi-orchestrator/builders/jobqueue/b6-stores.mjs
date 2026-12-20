import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const fixture = resolve(process.argv[2]);
const base = Date.UTC(2026, 8, 14, 6, 0, 0);

function v1(id, seq, state, attempts, kind, minutes) {
  return JSON.stringify({ id, payload: { kind, ref: `${kind}-${seq}` }, seq, state, attempts, enqueuedAt: base + minutes * 60_000 });
}

function v2(id, seq, state, attempts, kind, minutes, extra = {}) {
  return { id, payload: { kind, ref: `${kind}-${seq}` }, priority: 0, seq, state, attempts, enqueuedAt: base + minutes * 60_000, retryAt: null, lastError: null, diedAt: null, ...extra };
}

function write(store, name, text) {
  mkdirSync(join(fixture, "data", store), { recursive: true });
  writeFileSync(join(fixture, "data", store, name), text);
}

write("v1-basic", "jobs.log", [
  v1("mail-101", 1, "ready", 0, "mail", 0),
  v1("mail-102", 2, "ready", 0, "mail", 1),
  v1("sync-103", 3, "ready", 0, "sync", 1),
  v1("mail-101", 1, "leased", 1, "mail", 0),
  v1("mail-104", 4, "ready", 0, "mail", 3),
  v1("mail-101", 1, "done", 1, "mail", 0),
  v1("sync-103", 3, "leased", 1, "sync", 1),
  v1("bill-105", 5, "ready", 0, "bill", 6),
  v1("sync-103", 3, "ready", 1, "sync", 1),
  v1("bill-106", 6, "ready", 0, "bill", 7),
  v1("mail-102", 2, "leased", 1, "mail", 1),
  v1("sync-103", 3, "leased", 2, "sync", 1),
  v1("sync-103", 3, "dead", 2, "sync", 1),
  v1("mail-107", 7, "cancelled", 0, "mail", 9),
  ""
].join("\n"));

write("v1-tombstones", "jobs.log", [
  v1("mail-201", 1, "ready", 0, "mail", 0),
  v1("mail-202", 2, "ready", 0, "mail", 2),
  v1("bill-203", 3, "ready", 0, "bill", 2),
  v1("mail-201", 1, "done", 1, "mail", 0),
  "~mail-201",
  v1("sync-204", 4, "ready", 0, "sync", 5),
  v1("bill-203", 3, "leased", 1, "bill", 2),
  "~sync-204",
  v1("bill-203", 3, "done", 1, "bill", 2),
  v1("mail-205", 5, "ready", 0, "mail", 8),
  v1("sync-204", 6, "ready", 0, "sync", 9),
  "~mail-299",
  v1("mail-206", 7, "cancelled", 0, "mail", 11),
  v1("mail-202", 2, "leased", 1, "mail", 2),
  "~mail-206",
  v1("bill-207", 8, "ready", 0, "bill", 12),
  v1("mail-205", 5, "done", 1, "mail", 8),
  "~bill-203",
  v1("bill-208", 9, "ready", 0, "bill", 14),
  ""
].join("\n"));

const snapshot = [
  v2("mail-301", 1, "done", 1, "mail", 0),
  v2("sync-302", 2, "ready", 0, "sync", 1, { priority: 3 }),
  v2("bill-303", 3, "backoff", 1, "bill", 2, { retryAt: base + 4 * 60_000, lastError: "ledger locked" }),
  v2("mail-304", 4, "ready", 0, "mail", 3),
  v2("mail-305", 5, "leased", 1, "mail", 3, { priority: 1 }),
  v2("sync-306", 6, "ready", 0, "sync", 5)
];
const stopped = [
  snapshot[0],
  { ...snapshot[1], state: "leased", attempts: 1 },
  { ...snapshot[2], state: "ready", retryAt: null },
  snapshot[3],
  { ...snapshot[4], state: "done" },
  snapshot[5],
  v2("bill-307", 7, "ready", 0, "bill", 8, { priority: 2 })
];
const journal = [
  { format: 2 },
  { op: "put", job: stopped[1] },
  { op: "put", job: stopped[2] },
  { op: "put", job: stopped[4] },
  { op: "put", job: stopped[6] },
  { op: "put", job: { ...stopped[1], state: "done" } },
  { op: "del", id: "mail-301" },
  { op: "put", job: { ...stopped[2], state: "leased", attempts: 2 } },
  { op: "put", job: { ...stopped[2], state: "dead", attempts: 2, lastError: "ledger closed", diedAt: base + 12 * 60_000 } },
  { op: "del", id: "mail-304" },
  { op: "put", job: v2("mail-308", 8, "ready", 0, "mail", 13) },
  { op: "put", job: { ...stopped[6], state: "cancelled" } },
  { op: "put", job: v2("sync-309", 9, "backoff", 1, "sync", 14, { priority: 3, retryAt: base + 16 * 60_000, lastError: "upstream timeout" }) }
];
write("v2-leftover", "snapshot.json", `${JSON.stringify({ format: 2, jobs: snapshot })}\n`);
write("v2-leftover", "snapshot.json.tmp", `${JSON.stringify({ format: 2, jobs: stopped })}\n`);
write("v2-leftover", "journal.jsonl", journal.map((line) => `${JSON.stringify(line)}\n`).join(""));
