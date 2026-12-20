# Invariants

1. A live booking is an active booking or a hold. Two live bookings of one room never conflict.
2. A cancelled booking and an expired hold block no time.
3. The calendar and the conflict check agree. Open time that the calendar shows as free accepts a booking.
4. The free-slot search and `book` agree. Each interval that `freeSlots` returns accepts a booking.
5. All intervals are half-open.
6. The code reads the time from the injected clock only. No code reads the wall clock.
7. The replay of an event log on a new roster gives the same state each time.
8. A booking id is unique.
