import { fileURLToPath } from "node:url";
import { open } from "../store/index.mjs";
import { createDiskIo } from "../store/io.mjs";

export function compactReport(dir, io) {
  const store = open(dir, io);
  store.compact();
  return `compacted ${store.list().length} jobs\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stdout.write(compactReport(process.argv[2], createDiskIo()));
}
