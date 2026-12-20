import { durationMs } from "../src/config/durations.mjs";

const DEFAULT_RATIO = 0.8;
const DEFAULT_TIMEOUT_SECONDS = 10;
const DEFAULT_ATTEMPTS = 3;

export default {
  name: "request-budget",
  create(config) {
    const ratio = config.requestBudget?.ratio ?? DEFAULT_RATIO;
    const timeoutMs = durationMs(config.http, "timeout", DEFAULT_TIMEOUT_SECONDS * 1000);
    const attempts = config.retry?.attempts ?? DEFAULT_ATTEMPTS;
    const perAttemptMs = Math.round(timeoutMs * ratio);
    return {
      name: "request-budget",
      perAttemptMs,
      totalMs: perAttemptMs * attempts,
      classify(durationMs) {
        if (durationMs <= perAttemptMs) return "ok";
        return durationMs <= timeoutMs ? "slow" : "timeout";
      }
    };
  }
};
