import assert from "node:assert/strict";
import { test } from "node:test";
import { isOpen } from "../src/index.mjs";
import { HOUR, MINUTE, replayed, rooms } from "./support.mjs";

function rejectedHours(desk, room) {
  const shift = room.offsetMinutes * MINUTE;
  const turnover = room.turnoverMinutes * MINUTE;
  const from = Date.UTC(2026, 5, 1) - shift;
  const to = Date.UTC(2026, 6, 1) - shift;
  const shown = desk.calendar(room.id, from - HOUR, to + HOUR);
  const rejected = [];
  let probed = 0;
  for (let start = from; start < to; start += HOUR) {
    const end = start + HOUR;
    if (!isOpen(room, start, end)) continue;
    if (shown.some((booking) => start < booking.end + turnover && booking.start < end + turnover)) continue;
    probed += 1;
    const result = desk.book({ id: `probe-${room.id}-${start}`, room: room.id, start, end, by: "probe" });
    if (result.ok) desk.cancel(result.booking.id);
    else rejected.push(new Date(start + shift).toISOString().slice(0, 16));
  }
  return { probed, rejected };
}

for (const id of ["HALL-1", "ATRIUM", "LAB-2", "STUDIO-4"]) {
  test(`each free hour of June accepts a booking in ${id}`, () => {
    const desk = replayed();
    const { probed, rejected } = rejectedHours(desk, rooms.find((room) => room.id === id));
    assert.ok(probed > 100);
    assert.deepEqual(rejected, []);
  });
}
