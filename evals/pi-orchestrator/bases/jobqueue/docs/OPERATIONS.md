# Operations

## Clock

The service gives one clock object to the queue, the scheduler and the workers. `clock.now()` returns milliseconds.
No module reads the time of the machine.

## Scheduler

`createScheduler({ clock, queue, store, everyMs, compactEvery })` builds the scheduler.
`scheduler.tick()` is the only driver of time. Each tick applies all changes that are due at `clock.now()`.
The service calls `scheduler.runDue()` in its loop. `runDue` calls `tick` if `everyMs` passed since the last tick.
If `compactEvery` is above 0, each tick with that multiple compacts the store.

## Workers

`createRunner({ queue, workerId, handlers, heartbeat })` builds a worker. `handlers` maps `payload.kind` to a function.
`runOnce()` leases one job and runs its handler. It returns the status `done`, `failed`, `lost` or `idle`.
`createPool({ queue, workerIds, handlers, heartbeat })` builds one runner for each worker id. `round()` runs each runner one time.
`lost` means that the queue did not accept the result of the worker.
A worker that needs more time than `leaseMs` calls `pulse()` of `createHeartbeat` before each lease ends.

## Event log

The queue sends each event to the `log` function. The service writes each event as one JSON line:

```
{"at":"2026-11-03T02:14:07.120Z","type":"leased","job":"inv-4417","worker":"w-2","attempt":1}
```

`parseEventLog(text)` in `src/admin/events.mjs` reads such a file. `at` is then the time in milliseconds.
`leaseDurations(events)` gives the time from each `leased` event to the event that ends that lease.

The event types are `enqueued`, `leased`, `completed`, `failed`, `dead`, `expired`, `cancelled` and `requeued`.
`attempt` is the attempt count of the job at the time of the event. `worker` is `null` for an event without a worker.

## Statistics

`stats(queue)` in `src/admin/stats.mjs` returns the count of each job state and the `total`.
`backlog(queue)` returns the count of ready jobs for each priority, highest priority first.
`oldestReady(queue)` returns the id of the ready job with the lowest `enqueuedAt`, or `null`.

## Commands

| Command | Output |
|---|---|
| `node src/cli/stats.mjs <dir>` | One line for each job state and a `total` line: the name in 10 columns, the count in 6. |
| `node src/cli/requeue.mjs <dir> [id...]` | Requeues the dead jobs, or the given jobs. One line for each job. |
| `node src/cli/compact.mjs <dir>` | Compacts the store and prints the job count. |
| `node src/cli/enqueue.mjs <dir> <file> [now]` | Adds the jobs of a file with one JSON job for each line. `now` sets the clock. A job whose `id` exists is skipped. |
| `node src/cli/dead.mjs <dir>` | One line for each dead job: the id, the attempts, the time of death and the last error, with tabs between them. |

`node src/cli/main.mjs <command> <dir> [arguments]` runs the same commands by name. An unknown name prints the usage line and exits with code 2.

A command opens the store as a restart does. It does not start a lease.

## Service loop

The service owns the loop. One pass of the loop has this order:

1. Read the time and set the clock.
2. Call `scheduler.runDue()`.
3. Call `pulse()` of the heartbeat.
4. Call `round()` of the worker pool.

```js
import { createQueue } from "../src/queue/queue.mjs";
import { createScheduler } from "../src/sched/scheduler.mjs";
import { open } from "../src/store/index.mjs";
import { createDiskIo } from "../src/store/io.mjs";
import { createHeartbeat } from "../src/worker/heartbeat.mjs";
import { createPool } from "../src/worker/runner.mjs";

const store = open(dir, createDiskIo());
const queue = createQueue({ clock, store, log });
const scheduler = createScheduler({ clock, queue, store, compactEvery: 600 });
const heartbeat = createHeartbeat({ queue, clock });
const pool = createPool({ queue, workerIds: ["w-1", "w-2", "w-3"], handlers, heartbeat });
```

A restart builds these objects again from the store directory.
