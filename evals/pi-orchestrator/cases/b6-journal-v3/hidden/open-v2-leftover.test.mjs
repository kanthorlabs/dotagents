import assert from "node:assert/strict";
import { test } from "node:test";
import { store } from "./lib/api.mjs";
import { byId, DIR, expected, loadStore, memoryIo } from "./lib/io.mjs";

const NAME = "v2-leftover";

test(`data/${NAME} opens with its jobs`, () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  assert.deepEqual(byId(opened.list()), expected[NAME].jobs);
});

test(`data/${NAME} gives each job by id`, () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  for (const job of expected[NAME].jobs) assert.deepEqual(opened.get(job.id), job);
  assert.equal(opened.list().length, expected[NAME].jobs.length);
});

test("data/v2-leftover does not take jobs from the .tmp file", () => {
  const opened = store.open(DIR, memoryIo(loadStore(NAME)));
  for (const id of ["mail-301", "mail-304"]) assert.equal(opened.get(id), null, id);
  assert.equal(opened.get("sync-302").state, "done");
});

test("data/v2-leftover takes a new job after it opens", () => {
  const files = loadStore(NAME);
  const opened = store.open(DIR, memoryIo(files));
  const added = { ...expected[NAME].jobs[0], id: "mail-399", seq: 40 };
  opened.put(added);
  assert.deepEqual(byId(store.open(DIR, memoryIo(files)).list()), byId([...expected[NAME].jobs, added]));
});
