const DEFAULT_RATIO = 0.8;
const DEFAULT_TIMEOUT_MS = 10000;
const DEFAULT_ATTEMPTS = 3;

export default {
  name: "request-budget",
  create(config) {
    const ratio = config.requestBudget?.ratio ?? DEFAULT_RATIO;
    const http = config.http ?? {};
    const timeoutMs = http.timeoutMs ?? (http.timeout === undefined ? DEFAULT_TIMEOUT_MS : Math.round(http.timeout * 1000));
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
