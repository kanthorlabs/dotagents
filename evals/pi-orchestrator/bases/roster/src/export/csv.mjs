import { formatLocal, formatOffset } from "../time/zone.mjs";

const COLUMNS = ["id", "room", "start", "end", "offset", "by", "status"];

function field(value) {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(bookings, rooms) {
  const offsets = new Map(rooms.map((room) => [room.id, room.offsetMinutes]));
  const rows = bookings.map((booking) => {
    const offset = offsets.get(booking.room) ?? 0;
    return [
      booking.id,
      booking.room,
      formatLocal(booking.start, offset),
      formatLocal(booking.end, offset),
      formatOffset(offset),
      booking.by,
      booking.status
    ];
  });
  return [COLUMNS, ...rows].map((row) => `${row.map(field).join(",")}\n`).join("");
}
