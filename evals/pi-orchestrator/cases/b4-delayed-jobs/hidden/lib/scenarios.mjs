export function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function immediateTrace({ createQueue, createClock, createScheduler, stats }, seed, keys) {
  const next = random(seed);
  const pickInt = (limit) => Math.floor(next() * limit);
  const clock = createClock(0);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  const held = [];
  const ids = [];
  const leased = [];
  const snapshots = [];
  const counts = () => {
    const values = stats(queue);
    return Object.fromEntries(keys.map((key) => [key, values[key]]));
  };
  for (let step = 0; step < 260; step += 1) {
    const roll = next();
    if (roll < 0.4) {
      const id = `job-${ids.length + 1}`;
      ids.push(id);
      queue.enqueue({ id, payload: { kind: "mail" }, priority: pickInt(4) });
    } else if (roll < 0.65) {
      const granted = queue.lease(`w-${1 + pickInt(3)}`);
      leased.push(granted ? granted.jobId : null);
      if (granted) held.push(granted);
    } else if (roll < 0.8 && held.length > 0) {
      queue.ack(held.splice(pickInt(held.length), 1)[0]);
    } else if (roll < 0.88 && held.length > 0) {
      queue.nack(held.splice(pickInt(held.length), 1)[0], "failure");
    } else if (roll < 0.93 && ids.length > 0) {
      queue.cancel(ids[pickInt(ids.length)]);
    } else {
      clock.advance(200 + pickInt(900));
      scheduler.tick();
    }
    if (step % 20 === 19) snapshots.push(counts());
  }
  clock.advance(120_000);
  scheduler.tick();
  for (let granted = queue.lease("w-9"); granted; granted = queue.lease("w-9")) {
    leased.push(granted.jobId);
    queue.ack(granted);
  }
  snapshots.push(counts());
  return { leased, snapshots };
}
