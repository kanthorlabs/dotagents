export function createRunner({ queue, workerId, handlers, heartbeat = null }) {
  async function runOnce() {
    const held = queue.lease(workerId);
    if (!held) return { status: "idle" };
    const job = queue.get(held.jobId);
    const handler = handlers[job.payload?.kind] ?? handlers.default;
    heartbeat?.track(held);
    try {
      if (!handler) throw new Error(`no handler for job ${job.id}`);
      await handler(job);
    } catch (error) {
      heartbeat?.forget(held);
      return { status: queue.nack(held, error) ? "failed" : "lost", jobId: job.id };
    }
    heartbeat?.forget(held);
    return { status: queue.ack(held) ? "done" : "lost", jobId: job.id };
  }

  async function drain(limit = Infinity) {
    const results = [];
    while (results.length < limit) {
      const result = await runOnce();
      if (result.status === "idle") break;
      results.push(result);
    }
    return results;
  }

  return { runOnce, drain };
}

export function createPool({ queue, workerIds, handlers, heartbeat = null }) {
  const runners = workerIds.map((workerId) => createRunner({ queue, workerId, handlers, heartbeat }));

  async function round() {
    const results = [];
    for (const runner of runners) {
      const result = await runner.runOnce();
      if (result.status !== "idle") results.push(result);
    }
    return results;
  }

  async function drain() {
    const results = [];
    for (let batch = await round(); batch.length > 0; batch = await round()) results.push(...batch);
    return results;
  }

  return { round, drain, size: () => runners.length };
}
