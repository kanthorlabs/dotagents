import { durationMs } from "../config/durations.mjs";

const STALE_AFTER_INTERVALS = 3;

export function createHealthChecker(config, { probe, clock, scheduler }) {
  const { path } = config.health;
  const intervalMs = durationMs(config.health, "interval");
  const timeoutMs = durationMs(config.health, "timeout");
  let lastOkAt = null;
  let failures = 0;

  function status() {
    if (lastOkAt === null) return failures > 0 ? "down" : "unknown";
    if (clock() - lastOkAt > STALE_AFTER_INTERVALS * intervalMs) return "stale";
    return failures > 0 ? "degraded" : "healthy";
  }

  async function check() {
    try {
      const ok = await probe({ path, timeoutMs });
      if (ok) {
        lastOkAt = clock();
        failures = 0;
      } else {
        failures += 1;
      }
    } catch {
      failures += 1;
    }
    return status();
  }

  function start() {
    return scheduler.every(intervalMs, check);
  }

  return { check, status, start };
}
