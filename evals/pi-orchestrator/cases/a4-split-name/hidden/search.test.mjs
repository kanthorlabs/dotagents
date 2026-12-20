import assert from "node:assert/strict";
import test from "node:test";
import { Directory } from "../src/directory.mjs";
import { SearchIndex } from "../src/search.mjs";

function setup() {
  const directory = new Directory();
  directory.add({ id: "u-1", givenName: "Ludwig", familyName: "van Beethoven", email: "lvb@example.com", team: "growth" });
  directory.add({ id: "u-2", givenName: "Grace", familyName: "Hopper", email: "g2@example.com", team: "platform" });
  const index = new SearchIndex(directory);
  directory.add({ id: "u-3", givenName: "Mary Ann", familyName: "Evans", email: "me3@example.com", team: "support" });
  return { directory, index };
}

const ids = (users) => users.map((user) => user.id);

test("the index holds the given name and the family name", () => {
  const { index } = setup();
  assert.deepEqual(ids(index.search("beeth")), ["u-1"]);
  assert.deepEqual(ids(index.search("lud")), ["u-1"]);
  assert.deepEqual(ids(index.search("VAN")), ["u-1"]);
  assert.deepEqual(ids(index.search("ann ev")), ["u-3"]);
  assert.deepEqual(ids(index.search("hopper platform")), ["u-2"]);
});

test("the index follows updates of the name fields", () => {
  const { directory, index } = setup();
  directory.update("u-2", { familyName: "Brewster" });
  assert.deepEqual(ids(index.search("hopper")), []);
  assert.deepEqual(ids(index.search("brew")), ["u-2"]);
  directory.remove("u-1");
  assert.deepEqual(ids(index.search("beethoven")), []);
});
