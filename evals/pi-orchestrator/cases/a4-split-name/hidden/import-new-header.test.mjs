import assert from "node:assert/strict";
import test from "node:test";
import { ImportError, importUsers } from "../src/csv-import.mjs";
import { Directory } from "../src/directory.mjs";

test("a new header file keeps the given parts", () => {
  const directory = new Directory();
  const result = importUsers(directory, [
    "id,givenName,familyName,email,team",
    "u-1,Mary Ann,Evans,me@example.com,growth",
    "u-2,Cher,,c2@example.com,",
    "u-3,,Nobody,n3@example.com,support",
    ""
  ].join("\n"));
  assert.deepEqual(result, { imported: 2, errors: [{ row: 4, field: "givenName" }] });
  assert.deepEqual({ ...directory.get("u-1") }, { id: "u-1", givenName: "Mary Ann", familyName: "Evans", email: "me@example.com", team: "growth" });
  assert.equal(directory.get("u-2").familyName, "");
});

test("the family name column is optional and columns can come in any order", () => {
  const directory = new Directory();
  const result = importUsers(directory, "givenName,email,id\nAlan,at@example.com,u-5\n");
  assert.equal(result.imported, 1);
  assert.deepEqual([directory.get("u-5").givenName, directory.get("u-5").familyName], ["Alan", ""]);
});

test("a header that mixes both styles is an ImportError", () => {
  assert.throws(() => importUsers(new Directory(), "id,name,givenName,email\nu-1,A B,A,ab@example.com\n"), ImportError);
});
