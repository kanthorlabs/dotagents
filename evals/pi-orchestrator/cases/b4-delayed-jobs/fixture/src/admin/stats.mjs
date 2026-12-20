export function stats(queue) {
  const counters = queue.counters();
  const total = Object.values(counters).reduce((sum, count) => sum + count, 0);
  return { ...counters, total };
}

export function formatStats(values) {
  return Object.entries(values)
    .map(([name, count]) => `${name.padEnd(10)}${String(count).padStart(6)}\n`)
    .join("");
}

export function backlog(queue) {
  const byPriority = new Map();
  for (const job of queue.list()) {
    if (job.state !== "ready") continue;
    byPriority.set(job.priority, (byPriority.get(job.priority) ?? 0) + 1);
  }
  return [...byPriority.entries()]
    .sort(([left], [right]) => right - left)
    .map(([priority, count]) => ({ priority, count }));
}

export function oldestReady(queue) {
  const waiting = queue.list().filter((job) => job.state === "ready");
  if (waiting.length === 0) return null;
  return waiting.reduce((oldest, job) => (job.enqueuedAt < oldest.enqueuedAt ? job : oldest)).id;
}
