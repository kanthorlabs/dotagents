import { MINUTE } from "../time/zone.mjs";

export function createHolds({ clock, store, index, bus, booking, holdMinutes }) {
  const pending = new Set();

  function place(request) {
    const result = booking.book(request, { status: "held", expiresAt: clock.now() + holdMinutes * MINUTE });
    if (result.ok) pending.add(result.booking.id);
    return result;
  }

  function confirm(id) {
    const held = store.get(id);
    if (!held || held.status !== "held") return { ok: false, reason: "not-found" };
    const { expiresAt, ...rest } = held;
    const confirmed = store.save({ ...rest, status: "active" });
    pending.delete(id);
    bus.emit("hold.confirmed", { booking: confirmed, expiresAt });
    return { ok: true, booking: confirmed };
  }

  function sweep() {
    const now = clock.now();
    const due = [];
    for (const id of pending) {
      const held = store.get(id);
      if (held.status !== "held") pending.delete(id);
      else if (held.expiresAt <= now) due.push(held);
    }
    due.sort((a, b) => a.expiresAt - b.expiresAt || (a.id < b.id ? -1 : 1));
    for (const held of due) {
      pending.delete(held.id);
      const expired = store.save({ ...held, status: "expired" });
      index.drop(held);
      bus.emit("hold.expired", { booking: expired });
    }
    return due.length;
  }

  return { place, confirm, sweep };
}
