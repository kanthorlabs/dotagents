# Exports

Both exports take a list of bookings, such as the result of `calendar`, and the list of rooms.

## iCalendar

`toIcs(bookings, rooms)` returns one `VCALENDAR` with one `VEVENT` for each booking.

- Lines end with CRLF.
- `DTSTART` and `DTEND` are UTC times in the form `20260614T100000Z`.
- `UID` is the booking id with the suffix `@roster`.
- `SUMMARY` is the room name, a colon, a space and the `by` of the booking.
- `STATUS` is `TENTATIVE` for a hold and `CONFIRMED` for an active booking.
- A comma, a semicolon and a backslash in a text get a backslash in front.

## CSV

`toCsv(bookings, rooms)` returns a header line and one line for each booking.

- The columns are `id`, `room`, `start`, `end`, `offset`, `by` and `status`.
- `start` and `end` are local wall times of the room. `offset` is the offset of the room, such as `+05:30`.
- A field with a comma, a quote or a line break is in quotes. A quote in such a field is doubled.
- Lines end with LF.
