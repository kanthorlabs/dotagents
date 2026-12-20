export function createScheduler({ clock, queue, store = null, everyMs = 1000, compactEvery = 0 }) {
  let ticks = 0;
  let lastRun = null;

  function tick() {
    queue.sweep();
    ticks += 1;
    if (store && compactEvery > 0 && ticks % compactEvery === 0) store.compact();
    return ticks;
  }

  function runDue() {
    const now = clock.now();
    if (lastRun !== null && now - lastRun < everyMs) return false;
    lastRun = now;
    tick();
    return true;
  }

  return { tick, runDue, ticks: () => ticks };
}
