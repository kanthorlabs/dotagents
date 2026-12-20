const MINUTE = 60000;
const DAY = 1440 * MINUTE;

function interval({ start, end }) {
  const value = { start: Date.parse(start), end: Date.parse(end) };
  if (!(value.end > value.start)) throw new RangeError("end must be after start");
  return value;
}

function clock(text) {
  const [hours, minutes] = text.split(":").map(Number);
  return (hours * 60 + minutes) * MINUTE;
}

function subtract(free, busy) {
  const result = [];
  for (const slot of free) {
    let cursor = slot.start;
    for (const block of busy) {
      if (block.end <= cursor || block.start >= slot.end) continue;
      if (block.start > cursor) result.push({ start: cursor, end: block.start });
      cursor = Math.max(cursor, block.end);
    }
    if (cursor < slot.end) result.push({ start: cursor, end: slot.end });
  }
  return result;
}

export function findFreeSlots({ calendars, window, minDuration, workingHours }) {
  const range = interval(window);
  const busy = calendars.flat().map(interval).sort((a, b) => a.start - b.start);
  let free = [range];
  if (workingHours) {
    const offset = workingHours.offsetMinutes * MINUTE;
    const open = clock(workingHours.start);
    const close = clock(workingHours.end);
    const days = [];
    for (let day = Math.floor((range.start + offset) / DAY) * DAY - offset; day < range.end; day += DAY) {
      days.push({ start: Math.max(range.start, day + open), end: Math.min(range.end, day + close) });
    }
    free = days.filter((slot) => slot.end > slot.start);
  }
  return subtract(free, busy)
    .filter((slot) => slot.end - slot.start >= minDuration * MINUTE)
    .map((slot) => ({ start: new Date(slot.start).toISOString(), end: new Date(slot.end).toISOString() }));
}
