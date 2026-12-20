export function createIndex() {
  const rooms = new Map();
  const located = new Map();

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

  function removeAt(roomId, start, id) {
    const { entries } = bucketOf(roomId);
    const at = position(entries, start, id);
    if (entries[at]?.start !== start || entries[at]?.id !== id) return false;
    entries.splice(at, 1);
    return true;
  }

  function put(booking) {
    const previous = located.get(booking.id);
    if (previous) removeAt(previous.room, previous.start, booking.id);
    const bucket = bucketOf(booking.room);
    const entry = { id: booking.id, start: booking.start, end: booking.end };
    bucket.entries.splice(position(bucket.entries, entry.start, entry.id), 0, entry);
    bucket.longest = Math.max(bucket.longest, entry.end - entry.start);
    located.set(booking.id, { room: booking.room, start: booking.start });
  }

  function drop(booking) {
    const previous = located.get(booking.id);
    if (!previous) return false;
    located.delete(booking.id);
    return removeAt(previous.room, previous.start, booking.id);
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
