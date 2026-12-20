import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export function nodeIo() {
  return {
    readFile: (path) => readFileSync(path, "utf8"),
    readdir: (path) => readdirSync(path).sort()
  };
}

export function parseFlags(argv) {
  const flags = { _: [] };
  for (let index = 0; index < argv.length; index += 1) {
    const word = argv[index];
    if (!word.startsWith("--")) {
      flags._.push(word);
      continue;
    }
    if (index + 1 >= argv.length) throw new TypeError(`the flag ${word} needs a value`);
    flags[word.slice(2)] = argv[index + 1];
    index += 1;
  }
  return flags;
}

export function isEntryPoint(meta, argv) {
  return argv[1] === fileURLToPath(meta.url);
}
