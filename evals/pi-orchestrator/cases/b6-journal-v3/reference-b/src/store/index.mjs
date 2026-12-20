import { isLegacy, legacyBackend } from "./legacy.mjs";
import { loadManifest } from "./manifest.mjs";
import { pick } from "./snapshot.mjs";
import { v3Backend } from "./v3.mjs";

export { migrate } from "./migrate.mjs";

function backendOf(dir, io) {
  const names = io.readdir(dir);
  const manifest = loadManifest(dir, io, names);
  if (manifest) return v3Backend(dir, io, manifest);
  if (isLegacy(names)) return legacyBackend(dir, io, names);
  return v3Backend(dir, io, []);
}

export function open(dir, io) {
  const backend = backendOf(dir, io);
  const jobs = backend.jobs;

  return {
    format: () => backend.format(),
    list: () => [...jobs.values()].map((job) => ({ ...job })),
    get(id) {
      const job = jobs.get(id);
      return job ? { ...job } : null;
    },
    put(job) {
      const saved = pick(job);
      jobs.set(saved.id, saved);
      backend.put(saved);
    },
    remove(id) {
      if (!jobs.delete(id)) return false;
      backend.del(id);
      return true;
    },
    compact() {
      backend.compact(jobs);
    }
  };
}
