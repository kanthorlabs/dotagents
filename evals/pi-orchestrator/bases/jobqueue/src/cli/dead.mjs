import { fileURLToPath } from "node:url";
import { createQueue } from "../queue/queue.mjs";
import { createClock } from "../sched/clock.mjs";
import { open } from "../store/index.mjs";
import { createDiskIo } from "../store/io.mjs";

export function deadReport(dir, io) {
  const queue = createQueue({ clock: createClock(0), store: open(dir, io) });
  return queue
    .deadLetters()
    .map((letter) => `${letter.id}\t${letter.attempts}\t${letter.diedAt}\t${letter.lastError}\n`)
    .join("");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stdout.write(deadReport(process.argv[2], createDiskIo()));
}
