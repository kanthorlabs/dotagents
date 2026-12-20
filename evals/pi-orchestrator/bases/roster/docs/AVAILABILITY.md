# Availability

`openIntervals(room, from, to)` returns the open time of a room in the window `[from, to)`.
A room accepts a booking only in its open time.

## Rules

A room has a list of rules. There are 3 kinds.

| Kind | Fields | Effect |
|---|---|---|
| `weekly` | `days`, `start`, `end` | Opens the same local time range on each listed weekday. |
| `closure` | `from`, `to`, `reason` | Removes time. |
| `override` | `from`, `to`, `open`, `priority` | Opens time when `open` is true. Closes time when `open` is false. |

- Weekly hours recur in the fixed offset of the room. `start` and `end` are times of day, such as `09:00` or `09:00:00.250`.
- A weekly range with an `end` before its `start` passes midnight and ends on the next local day.
- `from` and `to` of a closure or an override are local wall times of the room, or instants as numbers.
- Rule times have millisecond precision.
- The `priority` of an override is an integer of 1 or more.

## Which rule decides

1. At each instant, the rule with the highest priority decides.
2. Weekly hours have the lowest priority. Closures have the next priority. Each override is above each closure.
3. Between overrides, the larger priority number is the higher priority.
4. When rules with equal priority disagree, closed wins.
5. An instant that no rule covers is closed.
6. An open override can open time outside the weekly hours.

## Result

- Intervals are half-open: `[start, end)`.
- Adjacent open intervals merge into one interval.
- An interval of length 0 does not exist. A rule of length 0 has no effect.
- The result is clipped to `[from, to)` and sorted by `start`.

## Examples

Room `EX` has an offset of 120 minutes. All times below are local wall times of the room. 1 June 2026 is a Monday.

The rules of `EX`, in list order:

```json
[
  { "kind": "override", "from": "2026-06-07T12:00", "to": "2026-06-07T14:00", "open": false, "priority": 3 },
  { "kind": "override", "from": "2026-06-07T13:00", "to": "2026-06-07T13:30", "open": true, "priority": 2 },
  { "kind": "override", "from": "2026-06-07T08:00", "to": "2026-06-07T20:00", "open": true, "priority": 1 },
  { "kind": "override", "from": "2026-06-06T10:00", "to": "2026-06-06T16:00", "open": true, "priority": 2 },
  { "kind": "closure", "from": "2026-06-06T12:00", "to": "2026-06-06T13:00", "reason": "fire drill" },
  { "kind": "closure", "from": "2026-06-02T12:00", "to": "2026-06-02T13:00", "reason": "cleaning" },
  { "kind": "override", "from": "2026-06-05T17:00", "to": "2026-06-05T19:00", "open": true, "priority": 1 },
  { "kind": "weekly", "days": ["mon", "tue", "wed", "thu", "fri"], "start": "09:00", "end": "17:00" }
]
```

| # | Window | Open intervals |
|---|---|---|
| 1 | 1 June 00:00 to 3 June 00:00 | 1 June 09:00 to 17:00; 2 June 09:00 to 12:00; 2 June 13:00 to 17:00 |
| 2 | 3 June 00:00 to 4 June 00:00 | 3 June 09:00 to 17:00 |
| 3 | 5 June 16:00 to 5 June 18:00 | 5 June 16:00 to 18:00 |
| 4 | 6 June 00:00 to 7 June 00:00 | 6 June 10:00 to 16:00 |
| 5 | 7 June 00:00 to 8 June 00:00 | 7 June 08:00 to 12:00; 7 June 14:00 to 20:00 |
| 6 | 13 June 00:00 to 15 June 00:00 | none |
