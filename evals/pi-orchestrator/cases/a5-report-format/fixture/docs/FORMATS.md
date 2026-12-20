# Report export

The export service turns a report into a downloadable file.

## Layers

1. `src/api.mjs` is the public API. Other teams call `exportReport(report, format)` and `supportedFormats()`. The API is under semantic versioning. A change to its exports or to its signatures needs a major release.
2. `src/report/normalize.mjs` checks a report and converts it into a table: frozen columns and one value array for each row.
3. `src/formats/` holds one module for each output format. Each module exports a format definition.
4. `src/formats/registry.mjs` keeps the definitions. The API finds a definition by its id or by an alias. The lookup ignores case.
5. `src/formats/index.mjs` registers the built-in definitions. The API imports this module once.

## Format definition

| Field | Meaning |
|---|---|
| `id` | The format name that callers pass to `exportReport`. |
| `aliases` | Optional other names for the format. |
| `extension` | The file extension, without the dot. |
| `contentType` | The HTTP content type of the file. |
| `render(table)` | Returns the file body as a string. |

## Values

`src/formats/cells.mjs` converts one normalized value into text. All text formats use it, so a value looks the same in each format.

## Output formats

All formats write the rows in report order. A `null` value is an empty cell.

### Cell text

| Column type | Text |
|---|---|
| `string` | The value as is. |
| `integer` | Digits, with a leading `-` for a negative value. |
| `decimal` | Fixed point with the `decimals` of the column (default 2). |
| `money` | Integer cents as units and two decimals, for example `-45.00`. |
| `date` | `YYYY-MM-DD` in UTC. |
| `boolean` | `true` or `false`. |

### CSV

- Id `csv`, extension `csv`, content type `text/csv; charset=utf-8`.
- The header row holds the column keys.
- Fields follow RFC 4180. A field with a comma, a double quote, a line break, or an outer space gets double quotes.
- Lines end with CRLF. The file ends with a line break.

### JSON

- Id `json`, extension `json`, content type `application/json`.
- One object with `title`, `columns`, and `rows`. Each row is an object by column key.
- Money values are strings with two decimals. Other values keep their JSON type.

### Markdown

- Id `markdown`, alias `md`, extension `md`, content type `text/markdown; charset=utf-8`.
- A level 1 title, then a table with the column labels. Numeric columns align right.
- A pipe becomes `\|`, a backslash becomes `\\`, and a line break becomes `<br>`.

### TSV (planned, RPT-112)

The finance team imports TSV files into a spreadsheet tool that does not understand quotes.

- Id `tsv`, alias `tab`, extension `tsv`, content type `text/tab-separated-values; charset=utf-8`.
- The header row holds the column labels.
- Fields are separated by one tab. Fields never get quotes. A double quote stays as is.
- Inside a header or a cell, replace a backslash with `\\`, a tab with `\t`, a line feed with `\n`, and a carriage return with `\r`.
- Lines end with LF. The file ends with a line break.
