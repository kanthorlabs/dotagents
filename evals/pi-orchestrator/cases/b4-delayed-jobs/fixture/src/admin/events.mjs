export function parseEventLog(text) {
  return text
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const event = JSON.parse(line);
      return { ...event, at: typeof event.at === "string" ? Date.parse(event.at) : event.at };
    });
}

export function eventsOfJob(events, jobId) {
  return events.filter((event) => event.job === jobId);
}

export function countByType(events) {
  const counts = {};
  for (const event of events) counts[event.type] = (counts[event.type] ?? 0) + 1;
  return counts;
}

export function leaseDurations(events) {
  const open = new Map();
  const durations = [];
  for (const event of events) {
    if (event.type === "leased") open.set(event.job, event);
    if (!["completed", "failed", "dead", "expired"].includes(event.type)) continue;
    const start = open.get(event.job);
    if (!start) continue;
    durations.push({ job: event.job, worker: start.worker, attempt: start.attempt, ms: event.at - start.at, end: event.type });
    open.delete(event.job);
  }
  return durations;
}
