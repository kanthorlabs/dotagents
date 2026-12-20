export function createQueue({ concurrency }) {
  if (concurrency !== Infinity && (!Number.isInteger(concurrency) || concurrency < 1)) {
    throw new RangeError("concurrency");
  }
  const waiting = [];
  let running = 0;
  let paused = false;
  let sequence = 0;
  let idleWaiters = [];

  function checkIdle() {
    if (running === 0 && waiting.length === 0) {
      const waiters = idleWaiters;
      idleWaiters = [];
      for (const resolve of waiters) resolve();
    }
  }

  function next() {
    while (!paused && running < concurrency && waiting.length > 0) {
      const item = waiting.shift();
      item.signal?.removeEventListener("abort", item.onAbort);
      running += 1;
      Promise.resolve()
        .then(() => item.task({ signal: item.signal }))
        .then(item.resolve, item.reject)
        .finally(() => { running -= 1; next(); checkIdle(); });
    }
  }

  return {
    add(task, { priority = 0, signal } = {}) {
      return new Promise((resolve, reject) => {
        if (signal?.aborted) { reject(signal.reason); return; }
        const item = { task, priority, signal, resolve, reject, order: sequence++ };
        item.onAbort = () => {
          const index = waiting.indexOf(item);
          if (index === -1) return;
          waiting.splice(index, 1);
          reject(signal.reason);
          checkIdle();
        };
        signal?.addEventListener("abort", item.onAbort, { once: true });
        const index = waiting.findIndex((other) => other.priority < priority);
        if (index === -1) waiting.push(item);
        else waiting.splice(index, 0, item);
        next();
      });
    },
    get size() { return waiting.length; },
    get pending() { return running; },
    pause() { paused = true; },
    resume() { paused = false; next(); },
    onIdle() {
      if (running === 0 && waiting.length === 0) return Promise.resolve();
      return new Promise((resolve) => idleWaiters.push(resolve));
    }
  };
}
