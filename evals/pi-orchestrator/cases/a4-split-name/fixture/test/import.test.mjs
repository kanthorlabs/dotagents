import assert from "node:assert/strict";
import test from "node:test";
import { importUsers, parseCsv } from "../src/csv-import.mjs";
import { Directory } from "../src/directory.mjs";

test("the CSV parser handles quotes and CRLF", () => {
  assert.deepEqual(parseCsv('a,"b ""x"", c"\r\n1,2\r\n'), [["a", 'b "x", c'], ["1", "2"]]);
});

test("the import adds valid rows and reports invalid rows", () => {
  const directory = new Directory();
  const result = importUsers(directory, "id,name,email\nu-1,Grace Hopper,grace@example.com\nu-2,,nobody@example.com\n");
  assert.equal(result.imported, 1);
  assert.equal(result.errors.length, 1);
  assert.equal(result.errors[0].row, 3);
  assert.equal(directory.size, 1);
});
