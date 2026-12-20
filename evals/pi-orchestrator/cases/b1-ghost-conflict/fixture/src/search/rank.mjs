function byText(a, b) {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export function rankRooms(rooms, { capacity = 1, features = [] } = {}) {
  return rooms
    .filter((room) => room.capacity >= capacity)
    .filter((room) => features.every((feature) => (room.features ?? []).includes(feature)))
    .sort((a, b) => a.capacity - b.capacity || byText(a.id, b.id));
}

export function rankSlots(slots, roomOrder) {
  const place = new Map(roomOrder.map((id, at) => [id, at]));
  return [...slots].sort((a, b) => a.start - b.start || place.get(a.room) - place.get(b.room));
}
