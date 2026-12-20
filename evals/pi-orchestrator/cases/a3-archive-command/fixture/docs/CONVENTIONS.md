# Command conventions

Atlas exposes project operations as named commands. A client calls `execute(ctx, name, input)` and gets the result or a `CommandError`.

## Project record

| Field | Meaning |
|---|---|
| `id` | Identifier, `prj_` and at least three digits. |
| `name` | Unique name, case-insensitive. |
| `owner` | User name of the owner. |
| `status` | `active` or `archived`. A new project is `active`. |
| `createdAt` | Time of creation, from `ctx.clock()`. |
| `updatedAt` | Time of the last change, from `ctx.clock()`. |

## Read commands

- `show` returns one project.
- `list` returns all projects in identifier order. The optional `owner` input selects the projects of one owner.
- `history` returns the audit records of one project, oldest first. The optional `limit` keeps the newest records. The history of a deleted project stays available.

A read command never changes a project and never writes an audit record.

## Mutating commands

A mutating command changes a project. Each mutating command follows these rules:

1. It returns the project record after the change.
2. It sets `updatedAt` to `ctx.clock()` when it changes the project.
3. It appends exactly one audit record to `ctx.audit` for each change.
4. When the requested state is already the current state, it returns the project unchanged. It does not change `updatedAt` and it writes no audit record.
5. When it fails, it changes nothing and writes no audit record.

Compliance needs rule 3. The audit export to the compliance archive reads every record.

## Audit record

| Field | Value |
|---|---|
| `action` | `project.` and the past participle of the command verb, for example `project.renamed`. |
| `projectId` | The `id` of the project. |
| `actor` | `ctx.user`. |
| `at` | `ctx.clock()` at the time of the change. |
| `changes` | One entry for each business field that changed: `field: [before, after]`. A field that did not exist is `null`. Timestamps are not business fields. |

Example for a rename:

```json
{
  "action": "project.renamed",
  "projectId": "prj_001",
  "actor": "ada",
  "at": "2026-03-02T10:00:00.000Z",
  "changes": { "name": ["Apollo", "Artemis"] }
}
```
