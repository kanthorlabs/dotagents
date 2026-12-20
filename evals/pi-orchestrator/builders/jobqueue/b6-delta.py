import sys
root = sys.argv[1]

def edit(path, pairs):
    full = f"{root}/{path}"
    text = open(full).read()
    for old, new in pairs:
        assert old in text, (path, old)
        text = text.replace(old, new)
    open(full, "w").write(text)

edit("docs/STORE.md", [
    ("""## Write format

`open` of an empty directory gives a new store in the write format. The write format of this release is v2.
""", """## Format v3

A v3 store has segment files and the file `MANIFEST`.

- A segment file has the name `seg-<number>.jsonl`. The number has 6 digits. Each line is `{"op":"put","job":{...}}` or `{"op":"del","id":"..."}`. A segment has no first line with a format.
- `MANIFEST` holds `{ "format": 3, "segments": [{ "name": "...", "sha256": "..." }] }`. `sha256` is the SHA-256 of the segment text in lower-case hexadecimal.

The store applies the segments in the order of the manifest, and the lines of each segment in order.
A `MANIFEST` is valid if it has this form and each segment that it lists exists with the listed SHA-256.
A directory with a valid `MANIFEST` is a v3 store. A file that the manifest does not list is garbage. Garbage is not part of the store.
A segment does not change after a manifest lists it.

## Write format

`open` of an empty directory gives a new store in the write format. The write format of this release is v2.
Format v3 is the next write format. This release does not read it and does not write it.
"""),
    ("""It then resets the journal to its first line and deletes `jobs.log`.
""", """It then resets the journal to its first line and deletes `jobs.log`.

## Migration

A migration moves a directory to a newer format. It keeps each job as `open` loads it.
A finished migration leaves no garbage in the directory.
"""),
])
edit("docs/CHANGELOG.md", [
    ("""# Changelog
""", """# Changelog

## Next

- Store format v3: segments and a manifest. `STORE.md` defines the format.
"""),
])
edit("test/cli.test.mjs", [
    ("""import assert from "node:assert/strict";
import { test } from "node:test";
""", """import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
"""),
    ("""import { createMemoryIo } from "../src/store/io.mjs";
""", """import { createDiskIo, createMemoryIo } from "../src/store/io.mjs";
"""),
])
full = f"{root}/test/cli.test.mjs"
open(full, "a").write('''
test("the stats command reads the v1 store in data", () => {
  const dir = fileURLToPath(new URL("../data/v1-basic", import.meta.url));
  assert.equal(
    statsReport(dir, createDiskIo()),
    [
      "ready          4",
      "leased         0",
      "backoff        0",
      "done           1",
      "dead           1",
      "cancelled      1",
      "total          7",
      ""
    ].join("\\n")
  );
});
''')
