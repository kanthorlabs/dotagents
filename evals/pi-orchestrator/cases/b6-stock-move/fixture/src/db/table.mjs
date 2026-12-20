export function createTable(name, keyOf) {
  const rows = new Map();
  const counters = { reads: 0, writes: 0 };
  return {
    name,
    counters,
    get(key) {
      counters.reads += 1;
      const row = rows.get(key);
      return row === undefined ? null : structuredClone(row);
    },
    has(key) {
      counters.reads += 1;
      return rows.has(key);
    },
    put(row) {
      counters.writes += 1;
      rows.set(keyOf(row), structuredClone(row));
    },
    delete(key) {
      counters.writes += 1;
      return rows.delete(key);
    },
    scan(prefix = "") {
      counters.reads += 1;
      return [...rows.keys()]
        .filter((key) => key.startsWith(prefix))
        .sort()
        .map((key) => structuredClone(rows.get(key)));
    },
    count() {
      counters.reads += 1;
      return rows.size;
    }
  };
}
