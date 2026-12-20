# Waitlist

A person can wait for a time that is taken.

- `waitlist(request)` books the time at once when the time is free.
- When the time is taken, `waitlist` stores the request and returns `{ ok: true, waiting: true, request }`.
- `waiting(roomId)` returns the stored requests of a room, in the order of service.
- `withdraw(id)` removes a stored request.

## Promotion

When time becomes free in a room, the roster serves the waitlist of that room.

1. The roster serves the requests in the order of their request time. Requests with the same request time keep the order of arrival.
2. A request fits when `book` accepts it: the whole requested time is open and free, with the turnover of the room.
3. A request that does not fit is skipped. It stays on the waitlist.
4. A request that fits becomes an active booking with the id and the `by` of the request. It leaves the waitlist.
5. The roster then continues with the next request. One free time can serve several requests.

Each promotion sends the event `waitlist.promoted` with the request and the booking.
