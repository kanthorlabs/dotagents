# Booking

## Rooms

`data/rooms.json` holds the rooms. A room has these fields:

- `id`, `name`, `capacity` and `features`.
- `offsetMinutes`: the fixed offset of the room from UTC. A room has no daylight saving time.
- `turnoverMinutes`: the empty time that the room needs after each booking.
- `rules`: the availability rules. See `AVAILABILITY.md`.

## Times

The API uses instants: milliseconds since the epoch.
The event log and the CSV export use the local wall time of the room, in the form `2026-06-14T10:00`.
A booking covers the half-open interval `[start, end)`.

## Operations

`createRoster({ rooms, clock, holdMinutes })` returns the roster.
A request has `room`, `start`, `end`, `by` and an optional `id`.
Each operation that writes returns `{ ok: true, ... }` or `{ ok: false, reason }`.

| Operation | Effect |
|---|---|
| `book(request)` | Makes an active booking. |
| `hold(request)` | Makes an unconfirmed hold. |
| `confirm(id)` | Changes a hold to an active booking. |
| `cancel(id)` | Cancels an active booking or a hold. |
| `reschedule(id, { room, start, end })` | Moves an active booking to another time, to another room, or both. |
| `shorten(id, end)` | Moves the end of an active booking to an earlier instant. |
| `waitlist(request)` | See `WAITLIST.md`. |
| `tick()` | Applies the clock and returns the number of holds that expired. |
| `calendar(roomId, from, to)` | Returns the active bookings and the holds that overlap the window. |
| `freeSlots(roomId, from, to)` | Returns the intervals of the window that accept a booking. |
| `slots(roomId, from, to, durationMinutes)` | Returns the bookable slots of one room on a grid of 30 minutes. |
| `findSlots(query)` | Returns the first bookable slots of the rooms that match the query. |

The reasons are `unknown-room`, `invalid`, `closed`, `conflict`, `duplicate` and `not-found`.

## Changes to a booking

Four things change a booking after its creation: a cancel, a reschedule, a shorten, and the expiry of an unconfirmed hold.
Nothing else changes the room or the time of a booking.

## Conflicts

A booking is accepted only when the room is open for the whole interval.
Two bookings of one room conflict when their intervals overlap.
The conflict check adds the turnover of the room to the end of each booking.
In a room with a turnover of 15 minutes, a booking that ends at 10:00 conflicts with a booking that starts before 10:15.
In a room with a turnover of 0, a booking can start at the instant at which the previous booking ends.
A hold blocks time like an active booking.

## Holds

A hold expires `holdMinutes` after its creation, unless `confirm` runs first. The default is 15 minutes.
The roster reads the time from the injected clock only.
Each operation applies the clock before it does its work. `tick()` applies the clock and does nothing else.

## Event log

An event log is a JSONL file. Each line is one operation of the front desk.

- `at`: the instant of the operation, as an ISO text in UTC.
- `op`: `book`, `hold`, `confirm`, `cancel`, `reschedule`, `shorten`, `waitlist` or `tick`.
- `id`: the id of the booking or of the waitlist request.
- `room`, `start`, `end`, `by`: the fields of the request. `start` and `end` are local wall times of the room.

`openRoster({ rooms, events })` replays a log on a new roster. It returns `{ roster, clock, results }`.
`results` holds the result of each operation. The replay does not stop when an operation is rejected.
