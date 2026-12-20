import { isOpen } from "../rules/availability.mjs";
import { isLive } from "../store/records.mjs";

function fail(reason) {
  return { ok: false, reason };
}

export function createBooking({ rooms, store, index, conflicts, bus }) {
  let sequence = 0;

  function nextId() {
    sequence += 1;
    return `bk-${String(sequence).padStart(4, "0")}`;
  }

  function check(roomId, start, end, ignore) {
    const room = rooms.get(roomId);
    if (!room) return "unknown-room";
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return "invalid";
    if (!isOpen(room, start, end)) return "closed";
    if (!conflicts.isFree(roomId, start, end, { ignore })) return "conflict";
    return null;
  }

  function book(request, extra = {}) {
    const reason = check(request.room, request.start, request.end);
    if (reason) return fail(reason);
    const id = request.id ?? nextId();
    if (store.get(id)) return fail("duplicate");
    const booking = store.save({
      id,
      room: request.room,
      start: request.start,
      end: request.end,
      by: request.by ?? "",
      status: "active",
      ...extra
    });
    index.put(booking);
    bus.emit("booking.created", { booking });
    return { ok: true, booking };
  }

  function cancel(id) {
    const booking = store.get(id);
    if (!booking || !isLive(booking)) return fail("not-found");
    const cancelled = store.save({ ...booking, status: "cancelled" });
    index.drop(booking);
    bus.emit("booking.cancelled", { booking: cancelled });
    return { ok: true, booking: cancelled };
  }

  function reschedule(id, target) {
    const booking = store.get(id);
    if (!booking || booking.status !== "active") return fail("not-found");
    const room = target.room ?? booking.room;
    const reason = check(room, target.start, target.end, id);
    if (reason) return fail(reason);
    const moved = store.save({ ...booking, room, start: target.start, end: target.end });
    index.drop(booking);
    index.put(moved);
    bus.emit("booking.rescheduled", { booking: moved, previous: booking });
    return { ok: true, booking: moved };
  }

  function shorten(id, end) {
    const booking = store.get(id);
    if (!booking || booking.status !== "active") return fail("not-found");
    if (!Number.isFinite(end) || end <= booking.start || end >= booking.end) return fail("invalid");
    const shortened = store.save({ ...booking, end });
    index.put(shortened);
    bus.emit("booking.shortened", { booking: shortened, previous: booking });
    return { ok: true, booking: shortened };
  }

  return { book, cancel, reschedule, shorten };
}
