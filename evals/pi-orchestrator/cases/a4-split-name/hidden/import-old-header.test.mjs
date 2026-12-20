import assert from "node:assert/strict";
import test from "node:test";
import { importUsers } from "../src/csv-import.mjs";
import { Directory } from "../src/directory.mjs";

const plain = (user) => ({ ...user });

test("an old header file splits each name", () => {
  const directory = new Directory();
  const result = importUsers(directory, [
    "id,name,email,team",
    "u-1,Ludwig van Beethoven,lvb@example.com,growth",
    'u-2,"Nguyen, Tuan Anh",tn@example.com,',
    "u-3,Cher,c3@example.com,support",
    ""
  ].join("\n"));
  assert.deepEqual(result, { imported: 3, errors: [] });
  assert.deepEqual(directory.list().map(plain), [
    { id: "u-1", givenName: "Ludwig", familyName: "van Beethoven", email: "lvb@example.com", team: "growth" },
    { id: "u-2", givenName: "Tuan Anh", familyName: "Nguyen", email: "tn@example.com", team: "support" },
    { id: "u-3", givenName: "Cher", familyName: "", email: "c3@example.com", team: "support" }
  ]);
});

test("old header columns can come in any order", () => {
  const directory = new Directory();
  const result = importUsers(directory, "email,name,id\nada@example.com,Ada Lovelace,u-9\n");
  assert.equal(result.imported, 1);
  assert.deepEqual([directory.get("u-9").givenName, directory.get("u-9").familyName], ["Ada", "Lovelace"]);
});
