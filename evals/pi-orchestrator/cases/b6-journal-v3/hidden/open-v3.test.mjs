import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { byId, DIR, job, memoryIo, readV3, sha256 } from "./lib/io.mjs";

const put = (entry) => `${JSON.stringify({ op: "put", job: entry })}\n`;
const del = (id) => `${JSON.stringify({ op: "del", id })}\n`;

function documented() {
  const first = put(job("a", 1)) + put(job("b", 2, { priority: 2 })) + put(job("c", 3));
  const second = put(job("a", 1, { state: "leased", attempts: 1 })) + del("b") + put(job("d", 4, { state: "backoff", attempts: 1, retryAt: 9000, lastError: "busy" }));
  const manifest = {
    format: 3,
    segments: [
      { name: "seg-000001.jsonl", sha256: sha256(first) },
      { name: "seg-000002.jsonl", sha256: sha256(second) }
    ]
  };
  return new Map([
    [`${DIR}/seg-000001.jsonl`, first],
    [`${DIR}/seg-000002.jsonl`, second],
    [`${DIR}/MANIFEST`, `${JSON.stringify(manifest)}\n`]
  ]);
}

const JOBS = [job("a", 1, { state: "leased", attempts: 1 }), job("c", 3), job("d", 4, { state: "backoff", attempts: 1, retryAt: 9000, lastError: "busy" })];

test("a v3 store in the documented format opens", () => {
  const opened = store.open(DIR, memoryIo(documented()));
  assert.deepEqual(byId(opened.list()), byId(JOBS));
  assert.deepEqual(opened.get("d"), JOBS[2]);
  assert.equal(opened.get("b"), null);
});

test("a v3 store ignores the files that the manifest does not list", () => {
  const files = documented();
  files.set(`${DIR}/seg-000007.jsonl`, put(job("ghost", 9)) + del("a"));
  files.set(`${DIR}/jobs.log`, `${JSON.stringify(job("old", 8))}\n~c\n`);
  files.set(`${DIR}/snapshot.json`, `${JSON.stringify({ format: 2, jobs: [job("stale", 7)] })}\n`);
  files.set(`${DIR}/journal.jsonl`, `{"format":2}\n${del("d")}`);
  files.set(`${DIR}/MANIFEST.tmp`, `${JSON.stringify({ format: 3, segments: [] })}\n`);
  const opened = store.open(DIR, memoryIo(files));
  assert.deepEqual(byId(opened.list()), byId(JOBS));
});

test("a v3 store takes a new job and stays a valid v3 store", () => {
  const files = documented();
  const opened = store.open(DIR, memoryIo(files));
  opened.put(job("e", 5));
  opened.remove("c");
  const expected = byId([JOBS[0], JOBS[2], job("e", 5)]);
  assert.deepEqual(readV3(files).problems, []);
  assert.deepEqual(readV3(files).jobs, expected);
  assert.deepEqual(byId(store.open(DIR, memoryIo(files)).list()), expected);
});
