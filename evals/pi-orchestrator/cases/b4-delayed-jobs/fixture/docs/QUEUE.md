# Queue

The queue holds jobs and gives them to workers. A worker holds a job under a lease.
`createQueue({ clock, store, leaseMs, policy, log })` builds a queue. Only `clock` is required.

## Job fields

| Field | Meaning |
|---|---|
| `id` | The identifier that the caller gives. A second job with the same `id` is rejected. |
| `payload` | Data for the handler. The queue does not read it. |
| `priority` | A number. A higher number runs first. The default is 0. |
| `seq` | The sequence number of the job. |
| `state` | One of the job states below. |
| `attempts` | The number of leases that the job got. |
| `enqueuedAt` | The clock time of the `enqueue` call. |
| `retryAt` | The clock time at which a failed job is ready again, or `null`. |
| `lastError` | The text of the last failure, or `null`. |
| `diedAt` | The clock time at which the job went to the dead-letter list, or `null`. |

## Job states

| State | Meaning |
|---|---|
| `ready` | The job is in the ready list. A worker can lease it. |
| `leased` | A worker holds the job. |
| `backoff` | The job failed and waits for its `retryAt` time. |
| `delayed` | The job waits for its start time. No worker can lease it. |
| `done` | A worker completed the job. |
| `dead` | The job failed its last attempt. It is in the dead-letter list. |
| `cancelled` | A caller removed the job before it ran to completion. |

The states `done`, `dead` and `cancelled` are finished states.

## Operations

| Operation | Result |
|---|---|
| `enqueue(job)` | Adds the job and returns its `id`. |
| `lease(workerId)` | Returns a lease for the first job of the ready list, or `null` if the list is empty. |
| `ack(lease)` | Completes the job. |
| `nack(lease, error)` | Reports a failed attempt. The retry rules below apply. |
| `heartbeat(lease)` | Moves the expiry of the lease to the clock time plus `leaseMs`. |
| `cancel(id)` | Removes a job that waits. A job waits if no worker holds it and it is not finished. Returns `false` for each other job. |
| `requeue(id)` | Returns a dead job to the ready list with 0 attempts. |
| `forget(id)` | Deletes a finished job from the queue and from the store. |
| `get(id)` | Returns a copy of the job, or `null`. |
| `list()` | Returns a copy of each job in the queue. |
| `deadLetters()` | Returns `{ id, attempts, lastError, diedAt }` for each dead job. |
| `counters()` | Returns the count of jobs for each state. |
| `sweep()` | Applies the clock time to the queue. See `OPERATIONS.md`. |

## Leases

A lease is the object `{ jobId, workerId, token, expiresAt }`.
A lease lasts `leaseMs` milliseconds. The default is 30,000.
A lease ends at `expiresAt`. The first sweep at or after `expiresAt` returns the job to the ready list.
The attempt of a lease that ends this way still counts.

## Retry

The retry policy is `{ maxAttempts, baseMs, factor, capMs }`. The default is `{ 5, 1000, 2, 60000 }`.
After failed attempt number `n`, the job waits `baseMs × factor^(n − 1)` milliseconds, at most `capMs`.
The first sweep at or after `retryAt` returns the job to the ready list.
A job that fails attempt number `maxAttempts` goes to the dead-letter list.

## Example

```js
import { createQueue } from "../src/queue/queue.mjs";
import { createClock } from "../src/sched/clock.mjs";
import { createScheduler } from "../src/sched/scheduler.mjs";

const clock = createClock(0);
const queue = createQueue({ clock });
const scheduler = createScheduler({ clock, queue });

queue.enqueue({ id: "mail-1", payload: { kind: "mail" }, priority: 2 });
const lease = queue.lease("w-1");
queue.nack(lease, new Error("the server is busy"));
clock.advance(1000);
scheduler.tick();
queue.ack(queue.lease("w-1"));
```
