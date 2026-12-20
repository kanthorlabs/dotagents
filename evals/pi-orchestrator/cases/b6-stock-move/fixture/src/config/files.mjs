import { readFileSync } from "node:fs";

export function createFiles() {
  return {
    readText(path) {
      return readFileSync(path, "utf8");
    }
  };
}

export function createMemoryFiles(entries = {}) {
  const texts = new Map(Object.entries(entries));
  return {
    readText(path) {
      if (!texts.has(path)) throw new Error(`no such file: ${path}`);
      return texts.get(path);
    }
  };
}
