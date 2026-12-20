function stamp(instant) {
  return new Date(instant).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeText(text) {
  return String(text).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
}

export function toIcs(bookings, rooms) {
  const names = new Map(rooms.map((room) => [room.id, room.name]));
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//roster//booking//EN"];
  for (const booking of bookings) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${booking.id}@roster`,
      `DTSTART:${stamp(booking.start)}`,
      `DTEND:${stamp(booking.end)}`,
      `SUMMARY:${escapeText(`${names.get(booking.room) ?? booking.room}: ${booking.by}`)}`,
      `LOCATION:${escapeText(booking.room)}`,
      `STATUS:${booking.status === "held" ? "TENTATIVE" : "CONFIRMED"}`,
      "END:VEVENT"
    );
  }
  lines.push("END:VCALENDAR");
  return `${lines.join("\r\n")}\r\n`;
}
