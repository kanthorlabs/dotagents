export function createWaitlist({ clock, bus, booking }) {
  const requests = [];
  let sequence = 0;

  function ordered(roomId) {
    return requests
      .filter((request) => request.room === roomId)
      .sort((a, b) => a.requestedAt - b.requestedAt || a.sequence - b.sequence);
  }

  function promote(roomId) {
    for (const request of ordered(roomId)) {
      const result = booking.book({
        id: request.id,
        room: request.room,
        start: request.start,
        end: request.end,
        by: request.by
      });
      if (!result.ok) continue;
      requests.splice(requests.indexOf(request), 1);
      bus.emit("waitlist.promoted", { request, booking: result.booking });
    }
  }

  function request(input) {
    const attempt = booking.book(input);
    if (attempt.ok || attempt.reason !== "conflict") return attempt;
    sequence += 1;
    const entry = {
      id: input.id ?? `wl-${String(sequence).padStart(4, "0")}`,
      room: input.room,
      start: input.start,
      end: input.end,
      by: input.by ?? "",
      requestedAt: clock.now(),
      sequence
    };
    requests.push(entry);
    return { ok: true, waiting: true, request: entry };
  }

  function withdraw(id) {
    const at = requests.findIndex((entry) => entry.id === id);
    if (at === -1) return { ok: false, reason: "not-found" };
    const [entry] = requests.splice(at, 1);
    return { ok: true, request: entry };
  }

  function pending(roomId) {
    return ordered(roomId).map(({ sequence: order, ...entry }) => entry);
  }

  bus.on("booking.cancelled", ({ booking: cancelled }) => promote(cancelled.room));
  bus.on("booking.rescheduled", ({ previous }) => promote(previous.room));
  bus.on("booking.shortened", ({ booking: shortened }) => promote(shortened.room));
  bus.on("hold.expired", ({ booking: expired }) => promote(expired.room));

  return { request, withdraw, pending };
}
