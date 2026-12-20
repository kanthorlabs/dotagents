import { MINUTE } from "../time/zone.mjs";

export function createConflicts({ rooms, index }) {
  function find(roomId, start, end, { ignore } = {}) {
    const turnover = (rooms.get(roomId)?.turnoverMinutes ?? 0) * MINUTE;
    return index
      .overlapping(roomId, start - turnover, end + turnover)
      .filter((entry) => entry.id !== ignore)
      .filter((entry) => start < entry.end + turnover && entry.start < end + turnover);
  }

  function isFree(roomId, start, end, options) {
    return find(roomId, start, end, options).length === 0;
  }

  return { find, isFree };
}
