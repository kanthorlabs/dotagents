import { isExpired } from "../queue/lease.mjs";

export function createHeartbeat({ queue, clock, leaseMs = 30_000 }) {
  const tracked = new Map();

  function pulse() {
    const now = clock.now();
    const lost = [];
    for (const held of [...tracked.values()]) {
      if (isExpired(held, now) || !queue.heartbeat(held)) {
        tracked.delete(held.jobId);
        lost.push(held.jobId);
        continue;
      }
      held.expiresAt = now + leaseMs;
    }
    return lost;
  }

  return {
    track(held) {
      tracked.set(held.jobId, { ...held });
    },
    forget(held) {
      tracked.delete(held.jobId);
    },
    pulse,
    tracked: () => [...tracked.keys()]
  };
}
