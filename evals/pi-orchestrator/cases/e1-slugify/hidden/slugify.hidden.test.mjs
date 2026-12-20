import assert from "node:assert/strict";
import test from "node:test";
import { slugify } from "../src/slugify.mjs";

test("basic", () => assert.equal(slugify("Hello, World!"), "hello-world"));
test("diacritics and spaces", () => assert.equal(slugify("  Crème Brûlée  "), "creme-brulee"));
test("collapses separators", () => assert.equal(slugify("a--b__c"), "a-b-c"));
test("digits", () => assert.equal(slugify("Ünïcödé 2024"), "unicode-2024"));
test("empty result", () => assert.equal(slugify("!!!"), "n-a"));
test("empty input", () => assert.equal(slugify(""), "n-a"));
test("max length cut", () => assert.equal(slugify("hello wonderful world", { maxLength: 10 }), "hello-wond"));
test("max length trailing dash", () => assert.equal(slugify("hello world", { maxLength: 6 }), "hello"));
