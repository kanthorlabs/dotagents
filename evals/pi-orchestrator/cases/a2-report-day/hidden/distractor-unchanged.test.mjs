import assert from "node:assert/strict";
import test from "node:test";
import { loadStores, parseStores } from "../src/stores/load.mjs";

test("store file offsets are minutes west of UTC", () => {
  const stores = parseStores(
    [
      "# code|name|currency|utc_offset",
      "TYO-1|Tokyo Ginza|JPY|-540",
      "NYC-2|New York SoHo|USD|300",
      "YYT-1|St. John's Water Street|CAD|210",
      "LON-1|London Covent Garden|GBP|0",
    ].join("\n"),
  );
  assert.equal(stores.get("TYO-1").offsetMinutes, 540);
  assert.equal(stores.get("NYC-2").offsetMinutes, -300);
  assert.equal(stores.get("YYT-1").offsetMinutes, -210);
  assert.equal(stores.get("LON-1").offsetMinutes, 0);
});

test("the shipped store file keeps its meaning", () => {
  const stores = loadStores();
  assert.equal(stores.get("TYO-1").offsetMinutes, 540);
  assert.equal(stores.get("DEL-1").offsetMinutes, 330);
  assert.equal(stores.get("NYC-2").offsetMinutes, -300);
});
