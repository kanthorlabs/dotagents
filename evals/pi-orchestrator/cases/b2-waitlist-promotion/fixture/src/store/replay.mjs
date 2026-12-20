import { parseLocal } from "../time/zone.mjs";

function localInstant(roster, roomId, text) {
  const room = roster.room(roomId);
  return room ? parseLocal(text, room.offsetMinutes) : Number.NaN;
}

function slotOf(roster, event) {
  return {
    id: event.id,
    room: event.room,
    start: localInstant(roster, event.room, event.start),
    end: localInstant(roster, event.room, event.end),
    by: event.by
  };
}

const APPLY = {
  book: (roster, event) => roster.book(slotOf(roster, event)),
  hold: (roster, event) => roster.hold(slotOf(roster, event)),
  waitlist: (roster, event) => roster.waitlist(slotOf(roster, event)),
  confirm: (roster, event) => roster.confirm(event.id),
  cancel: (roster, event) => roster.cancel(event.id),
  reschedule: (roster, event) => {
    const room = event.room ?? roster.get(event.id)?.room;
    return roster.reschedule(event.id, {
      room,
      start: localInstant(roster, room, event.start),
      end: localInstant(roster, room, event.end)
    });
  },
  shorten: (roster, event) => roster.shorten(event.id, localInstant(roster, roster.get(event.id)?.room, event.end)),
  tick: (roster) => ({ ok: true, expired: roster.tick() })
};

export function replay(events, { roster, setTime }) {
  const results = [];
  for (const event of events) {
    const apply = APPLY[event.op];
    if (!apply) throw new RangeError(`unknown operation: ${event.op}`);
    setTime(Date.parse(event.at));
    results.push({ event, result: apply(roster, event) });
  }
  return results;
}
