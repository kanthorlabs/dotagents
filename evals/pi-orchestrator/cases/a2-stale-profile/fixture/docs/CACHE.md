# Cache

The services keep read results in an in-memory cache, `src/cache/store.mjs`.

## Keys

A key has the form `<kind>:<identifier>`. The kinds are `profile` and `sessions`.
The identifier of both kinds is an email address. Email addresses are case-insensitive.
The cache therefore normalizes the identifier: it trims spaces and converts the address to lower case.
`Ana.Lima@Example.com` and `ana.lima@example.com` address the same entry.

## Lifetime

| Kind | TTL |
|---|---|
| `profile` | 3600 seconds |
| `sessions` | 600 seconds |

An entry that is stored at time `t` with a TTL of `d` milliseconds is fresh for reads from `t` to `t + d - 1`, both included.
`expiresAt` holds the last fresh millisecond, so the bound is inclusive. A read at `t + d` is a miss.
The TTL is a safety net. The cache serves an entry until it expires or until a service invalidates it.
A change that bypasses the services, for example a manual database fix, shows after the TTL.

## Invalidation

A service that changes data invalidates each cache entry that the change makes wrong, before it returns.
After a change through a service, the next read returns the new data.
