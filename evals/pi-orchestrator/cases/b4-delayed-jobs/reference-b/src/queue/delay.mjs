import { insert } from "./priority.mjs";
import { transition } from "./transition.mjs";

function before(left, right) {
  return left.runAt - right.runAt || left.seq - right.seq;
}

export function createDelayLine() {
  return [];
}

export function park(line, job) {
  let low = 0;
  let high = line.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (before(line[middle], job) < 0) low = middle + 1;
    else high = middle;
  }
  line.splice(low, 0, job);
}

export function unpark(line, job) {
  const index = line.indexOf(job);
  if (index !== -1) line.splice(index, 1);
}

export function releaseDelayed(ctx, now) {
  while (ctx.delays.length > 0 && ctx.delays[0].runAt <= now) {
    const job = ctx.delays.shift();
    transition(ctx.counters, job, "ready");
    insert(ctx.ready, job);
    ctx.save(job);
  }
}
