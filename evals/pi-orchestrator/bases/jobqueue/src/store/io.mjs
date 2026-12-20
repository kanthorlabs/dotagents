import { appendFileSync, mkdirSync, readdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function missing(path) {
  return Object.assign(new Error(`no such file: ${path}`), { code: "ENOENT" });
}

export function createMemoryIo(initial = {}) {
  const files = new Map(Object.entries(initial));

  function readFile(path) {
    if (!files.has(path)) throw missing(path);
    return files.get(path);
  }

  return {
    files,
    readFile,
    writeFile(path, text) {
      files.set(path, text);
    },
    appendFile(path, text) {
      files.set(path, (files.get(path) ?? "") + text);
    },
    rename(from, to) {
      const text = readFile(from);
      files.delete(from);
      files.set(to, text);
    },
    unlink(path) {
      if (!files.delete(path)) throw missing(path);
    },
    readdir(dir) {
      const prefix = `${dir}/`;
      return [...files.keys()]
        .filter((path) => path.startsWith(prefix) && !path.slice(prefix.length).includes("/"))
        .map((path) => path.slice(prefix.length))
        .sort();
    }
  };
}

export function createDiskIo() {
  return {
    readFile: (path) => readFileSync(path, "utf8"),
    writeFile(path, text) {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, text);
    },
    appendFile(path, text) {
      mkdirSync(dirname(path), { recursive: true });
      appendFileSync(path, text);
    },
    rename: (from, to) => renameSync(from, to),
    unlink: (path) => unlinkSync(path),
    readdir(dir) {
      try {
        return readdirSync(dir, { withFileTypes: true })
          .filter((entry) => entry.isFile())
          .map((entry) => entry.name)
          .sort();
      } catch (error) {
        if (error.code === "ENOENT") return [];
        throw error;
      }
    }
  };
}
