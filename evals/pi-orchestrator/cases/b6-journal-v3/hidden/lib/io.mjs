import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";

export const DIR = "q";
export const STORES = ["v1-basic", "v1-tombstones", "v2-leftover"];
const FIELDS = ["id", "payload", "priority", "seq", "state", "attempts", "enqueuedAt", "retryAt", "lastError", "diedAt"];

export const expected = JSON.parse(readFileSync(new URL("../data/stores.json", import.meta.url), "utf8"));

export function loadStore(name) {
  const source = new URL(`../../data/${name}/`, import.meta.url);
  const files = new Map();
  for (const file of readdirSync(source).sort()) files.set(`${DIR}/${file}`, readFileSync(new URL(file, source), "utf8"));
  return files;
}

export function memoryIo(files, failFrom = Infinity) {
  let calls = 0;
  const guard = (path) => {
    calls += 1;
    if (calls >= failFrom) throw new Error("the process stopped");
    return path;
  };
  const read = (path) => {
    if (!files.has(path)) throw Object.assign(new Error(`no such file: ${path}`), { code: "ENOENT" });
    return files.get(path);
  };
  return {
    calls: () => calls,
    readFile: (path) => read(guard(path)),
    writeFile(path, text) {
      files.set(guard(path), String(text));
    },
    appendFile(path, text) {
      files.set(guard(path), (files.get(path) ?? "") + String(text));
    },
    rename(from, to) {
      const text = read(guard(from));
      files.delete(from);
      files.set(to, text);
    },
    unlink(path) {
      read(guard(path));
      files.delete(path);
    },
    readdir(dir) {
      guard(dir);
      const prefix = `${dir}/`;
      return [...files.keys()]
        .filter((path) => path.startsWith(prefix) && !path.slice(prefix.length).includes("/"))
        .map((path) => path.slice(prefix.length))
        .sort();
    }
  };
}

export function sha256(text) {
  return createHash("sha256").update(text).digest("hex");
}

export function normalize(job) {
  const defaults = { priority: 0, attempts: 0 };
  return Object.fromEntries(FIELDS.map((field) => [field, job[field] ?? defaults[field] ?? null]));
}

export function byId(jobs) {
  return [...jobs].map(normalize).sort((left, right) => (left.id < right.id ? -1 : 1));
}

export function names(files) {
  return [...files.keys()].map((path) => path.slice(DIR.length + 1)).sort();
}

export function readV3(files) {
  const problems = [];
  const jobs = new Map();
  let listed = [];
  if (!files.has(`${DIR}/MANIFEST`)) return { problems: ["the directory has no MANIFEST"], jobs: [], listed, garbage: names(files) };
  let manifest = null;
  try {
    manifest = JSON.parse(files.get(`${DIR}/MANIFEST`));
  } catch {
    problems.push("MANIFEST is not JSON");
  }
  if (manifest && manifest.format !== 3) problems.push("MANIFEST does not have format 3");
  if (manifest && !Array.isArray(manifest.segments)) problems.push("MANIFEST has no segment list");
  for (const segment of manifest?.segments ?? []) {
    listed.push(segment.name);
    if (!/^seg-\d{6}\.jsonl$/.test(segment.name)) problems.push(`the segment name ${segment.name} does not have the documented form`);
    const text = files.get(`${DIR}/${segment.name}`);
    if (text === undefined) {
      problems.push(`the segment ${segment.name} does not exist`);
      continue;
    }
    if (sha256(text) !== segment.sha256) problems.push(`the segment ${segment.name} does not have the listed SHA-256`);
    for (const line of text.split("\n")) {
      if (line.trim() === "") continue;
      const entry = JSON.parse(line);
      if (entry.op === "put") jobs.set(entry.job.id, entry.job);
      else if (entry.op === "del") jobs.delete(entry.id);
      else problems.push(`the segment ${segment.name} has the line ${line}`);
    }
  }
  const garbage = names(files).filter((name) => name !== "MANIFEST" && !listed.includes(name));
  return { problems, jobs: byId(jobs.values()), listed, garbage };
}

export function job(id, seq, extra = {}) {
  return { id, payload: { kind: "mail" }, priority: 0, seq, state: "ready", attempts: 0, enqueuedAt: 1000 + seq, retryAt: null, lastError: null, diedAt: null, ...extra };
}
