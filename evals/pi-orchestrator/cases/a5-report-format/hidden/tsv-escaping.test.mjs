import assert from "node:assert/strict";
import test from "node:test";
import { exportReport } from "../src/api.mjs";

function tsv(columns, rows) {
  return exportReport({ title: "Escape", columns, rows }, "tsv").body;
}

test("a tab inside a cell becomes backslash t", () => {
  assert.equal(tsv([{ key: "v", label: "V" }], [{ v: "East\tCoast" }]), "V\nEast\\tCoast\n");
});

test("line breaks inside a cell become escape sequences", () => {
  assert.equal(tsv([{ key: "v", label: "V" }], [{ v: "one\ntwo" }, { v: "three\r\nfour" }, { v: "five\rsix" }]), "V\none\\ntwo\nthree\\r\\nfour\nfive\\rsix\n");
});

test("a backslash is doubled before other escapes", () => {
  assert.equal(tsv([{ key: "v", label: "V" }], [{ v: "C:\\temp\\new" }, { v: "a\\tb" }]), "V\nC:\\\\temp\\\\new\na\\\\tb\n");
});

test("quotes, commas, and outer spaces stay as is", () => {
  assert.equal(
    tsv([{ key: "a", label: "A" }, { key: "b", label: "B" }], [{ a: 'say "hi"', b: " x, y " }]),
    'A\tB\nsay "hi"\t x, y \n'
  );
});

test("headers use the same escapes", () => {
  assert.equal(tsv([{ key: "a", label: "Unit\tPrice" }, { key: "b", label: "Note\\Line\nTwo" }], []), "Unit\\tPrice\tNote\\\\Line\\nTwo\n");
});

test("every line has one field per column", () => {
  const body = tsv(
    [{ key: "a", label: "A" }, { key: "b", label: "B" }, { key: "c", label: "C" }],
    [{ a: "x\ty", b: null, c: "z\n" }, { a: "", b: "\t", c: "\\" }]
  );
  const lines = body.split("\n");
  assert.equal(lines.at(-1), "");
  for (const line of lines.slice(0, -1)) assert.equal(line.split("\t").length, 3);
  assert.equal(body, "A\tB\tC\nx\\ty\t\tz\\n\n\t\\t\t\\\\\n");
});
