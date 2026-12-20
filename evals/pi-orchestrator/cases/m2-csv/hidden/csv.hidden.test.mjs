import assert from "node:assert/strict";
import test from "node:test";
import { parseCsv } from "../src/csv.mjs";

test("simple", () => assert.deepEqual(parseCsv("a,b\n1,2\n"), [["a", "b"], ["1", "2"]]));
test("quoted comma", () => assert.deepEqual(parseCsv('"x,y",z'), [["x,y", "z"]]));
test("escaped quote", () => assert.deepEqual(parseCsv('"he said ""hi"""'), [['he said "hi"']]));
test("crlf", () => assert.deepEqual(parseCsv("a\r\nb\r\n"), [["a"], ["b"]]));
test("quoted newline", () => assert.deepEqual(parseCsv('"multi\nline",2\n"x\r\ny",3'), [["multi\nline", "2"], ["x\r\ny", "3"]]));
test("empty fields", () => assert.deepEqual(parseCsv("a,,c\n,"), [["a", "", "c"], ["", ""]]));
test("empty line record", () => assert.deepEqual(parseCsv("a\n\nb"), [["a"], [""], ["b"]]));
test("empty text", () => assert.deepEqual(parseCsv(""), []));
test("unterminated quote", () => assert.throws(() => parseCsv('"open,1'), SyntaxError));
test("header objects", () => {
  assert.deepEqual(parseCsv('name,note\nAda,"likes, commas"\n', { header: true }), [{ name: "Ada", note: "likes, commas" }]);
});
test("header mismatch", () => assert.throws(() => parseCsv("a,b\n1\n", { header: true }), RangeError));
