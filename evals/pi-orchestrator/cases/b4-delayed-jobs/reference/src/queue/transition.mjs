export const STATES = ["ready", "leased", "backoff", "delayed", "done", "dead", "cancelled"];
export const FINISHED = ["done", "dead", "cancelled"];

export function createCounters() {
  return Object.fromEntries(STATES.map((state) => [state, 0]));
}

export function transition(counters, job, to) {
  if (!STATES.includes(to)) throw new RangeError(`unknown job state: ${to}`);
  if (job.state) counters[job.state] -= 1;
  counters[to] += 1;
  job.state = to;
  return job;
}

export function discard(counters, job) {
  counters[job.state] -= 1;
  job.state = null;
  return job;
}
