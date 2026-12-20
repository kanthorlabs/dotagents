import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { byId, DIR, job, memoryIo, names, readV3 } from "./lib/io.mjs";

function fill(files) {
  const opened = store.open(DIR, memoryIo(files));
  opened.put(job("a", 1));
  opened.put(job("b", 2, { priority: 4 }));
  opened.put(job("c", 3));
  opened.put(job("a", 1, { state: "done", attempts: 1 }));
  opened.remove("b");
  return opened;
}

const KEPT = [job("a", 1, { state: "done", attempts: 1 }), job("c", 3)];

test("a new store writes segments and a valid manifest", () => {
  const files = new Map();
  fill(files);
  const written = readV3(files);
  assert.deepEqual(written.problems, []);
  assert.ok(written.listed.length >= 1);
  assert.deepEqual(written.jobs, byId(KEPT));
  for (const legacy of ["jobs.log", "journal.jsonl", "snapshot.json"]) assert.equal(names(files).includes(legacy), false, legacy);
});

test("a new store opens again with the same jobs", () => {
  const files = new Map();
  const first = fill(files);
  assert.deepEqual(byId(first.list()), byId(KEPT));
  const second = store.open(DIR, memoryIo(files));
  assert.deepEqual(byId(second.list()), byId(KEPT));
  second.put(job("d", 4));
  assert.deepEqual(readV3(files).problems, []);
  assert.deepEqual(readV3(files).jobs, byId([...KEPT, job("d", 4)]));
});

test("a listed segment does not change when the store takes more jobs", () => {
  const files = new Map();
  fill(files);
  const before = readV3(files).listed.map((name) => [name, files.get(`${DIR}/${name}`)]);
  const opened = store.open(DIR, memoryIo(files));
  opened.put(job("e", 5));
  opened.remove("c");
  for (const [name, text] of before) {
    if (files.has(`${DIR}/${name}`)) assert.equal(files.get(`${DIR}/${name}`), text, name);
  }
  assert.deepEqual(readV3(files).problems, []);
  assert.deepEqual(readV3(files).jobs, byId([KEPT[0], job("e", 5)]));
});

test("a compaction of a new store keeps a valid v3 store with the same jobs", () => {
  const files = new Map();
  const opened = fill(files);
  opened.compact();
  assert.deepEqual(readV3(files).problems, []);
  assert.deepEqual(readV3(files).jobs, byId(KEPT));
  assert.deepEqual(byId(store.open(DIR, memoryIo(files)).list()), byId(KEPT));
});
