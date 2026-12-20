export const SNAPSHOT = "snapshot.json";

export const FIELDS = [
  "id",
  "payload",
  "priority",
  "seq",
  "state",
  "attempts",
  "enqueuedAt",
  "retryAt",
  "runAt",
  "lastError",
  "diedAt"
];

const DEFAULTS = { priority: 0, attempts: 0 };

export function pick(job) {
  return Object.fromEntries(FIELDS.map((field) => [field, job[field] ?? DEFAULTS[field] ?? null]));
}

export function encodeSnapshot(jobs) {
  const sorted = [...jobs.values()].sort((left, right) => left.seq - right.seq);
  return `${JSON.stringify({ format: 2, jobs: sorted })}\n`;
}

export function decodeSnapshot(text) {
  const snapshot = JSON.parse(text);
  if (snapshot.format !== 2 || !Array.isArray(snapshot.jobs)) throw new Error("the snapshot is not a v2 snapshot");
  return snapshot.jobs;
}
