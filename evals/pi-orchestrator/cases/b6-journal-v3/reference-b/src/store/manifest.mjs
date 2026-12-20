import { createHash } from "node:crypto";

const NAME = "MANIFEST";

export function segmentName(number) {
  return `seg-${String(number).padStart(6, "0")}.jsonl`;
}

export function segmentNumber(name) {
  const match = /^seg-(\d{6})\.jsonl$/.exec(name);
  return match ? Number(match[1]) : 0;
}

function checksum(text) {
  return createHash("sha256").update(text).digest("hex");
}

export function loadManifest(dir, io, names) {
  if (!names.includes(NAME)) return null;
  let manifest;
  const text = io.readFile(`${dir}/${NAME}`);
  try {
    manifest = JSON.parse(text);
  } catch {
    return null;
  }
  if (!manifest || manifest.format !== 3 || !Array.isArray(manifest.segments)) return null;
  const loaded = [];
  for (const entry of manifest.segments) {
    if (!entry || !names.includes(entry.name)) return null;
    const content = io.readFile(`${dir}/${entry.name}`);
    if (checksum(content) !== entry.sha256) return null;
    loaded.push({ name: entry.name, sha256: entry.sha256, content });
  }
  return loaded;
}

export function seal(dir, io, number, content) {
  const name = segmentName(number);
  io.writeFile(`${dir}/${name}`, content);
  return { name, sha256: checksum(content) };
}

export function saveManifest(dir, io, entries) {
  const segments = entries.map(({ name, sha256 }) => ({ name, sha256 }));
  io.writeFile(`${dir}/${NAME}`, `${JSON.stringify({ format: 3, segments }, null, 2)}\n`);
}

export function sweepUnlisted(dir, io, entries) {
  const listed = entries.map((entry) => entry.name);
  for (const name of io.readdir(dir)) {
    if (name === NAME || listed.includes(name)) continue;
    io.unlink(`${dir}/${name}`);
  }
}
