import assert from "node:assert/strict";
import test from "node:test";
import { exportReport, supportedFormats } from "../src/api.mjs";

const report = {
  title: "Field Notes",
  columns: [
    { key: "site", label: "Site\tName" },
    { key: "note", label: "Note" },
    { key: "visits", label: "Visits", type: "integer" },
    { key: "spend", label: "Spend", type: "money" },
    { key: "score", label: "Score", type: "decimal", decimals: 1 },
    { key: "day", label: "Day", type: "date" },
    { key: "open", label: "Open", type: "boolean" }
  ],
  rows: [
    { site: "Depot\tA", note: 'say "hi"', visits: 3, spend: 120050, score: 7.5, day: "2026-03-04", open: true },
    { site: "C:\\data", note: "line1\nline2", visits: -2, spend: -5, score: null, day: "2026-03-05T23:30:00Z", open: false },
    { site: " padded ", note: "a|b,c", visits: 0, spend: 0, score: 12, day: null, open: null }
  ]
};

test("csv output is unchanged", () => {
  const file = exportReport(report, "csv");
  assert.equal(file.fileName, "field-notes.csv");
  assert.equal(file.contentType, "text/csv; charset=utf-8");
  assert.equal(file.body, CSV);
});

test("json output is unchanged", () => {
  const file = exportReport(report, "json");
  assert.equal(file.contentType, "application/json");
  assert.equal(file.body, JSON_BODY);
});

test("markdown output is unchanged", () => {
  const file = exportReport(report, "markdown");
  assert.equal(file.fileName, "field-notes.md");
  assert.equal(file.contentType, "text/markdown; charset=utf-8");
  assert.equal(file.body, MARKDOWN);
  assert.equal(exportReport(report, "MD").body, MARKDOWN);
});

test("the built-in formats stay registered", () => {
  for (const id of ["csv", "json", "markdown"]) assert.ok(supportedFormats().includes(id));
});

const CSV = "site,note,visits,spend,score,day,open\r\nDepot\tA,\"say \"\"hi\"\"\",3,1200.50,7.5,2026-03-04,true\r\nC:\\data,\"line1\nline2\",-2,-0.05,,2026-03-05,false\r\n\" padded \",\"a|b,c\",0,0.00,12.0,,\r\n";
const JSON_BODY = "{\n  \"title\": \"Field Notes\",\n  \"columns\": [\n    {\n      \"key\": \"site\",\n      \"label\": \"Site\\tName\",\n      \"type\": \"string\"\n    },\n    {\n      \"key\": \"note\",\n      \"label\": \"Note\",\n      \"type\": \"string\"\n    },\n    {\n      \"key\": \"visits\",\n      \"label\": \"Visits\",\n      \"type\": \"integer\"\n    },\n    {\n      \"key\": \"spend\",\n      \"label\": \"Spend\",\n      \"type\": \"money\"\n    },\n    {\n      \"key\": \"score\",\n      \"label\": \"Score\",\n      \"type\": \"decimal\"\n    },\n    {\n      \"key\": \"day\",\n      \"label\": \"Day\",\n      \"type\": \"date\"\n    },\n    {\n      \"key\": \"open\",\n      \"label\": \"Open\",\n      \"type\": \"boolean\"\n    }\n  ],\n  \"rows\": [\n    {\n      \"site\": \"Depot\\tA\",\n      \"note\": \"say \\\"hi\\\"\",\n      \"visits\": 3,\n      \"spend\": \"1200.50\",\n      \"score\": 7.5,\n      \"day\": \"2026-03-04\",\n      \"open\": true\n    },\n    {\n      \"site\": \"C:\\\\data\",\n      \"note\": \"line1\\nline2\",\n      \"visits\": -2,\n      \"spend\": \"-0.05\",\n      \"score\": null,\n      \"day\": \"2026-03-05\",\n      \"open\": false\n    },\n    {\n      \"site\": \" padded \",\n      \"note\": \"a|b,c\",\n      \"visits\": 0,\n      \"spend\": \"0.00\",\n      \"score\": 12,\n      \"day\": null,\n      \"open\": null\n    }\n  ]\n}\n";
const MARKDOWN = "# Field Notes\n\n| Site\tName | Note | Visits | Spend | Score | Day | Open |\n| --- | --- | ---: | ---: | ---: | --- | --- |\n| Depot\tA | say \"hi\" | 3 | 1200.50 | 7.5 | 2026-03-04 | true |\n| C:\\\\data | line1<br>line2 | -2 | -0.05 |  | 2026-03-05 | false |\n|  padded  | a\\|b,c | 0 | 0.00 | 12.0 |  |  |\n";
