const MINUTE = 60_000;
const DAY = 86_400_000;
const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function timeOfDay(text) {
  const [hour, minute, rest = "0"] = text.split(":");
  return Number(hour) * 3_600_000 + Number(minute) * MINUTE + Math.round(Number(rest) * 1000);
}

function weeklyCovers(rule, offsetMinutes, instant) {
  const local = instant + offsetMinutes * MINUTE;
  const dayNumber = Math.floor(local / DAY);
  const weekday = (((dayNumber + 4) % 7) + 7) % 7;
  const moment = local - dayNumber * DAY;
  const start = timeOfDay(rule.start);
  const end = timeOfDay(rule.end);
  return rule.days.some((name) => {
    const day = WEEKDAYS.indexOf(name);
    if (start < end) return weekday === day && moment >= start && moment < end;
    if (end < start) return (weekday === day && moment >= start) || (weekday === (day + 1) % 7 && moment < end);
    return false;
  });
}

function verdict(rule, offsetMinutes, instant) {
  if (rule.kind === "weekly") return weeklyCovers(rule, offsetMinutes, instant) ? { rank: 0, open: true } : null;
  if (instant < rule.from || instant >= rule.to) return null;
  if (rule.kind === "closure") return { rank: 1, open: false };
  return { rank: 1 + rule.priority, open: rule.open };
}

export function isOpenAt(room, instant) {
  let best = null;
  for (const rule of room.rules) {
    const found = verdict(rule, room.offsetMinutes, instant);
    if (!found) continue;
    if (!best || found.rank > best.rank) best = found;
    else if (found.rank === best.rank && !found.open) best = found;
  }
  return best !== null && best.open;
}

export function oracle(room, from, to) {
  const intervals = [];
  let start = null;
  for (let instant = from; instant < to; instant += 1) {
    const state = isOpenAt(room, instant);
    if (state && start === null) start = instant;
    if (!state && start !== null) {
      intervals.push({ start, end: instant });
      start = null;
    }
  }
  if (start !== null) intervals.push({ start, end: to });
  return intervals;
}
