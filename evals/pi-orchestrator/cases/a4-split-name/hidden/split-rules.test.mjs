import assert from "node:assert/strict";
import test from "node:test";
import { joinName, splitName } from "../src/names.mjs";

const cases = [
  ["Ada Lovelace", "Ada", "Lovelace"],
  ["Ludwig van Beethoven", "Ludwig", "van Beethoven"],
  ["Jean de La Fontaine", "Jean", "de La Fontaine"],
  ["Van Morrison", "Van", "Morrison"],
  ["Cher", "Cher", ""],
  ["Nguyen, Tuan Anh", "Tuan Anh", "Nguyen"],
  ["  Maria   della   Rovere ", "Maria", "della Rovere"],
  ["Anna DE LA Cruz", "Anna", "DE LA Cruz"],
  ["de Gaulle", "de", "Gaulle"],
  ["Mary Ann Evans", "Mary Ann", "Evans"],
  ["Johann Sebastian von der Heide", "Johann Sebastian", "von der Heide"],
  ["van der Berg, Pieter", "Pieter", "van der Berg"],
  ["Anna Lee, Jr", "Jr", "Anna Lee"]
];

for (const [name, givenName, familyName] of cases) {
  test(`splits ${JSON.stringify(name)}`, () => {
    assert.deepEqual({ ...splitName(name) }, { givenName, familyName });
  });
}

test("the display name joins the parts", () => {
  assert.equal(joinName({ givenName: "Ludwig", familyName: "van Beethoven" }), "Ludwig van Beethoven");
  assert.equal(joinName({ givenName: "Cher", familyName: "" }), "Cher");
});
