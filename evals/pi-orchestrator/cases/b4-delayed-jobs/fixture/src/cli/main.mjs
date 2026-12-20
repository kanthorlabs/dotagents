import { fileURLToPath } from "node:url";
import { createDiskIo } from "../store/io.mjs";
import { compactReport } from "./compact.mjs";
import { deadReport } from "./dead.mjs";
import { enqueueReport } from "./enqueue.mjs";
import { requeueReport } from "./requeue.mjs";
import { statsReport } from "./stats.mjs";

const COMMANDS = {
  stats: (io, [dir]) => statsReport(dir, io),
  dead: (io, [dir]) => deadReport(dir, io),
  compact: (io, [dir]) => compactReport(dir, io),
  requeue: (io, [dir, ...ids]) => requeueReport(dir, io, ids.length > 0 ? ids : null),
  enqueue: (io, [dir, file, now]) => enqueueReport(dir, io, file, Number(now ?? 0))
};

export function usage() {
  return `usage: jobqueue <${Object.keys(COMMANDS).join("|")}> <dir> [arguments]\n`;
}

export function run(argv, io) {
  const [name, ...rest] = argv;
  const command = COMMANDS[name];
  if (!command || rest.length === 0) return { code: 2, text: usage() };
  return { code: 0, text: command(io, rest) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { code, text } = run(process.argv.slice(2), createDiskIo());
  process.stdout.write(text);
  process.exitCode = code;
}
