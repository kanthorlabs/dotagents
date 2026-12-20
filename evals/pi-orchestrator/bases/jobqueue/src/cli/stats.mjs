import { fileURLToPath } from "node:url";
import { formatStats, stats } from "../admin/stats.mjs";
import { createQueue } from "../queue/queue.mjs";
import { createClock } from "../sched/clock.mjs";
import { open } from "../store/index.mjs";
import { createDiskIo } from "../store/io.mjs";

export function statsReport(dir, io) {
  const queue = createQueue({ clock: createClock(0), store: open(dir, io) });
  return formatStats(stats(queue));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stdout.write(statsReport(process.argv[2], createDiskIo()));
}
