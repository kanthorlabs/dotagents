export const JOURNAL = "journal.jsonl";
export const LEGACY_LOG = "jobs.log";
export const HEADER = `${JSON.stringify({ format: 2 })}\n`;

function lines(text) {
  return text.split("\n").filter((line) => line.trim() !== "");
}

export function encodePut(job) {
  return `${JSON.stringify({ op: "put", job })}\n`;
}

export function encodeDel(id) {
  return `${JSON.stringify({ op: "del", id })}\n`;
}

export function replay(jobs, text) {
  for (const line of lines(text)) {
    const entry = JSON.parse(line);
    if (entry.op === "put") jobs.set(entry.job.id, entry.job);
    else if (entry.op === "del") jobs.delete(entry.id);
    else if (entry.format !== 2) throw new Error(`unknown journal line: ${line}`);
  }
  return jobs;
}

export function replayLegacy(jobs, text) {
  for (const line of lines(text)) {
    if (line.startsWith("~")) {
      jobs.delete(line.slice(1));
      continue;
    }
    const job = JSON.parse(line);
    jobs.set(job.id, job);
  }
  return jobs;
}
