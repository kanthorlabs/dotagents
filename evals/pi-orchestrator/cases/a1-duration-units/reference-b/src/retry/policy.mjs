import { durationMs } from "../config/durations.mjs";

function isRetryable(error) {
  return error?.retryable === true;
}

export function createRetryPolicy(config) {
  const { attempts } = config.retry;
  const baseMs = durationMs(config.retry, "backoff");
  const capMs = durationMs(config.retry, "maxBackoff");

  function delayFor(attempt) {
    return Math.min(baseMs * 2 ** (attempt - 1), capMs);
  }

  function schedule() {
    return Array.from({ length: attempts - 1 }, (_, index) => delayFor(index + 1));
  }

  async function run(operation, { sleep }) {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await operation(attempt);
      } catch (error) {
        if (attempt >= attempts || !isRetryable(error)) throw error;
        await sleep(delayFor(attempt));
      }
    }
  }

  return { attempts, delayFor, schedule, run };
}
