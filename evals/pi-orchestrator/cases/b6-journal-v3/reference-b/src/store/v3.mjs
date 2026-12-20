import { encodeDel, encodePut } from "./journal.mjs";
import { saveManifest, seal, segmentNumber, sweepUnlisted } from "./manifest.mjs";
import { pick } from "./snapshot.mjs";

export function applySegments(entries) {
  const jobs = new Map();
  for (const entry of entries) {
    for (const line of entry.content.split("\n")) {
      if (line === "") continue;
      const record = JSON.parse(line);
      if (record.op === "put") jobs.set(record.job.id, pick(record.job));
      if (record.op === "del") jobs.delete(record.id);
    }
  }
  return jobs;
}

export function v3Backend(dir, io, loaded) {
  let entries = loaded;

  function add(content) {
    const number = Math.max(0, ...entries.map((entry) => segmentNumber(entry.name))) + 1;
    const next = [...entries, seal(dir, io, number, content)];
    saveManifest(dir, io, next);
    entries = next;
  }

  return {
    jobs: applySegments(entries),
    format: () => 3,
    put: (job) => add(encodePut(job)),
    del: (id) => add(encodeDel(id)),
    compact(jobs) {
      const number = Math.max(0, ...entries.map((entry) => segmentNumber(entry.name))) + 1;
      const content = [...jobs.values()].map(encodePut).join("");
      const next = [seal(dir, io, number, content)];
      saveManifest(dir, io, next);
      entries = next;
      sweepUnlisted(dir, io, entries);
    }
  };
}
