# Given name and family name

A user has a `givenName` and a `familyName` in place of one `name`. This document is the specification of the change. Where it differs from `docs/API.md`, this document wins.

## Model

- `createUser` takes `givenName` and `familyName`. A user record is `{ id, givenName, familyName, email, team }` and has no `name`.
- `givenName` is required. `familyName` is optional and defaults to `""`.
- Both fields are cleaned like the old `name`: trim them, and replace each run of whitespace with one space.
- The length limit of the old `name` applies to each field.
- `updateUser` can change `givenName`, `familyName`, `email`, and `team`.

## Split rules

`splitName(name)` in `src/names.mjs` returns `{ givenName, familyName }`. Apply these rules in order:

1. Clean the name: trim it, and replace each run of whitespace with one space.
2. If the name contains a comma, the text before the first comma is the family name. The text after it is the given name. Trim both parts. Example: `Nguyen, Tuan Anh` gives `Tuan Anh` and `Nguyen`.
3. If the name is one word, that word is the given name and the family name is `""`.
4. Otherwise, the last word is the family name. Then look at the word before the family name. If that word is a particle and at least one word stays before it, move it to the start of the family name. Repeat this step.
5. The given name is the words that stay, joined with one space.

Particles, compared without case: `van`, `von`, `de`, `da`, `di`, `del`, `della`, `der`, `den`, `du`, `la`, `le`, `ten`, `ter`.

Examples:

| Name | Given name | Family name |
|---|---|---|
| `Ada Lovelace` | `Ada` | `Lovelace` |
| `Ludwig van Beethoven` | `Ludwig` | `van Beethoven` |
| `Jean de La Fontaine` | `Jean` | `de La Fontaine` |
| `Van Morrison` | `Van` | `Morrison` |
| `Cher` | `Cher` | `` |

The split keeps the case of each word.

## Display name

`joinName(user)` in `src/names.mjs` returns the display name: `givenName`, a space, and `familyName`. If `familyName` is `""`, it returns only `givenName`.

## API versions

- The API has version 1 and version 2. A request without `apiVersion` gets version 2.
- A version 2 user is `{ id, givenName, familyName, email, team }`. A version 2 request body uses `givenName` and `familyName`. A version 2 body with `name` is invalid: status 400, field `name`.
- A version 1 user is `{ id, name, email, team }`. `name` is the display name.
- A version 1 request body uses `name`. The API splits it with the split rules, for `POST` and for `PATCH`.
- The search route uses the same user shapes.

## Search

The search index holds the words of the given name, the family name, the email address, and the team.

## CSV import

The import accepts two header styles:

- Old style: `id,name,email,team`. The import splits `name` with the split rules.
- New style: `id,givenName,familyName,email,team`. `familyName` is optional.

A header with `name` and also `givenName` or `familyName` is an `ImportError`.

## Snapshots

- `saveSnapshot` writes schema 2. Each user is `{ id, givenName, familyName, email, team }`.
- `loadSnapshot` reads schema 1 and schema 2. It splits each schema 1 `name` with the split rules.
