import { fileURLToPath } from "node:url";
import { requeueDead } from "../admin/requeue.mjs";
import { createQueue } from "../queue/queue.mjs";
import { createClock } from "../sched/clock.mjs";
import { open } from "../store/index.mjs";
import { createDiskIo } from "../store/io.mjs";

export function requeueReport(dir, io, ids = null) {
  const queue = createQueue({ clock: createClock(0), store: open(dir, io) });
  const { requeued, skipped } = requeueDead(queue, ids);
  return [...requeued.map((id) => `requeued ${id}\n`), ...skipped.map((id) => `skipped ${id}\n`)].join("");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [dir, ...ids] = process.argv.slice(2);
  process.stdout.write(requeueReport(dir, createDiskIo(), ids.length > 0 ? ids : null));
}
