export function createIndex() {
  const rooms = new Map();

  function bucketOf(roomId) {
    if (!rooms.has(roomId)) rooms.set(roomId, { entries: [], longest: 0 });
    return rooms.get(roomId);
  }

  function position(entries, start, id) {
    let low = 0;
    let high = entries.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      const entry = entries[middle];
      if (entry.start < start || (entry.start === start && entry.id < id)) low = middle + 1;
      else high = middle;
    }
    return low;
  }

  function holds(entries, at, booking) {
    return entries[at]?.start === booking.start && entries[at]?.id === booking.id;
  }

  function put(booking) {
    const bucket = bucketOf(booking.room);
    const entry = { id: booking.id, start: booking.start, end: booking.end };
    const at = position(bucket.entries, entry.start, entry.id);
    bucket.entries.splice(at, holds(bucket.entries, at, entry) ? 1 : 0, entry);
    bucket.longest = Math.max(bucket.longest, entry.end - entry.start);
  }

  function drop(booking) {
    const { entries } = bucketOf(booking.room);
    const at = position(entries, booking.start, booking.id);
    if (!holds(entries, at, booking)) return false;
    entries.splice(at, 1);
    return true;
  }

  function overlapping(roomId, start, end) {
    const { entries, longest } = bucketOf(roomId);
    const found = [];
    for (let at = position(entries, start - longest, ""); at < entries.length && entries[at].start < end; at += 1) {
      if (entries[at].end > start) found.push(entries[at]);
    }
    return found;
  }

  function size(roomId) {
    return bucketOf(roomId).entries.length;
  }

  return { put, drop, overlapping, size };
}
