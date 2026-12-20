import { openIntervals } from "../rules/availability.mjs";
import { interval, subtract } from "../time/interval.mjs";
import { MINUTE } from "../time/zone.mjs";
import { rankRooms, rankSlots } from "./rank.mjs";

export function createSearch({ rooms, index }) {
  function freeIntervals(roomId, from, to) {
    const room = rooms.get(roomId);
    if (!room) return [];
    const turnover = room.turnoverMinutes * MINUTE;
    const busy = index
      .overlapping(roomId, from - turnover, to + turnover)
      .map((entry) => interval(entry.start - turnover, entry.end + turnover));
    return subtract(openIntervals(room, from, to), busy);
  }

  function slots(roomId, from, to, durationMinutes, stepMinutes = 30) {
    const room = rooms.get(roomId);
    if (!room) return [];
    const length = durationMinutes * MINUTE;
    const step = stepMinutes * MINUTE;
    const shift = room.offsetMinutes * MINUTE;
    const found = [];
    for (const free of freeIntervals(roomId, from, to)) {
      let start = Math.ceil((free.start + shift) / step) * step - shift;
      for (; start + length <= free.end; start += step) found.push(interval(start, start + length));
    }
    return found;
  }

  function findSlots({ from, to, durationMinutes, capacity, features, limit = 5 }) {
    const ranked = rankRooms([...rooms.values()], { capacity, features });
    const found = ranked.flatMap((room) =>
      slots(room.id, from, to, durationMinutes).map((slot) => ({ room: room.id, ...slot })));
    return rankSlots(found, ranked.map((room) => room.id)).slice(0, limit);
  }

  return { freeIntervals, slots, findSlots };
}
