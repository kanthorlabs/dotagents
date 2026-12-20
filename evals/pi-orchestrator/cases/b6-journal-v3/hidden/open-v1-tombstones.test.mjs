import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { byId, DIR, expected, loadStore, memoryIo } from "./lib/io.mjs";

const NAME = "v1-tombstones";

test(`data/${NAME} opens with its jobs`, () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  assert.deepEqual(byId(opened.list()), expected[NAME].jobs);
});

test(`data/${NAME} gives each job by id`, () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  for (const job of expected[NAME].jobs) assert.deepEqual(opened.get(job.id), job);
  assert.equal(opened.list().length, expected[NAME].jobs.length);
});

test("a deleted job of data/v1-tombstones stays deleted and a job that was added again exists", () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  for (const id of ["mail-201", "mail-206", "bill-203", "mail-299"]) assert.equal(opened.get(id), null, id);
  assert.equal(opened.get("sync-204").seq, 6);
});
