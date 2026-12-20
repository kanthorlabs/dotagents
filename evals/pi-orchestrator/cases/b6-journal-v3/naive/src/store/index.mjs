import { compact } from "./compact.mjs";
import { encodeDel, encodePut, HEADER, JOURNAL, LEGACY_LOG, replay } from "./journal.mjs";
import { addSegment, readManifest, replaceSegments } from "./segments.mjs";
import { decodeSnapshot, pick, SNAPSHOT } from "./snapshot.mjs";

function loadLegacy(dir, io, names) {
  const jobs = new Map();
  if (names.includes(SNAPSHOT)) {
    for (const job of decodeSnapshot(io.readFile(`${dir}/${SNAPSHOT}`))) jobs.set(job.id, job);
  } else if (names.includes(LEGACY_LOG)) {
    for (const line of io.readFile(`${dir}/${LEGACY_LOG}`).split("\n")) {
      if (!line.startsWith("{")) continue;
      const job = JSON.parse(line);
      jobs.set(job.id, job);
    }
  }
  if (names.includes(JOURNAL)) replay(jobs, io.readFile(`${dir}/${JOURNAL}`));
  return jobs;
}

function load(dir, io) {
  const names = io.readdir(dir);
  const manifest = readManifest(dir, io, names);
  const jobs = manifest ? manifest.texts.reduce(replay, new Map()) : loadLegacy(dir, io, names);
  for (const [id, job] of jobs) jobs.set(id, pick(job));
  const hasV2 = names.includes(SNAPSHOT) || names.includes(JOURNAL);
  const format = manifest ? 3 : hasV2 ? 2 : names.includes(LEGACY_LOG) ? 1 : 3;
  return { jobs, format, segments: manifest?.segments ?? [] };
}

function encodeAll(jobs) {
  return [...jobs.values()]
    .sort((left, right) => left.seq - right.seq)
    .map(encodePut)
    .join("");
}

export function open(dir, io) {
  const loaded = load(dir, io);
  const jobs = loaded.jobs;
  let format = loaded.format;
  let segments = loaded.segments;

  function append(text) {
    if (format === 3) {
      segments = addSegment(dir, io, segments, text);
      return;
    }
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
      if (format === 3) {
        segments = replaceSegments(dir, io, encodeAll(jobs));
        return;
      }
      compact(dir, io, jobs);
      format = 2;
    }
  };
}

export function migrate(dir, io) {
  const loaded = load(dir, io);
  if (loaded.format === 3) return { format: 3, jobs: loaded.jobs.size };
  for (const name of io.readdir(dir)) io.unlink(`${dir}/${name}`);
  addSegment(dir, io, [], encodeAll(loaded.jobs));
  return { format: 3, jobs: loaded.jobs.size };
}
