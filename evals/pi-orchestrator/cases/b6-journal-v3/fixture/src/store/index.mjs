import { compact } from "./compact.mjs";
import { encodeDel, encodePut, HEADER, JOURNAL, LEGACY_LOG, replay, replayLegacy } from "./journal.mjs";
import { decodeSnapshot, pick, SNAPSHOT } from "./snapshot.mjs";

function load(dir, io, names) {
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

export function open(dir, io) {
  const names = io.readdir(dir);
  const jobs = load(dir, io, names);
  const legacyOnly = names.includes(LEGACY_LOG) && !names.includes(SNAPSHOT) && !names.includes(JOURNAL);
  let format = legacyOnly ? 1 : 2;

  function append(text) {
    const path = `${dir}/${JOURNAL}`;
    if (!io.readdir(dir).includes(JOURNAL)) io.writeFile(path, HEADER);
    io.appendFile(path, text);
    format = 2;
  }

  return {
    format: () => format,
    list: () => [...jobs.values()].map((job) => ({ ...job })),
    get(id) {
      const job = jobs.get(id);
      return job ? { ...job } : null;
    },
    put(job) {
      const saved = pick(job);
      jobs.set(saved.id, saved);
      append(encodePut(saved));
    },
    remove(id) {
      if (!jobs.delete(id)) return false;
      append(encodeDel(id));
      return true;
    },
    compact() {
      compact(dir, io, jobs);
      format = 2;
    }
  };
}
