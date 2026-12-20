import { compact } from "./compact.mjs";
import { encodeDel, encodePut, HEADER, JOURNAL, LEGACY_LOG, replay, replayLegacy } from "./journal.mjs";
import { decodeSnapshot, pick, SNAPSHOT } from "./snapshot.mjs";

export function isLegacy(names) {
  return [SNAPSHOT, JOURNAL, LEGACY_LOG].some((name) => names.includes(name));
}

export function readLegacy(dir, io, names) {
  const jobs = new Map();
  if (names.includes(SNAPSHOT)) {
    for (const job of decodeSnapshot(io.readFile(`${dir}/${SNAPSHOT}`))) jobs.set(job.id, job);
  } else if (names.includes(LEGACY_LOG)) {
    replayLegacy(jobs, io.readFile(`${dir}/${LEGACY_LOG}`));
  }
  if (names.includes(JOURNAL)) replay(jobs, io.readFile(`${dir}/${JOURNAL}`));
  for (const [id, job] of jobs) jobs.set(id, pick(job));
  return jobs;
}

export function legacyBackend(dir, io, names) {
  let format = names.includes(SNAPSHOT) || names.includes(JOURNAL) ? 2 : 1;

  function append(text) {
    const path = `${dir}/${JOURNAL}`;
    if (!io.readdir(dir).includes(JOURNAL)) io.writeFile(path, HEADER);
    io.appendFile(path, text);
    format = 2;
  }

  return {
    jobs: readLegacy(dir, io, names),
    format: () => format,
    put: (job) => append(encodePut(job)),
    del: (id) => append(encodeDel(id)),
    compact(jobs) {
      compact(dir, io, jobs);
      format = 2;
    }
  };
}
