import { encodePut } from "./journal.mjs";
import { readLegacy } from "./legacy.mjs";
import { loadManifest, saveManifest, seal, sweepUnlisted } from "./manifest.mjs";

const JOBS_PER_SEGMENT = 4;

export function migrate(dir, io) {
  const names = io.readdir(dir);
  const current = loadManifest(dir, io, names);
  if (current) {
    sweepUnlisted(dir, io, current);
    return false;
  }
  const jobs = [...readLegacy(dir, io, names).values()].sort((left, right) => left.seq - right.seq);
  const entries = [];
  for (let start = 0; start < jobs.length; start += JOBS_PER_SEGMENT) {
    const content = jobs.slice(start, start + JOBS_PER_SEGMENT).map(encodePut).join("");
    entries.push(seal(dir, io, entries.length + 1, content));
  }
  saveManifest(dir, io, entries);
  sweepUnlisted(dir, io, entries);
  return true;
}
