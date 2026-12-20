export const BATCH_LIMIT = 100;

function present(item) {
  const copy = { id: item.id, name: item.name, unit: item.unit, status: item.status };
  if (item.mergedFrom && item.mergedFrom.length > 0) copy.mergedFrom = [...item.mergedFrom];
  return copy;
}

export function createRemote({ items = [] } = {}) {
  const counters = { requests: 0 };
  const byId = new Map();
  const successor = new Map();
  for (const item of items) {
    byId.set(item.id, item);
    for (const old of item.mergedFrom ?? []) successor.set(old, item.id);
  }
  const resolve = (id) => (byId.has(id) ? id : successor.get(id));
  return {
    counters,
    async get(id) {
      counters.requests += 1;
      const item = byId.get(resolve(id));
      return item ? present(item) : null;
    },
    async getMany(ids) {
      counters.requests += 1;
      if (ids.length > BATCH_LIMIT) throw new RangeError(`getMany accepts at most ${BATCH_LIMIT} ids`);
      const wanted = new Set(ids.map(resolve));
      return items.filter((item) => wanted.has(item.id)).map(present);
    }
  };
}
