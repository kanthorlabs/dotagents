import { fileURLToPath } from "node:url";
import { createQueue } from "../queue/queue.mjs";
import { createClock } from "../sched/clock.mjs";
import { open } from "../store/index.mjs";
import { createDiskIo } from "../store/io.mjs";

export function enqueueReport(dir, io, file, now = 0) {
  const queue = createQueue({ clock: createClock(now), store: open(dir, io) });
  const report = [];
  for (const line of io.readFile(file).split("\n")) {
    if (line.trim() === "") continue;
    const job = JSON.parse(line);
    if (queue.get(job.id)) {
      report.push(`skipped ${job.id}\n`);
      continue;
    }
    queue.enqueue(job);
    report.push(`enqueued ${job.id}\n`);
  }
  return report.join("");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [dir, file, now] = process.argv.slice(2);
  process.stdout.write(enqueueReport(dir, createDiskIo(), file, Number(now ?? 0)));
}
