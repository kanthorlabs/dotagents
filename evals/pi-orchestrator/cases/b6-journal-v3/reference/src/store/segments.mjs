import { createHash } from "node:crypto";

export const MANIFEST = "MANIFEST";
const SEGMENT = /^seg-(\d{6})\.jsonl$/;

export function digest(text) {
  return createHash("sha256").update(text).digest("hex");
}

function parse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function readManifest(dir, io, names) {
  if (!names.includes(MANIFEST)) return null;
  const manifest = parse(io.readFile(`${dir}/${MANIFEST}`));
  if (manifest?.format !== 3 || !Array.isArray(manifest.segments)) return null;
  const texts = [];
  for (const segment of manifest.segments) {
    if (!names.includes(segment?.name)) return null;
    const text = io.readFile(`${dir}/${segment.name}`);
    if (digest(text) !== segment.sha256) return null;
    texts.push(text);
  }
  return { segments: manifest.segments, texts };
}

function nextName(names) {
  const numbers = names.map((name) => Number(SEGMENT.exec(name)?.[1] ?? 0));
  return `seg-${String(Math.max(0, ...numbers) + 1).padStart(6, "0")}.jsonl`;
}

function commit(dir, io, segments) {
  const temporary = `${dir}/${MANIFEST}.tmp`;
  io.writeFile(temporary, `${JSON.stringify({ format: 3, segments })}\n`);
  io.rename(temporary, `${dir}/${MANIFEST}`);
  return segments;
}

export function addSegment(dir, io, segments, text) {
  const name = nextName(io.readdir(dir));
  io.writeFile(`${dir}/${name}`, text);
  return commit(dir, io, [...segments, { name, sha256: digest(text) }]);
}

export function replaceSegments(dir, io, text) {
  const segments = addSegment(dir, io, [], text);
  removeGarbage(dir, io, segments);
  return segments;
}

export function removeGarbage(dir, io, segments) {
  const kept = new Set([MANIFEST, ...segments.map((segment) => segment.name)]);
  for (const name of io.readdir(dir)) {
    if (!kept.has(name)) io.unlink(`${dir}/${name}`);
  }
}
