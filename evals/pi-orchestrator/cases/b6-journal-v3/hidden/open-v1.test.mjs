import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { byId, DIR, expected, loadStore, memoryIo } from "./lib/io.mjs";

const NAME = "v1-basic";

test(`data/${NAME} opens with its jobs`, () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  assert.deepEqual(byId(opened.list()), expected[NAME].jobs);
});

test(`data/${NAME} gives each job by id`, () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  for (const job of expected[NAME].jobs) assert.deepEqual(opened.get(job.id), job);
  assert.equal(opened.list().length, expected[NAME].jobs.length);
});
