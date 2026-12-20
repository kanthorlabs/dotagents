import { createBooking } from "./booking/book.mjs";
import { createConflicts } from "./booking/conflict.mjs";
import { createHolds } from "./booking/hold.mjs";
import { createIndex } from "./booking/index.mjs";
import { createWaitlist } from "./booking/waitlist.mjs";
import { createBus } from "./events/bus.mjs";
import { createSearch } from "./search/slots.mjs";
import { createRecords } from "./store/records.mjs";
import { replay } from "./store/replay.mjs";

export { toCsv } from "./export/csv.mjs";
export { toIcs } from "./export/ics.mjs";
export { isOpen, openIntervals } from "./rules/availability.mjs";
export { exceptionsIn } from "./rules/exceptions.mjs";
export { formatLog, parseLog, readLog } from "./store/log.mjs";
export { replay } from "./store/replay.mjs";
export { formatLocal, parseLocal } from "./time/zone.mjs";

export function createRoster({ rooms, clock, holdMinutes = 15 }) {
  const byId = new Map(rooms.map((room) => [room.id, room]));
  const bus = createBus();
  const store = createRecords();
  const index = createIndex();
  const conflicts = createConflicts({ rooms: byId, index });
  const booking = createBooking({ rooms: byId, store, index, conflicts, bus });
  const holds = createHolds({ clock, store, index, bus, booking, holdMinutes });
  const waitlist = createWaitlist({ clock, bus, booking });
  const search = createSearch({ rooms: byId, index });

  function applyClock() {
    const freed = holds.sweep();
    for (const roomId of new Set(freed)) waitlist.serve(roomId);
    return freed.length;
  }

  function onClock(operation) {
    return (...args) => {
      applyClock();
      return operation(...args);
    };
  }

  function freeing(change) {
    return (id, ...args) => {
      const before = store.get(id);
      const result = change(id, ...args);
      if (result.ok) waitlist.serve(before.room);
      return result;
    };
  }

  return {
    book: onClock((request) => booking.book(request)),
    hold: onClock((request) => holds.place(request)),
    confirm: onClock((id) => holds.confirm(id)),
    cancel: onClock((id) => booking.cancel(id)),
    reschedule: onClock(freeing((id, target) => booking.reschedule(id, target))),
    shorten: onClock(freeing((id, end) => booking.shorten(id, end))),
    waitlist: onClock((request) => waitlist.request(request)),
    withdraw: onClock((id) => waitlist.withdraw(id)),
    waiting: onClock((roomId) => waitlist.pending(roomId)),
    calendar: onClock((roomId, from, to) => store.live(roomId, from, to)),
    freeSlots: onClock((roomId, from, to) => search.freeIntervals(roomId, from, to)),
    slots: onClock((roomId, from, to, durationMinutes) => search.slots(roomId, from, to, durationMinutes)),
    findSlots: onClock((query) => search.findSlots(query)),
    tick: () => applyClock(),
    get: (id) => store.get(id),
    room: (id) => byId.get(id) ?? null,
    on: (topic, listener) => bus.on(topic, listener)
  };
}

export function openRoster({ rooms, events = [], holdMinutes }) {
  let now = 0;
  const clock = {
    now: () => now,
    set(instant) {
      now = instant;
    }
  };
  const roster = createRoster({ rooms, clock, holdMinutes });
  const results = replay(events, { roster, setTime: clock.set });
  return { roster, clock, results };
}

export function readRooms(io, path) {
  return JSON.parse(io.readFile(path));
}
