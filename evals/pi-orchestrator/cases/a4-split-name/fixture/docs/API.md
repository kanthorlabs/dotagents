# Directory API

`createApp({ users })` returns `{ directory, index, handle }`. `handle(request)` takes `{ method, path, query, body }` and returns `{ status, body }`.

## Routes

| Method | Path | Success |
|---|---|---|
| `GET` | `/users` | 200, `{ users: [...] }`. With `q`, the users that match the search. `limit` is 1 to 100, default 20. |
| `POST` | `/users` | 201, `{ user }`. |
| `GET` | `/users/:id` | 200, `{ user }`. |
| `PATCH` | `/users/:id` | 200, `{ user }`. The body holds only the fields that change. |
| `DELETE` | `/users/:id` | 204. |

## Errors

| Status | Body | Cause |
|---|---|---|
| 400 | `{ error: "invalid", field }` | A field breaks a rule of `src/user.mjs`. |
| 400 | `{ error: "unsupported_api_version" }` | The `apiVersion` query value is not supported. |
| 404 | `{ error: "not_found" }` or `{ error: "no_route" }` | No such user or no such route. |
| 405 | `{ error: "method_not_allowed" }` | The route has no such method. |
| 409 | `{ error: "conflict", field }` | The `id` or the `email` is in use. |

## Versions

Clients select the API version with the `apiVersion` query value. Version 1 is the only version today. A request without `apiVersion` gets version 1.

A version 1 user is `{ id, name, email, team }`.

## Search

The search index follows the directory events `added`, `updated`, and `removed`. A query matches a user when each query word is the start of a word of the user. Results are in ascending identifier order.

## CSV import

`importUsers(directory, text)` reads a CSV file with a header row. Columns can come in any order. `team` is optional. The import adds each valid row and continues after an invalid row. It returns `{ imported, errors }`. Each error is `{ row, field }`. `row` counts the header as row 1.

## Snapshots

`saveSnapshot(directory)` returns the directory as JSON text: `{ schema, users }`. `loadSnapshot(text)` returns a new `Directory`. An unknown schema is a `SnapshotError`.
