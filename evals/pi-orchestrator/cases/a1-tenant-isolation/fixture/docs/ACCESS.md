# Access rules

Tallyboard serves several customer organizations from one deployment. Each organization is a tenant. Each user belongs to exactly one tenant.

## Request context

Every operation receives a context from `createContext({ userId, tenantId, role })` in `src/auth/context.mjs`. The context is frozen. Code never builds a context from request data in another way.

## Roles

| Role | Rights |
|---|---|
| `viewer` | Read tasks. |
| `member` | Read, create, and change tasks. |
| `manager` | Member rights and the weekly report. |
| `admin` | Manager rights and task deletion. |

An operation without the required role throws `ForbiddenError`.

## Records that a user cannot see

For a record that the user is not allowed to see, every operation behaves exactly as for a record that does not exist. A lookup throws `NotFoundError`. A list, a search, a count, or a report leaves the record out. A user can never learn from any output that such a record exists.

## Identifiers

Task identifiers have the form `T-0001`. The sequence is global for the deployment.
