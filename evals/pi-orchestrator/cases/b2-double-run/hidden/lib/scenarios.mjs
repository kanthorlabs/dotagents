export function retryTrace({ createQueue, createClock, createScheduler, stats }, policy) {
  const clock = createClock(0);
  const queue = createQueue(policy ? { clock, policy } : { clock });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "r", payload: { kind: "report" } });
  const steps = [];
  for (let round = 1; round <= 12; round += 1) {
    const held = queue.lease("w-1");
    if (!held) break;
    const failedAt = clock.now();
    const accepted = queue.nack(held, new Error(`failure ${round}`));
    const job = queue.get("r");
    const step = { accepted, attempts: job.attempts, state: job.state, lastError: job.lastError, wait: null, early: null };
    if (job.state === "backoff") {
      step.wait = job.retryAt - failedAt;
      clock.set(job.retryAt - 1);
      scheduler.tick();
      const early = queue.lease("w-1");
      step.early = early === null ? null : early.jobId;
      clock.set(job.retryAt);
      scheduler.tick();
    }
    steps.push(step);
  }
  return { steps, dead: queue.deadLetters().map(({ id, attempts, lastError }) => ({ id, attempts, lastError })), stats: stats(queue) };
}

export function validLeaseTrace({ createQueue, createClock, createScheduler, stats }) {
  const clock = createClock(0);
  const queue = createQueue({ clock, leaseMs: 30_000 });
  const scheduler = createScheduler({ clock, queue });
  const trace = [];
  const note = (label, value) => trace.push({ label, value, at: clock.now(), states: queue.list().map((job) => `${job.id}:${job.state}:${job.attempts}`), stats: stats(queue) });

  queue.enqueue({ id: "a" });
  queue.enqueue({ id: "b" });
  queue.enqueue({ id: "c" });
  const first = queue.lease("w-1");
  const second = queue.lease("w-2");
  const third = queue.lease("w-3");
  note("leases", [first.jobId, second.jobId, third.jobId]);

  clock.set(5_000);
  note("ack a", queue.ack(first));
  clock.set(8_000);
  note("nack b", queue.nack(second, "bad row"));

  clock.set(20_000);
  note("heartbeat c", queue.heartbeat(third));
  clock.set(30_000);
  scheduler.tick();
  note("tick at the first expiry of c", queue.get("c").state);
  clock.set(45_000);
  note("second heartbeat c", queue.heartbeat(third));
  clock.set(60_000);
  scheduler.tick();
  note("ack c after 2 heartbeats", queue.ack(third));

  clock.set(70_000);
  scheduler.tick();
  const retry = queue.lease("w-2");
  note("b again", retry === null ? null : retry.jobId);
  clock.set(99_999);
  scheduler.tick();
  note("b before its expiry", queue.get("b").state);
  note("ack b at the last valid instant", queue.ack(retry));

  queue.enqueue({ id: "d" });
  const lonely = queue.lease("w-1");
  clock.set(99_999 + 30_000);
  scheduler.tick();
  const taken = queue.lease("w-2");
  note("d after an expiry without a heartbeat", taken === null ? null : taken.jobId);
  note("ack d by the new holder", queue.ack(taken));
  note("lease of w-1 was for", lonely.jobId);
  return trace;
}
