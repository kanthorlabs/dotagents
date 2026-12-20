const LIVE = new Set(["active", "held"]);

export function isLive(booking) {
  return LIVE.has(booking.status);
}

export function createRecords() {
  const records = new Map();

  function save(booking) {
    const record = Object.freeze({ ...booking });
    records.set(record.id, record);
    return record;
  }

  function get(id) {
    return records.get(id) ?? null;
  }

  function all() {
    return [...records.values()];
  }

  function live(roomId, from, to) {
    return all()
      .filter((record) => record.room === roomId && isLive(record) && record.start < to && from < record.end)
      .sort((a, b) => a.start - b.start || (a.id < b.id ? -1 : 1));
  }

  return { save, get, all, live };
}
