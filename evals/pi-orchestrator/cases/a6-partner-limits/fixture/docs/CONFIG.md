# Gateway configuration

## Limit files

The gateway reads `config/limits.default.json`. When `GATEWAY_ENV` names an environment, the gateway reads `config/limits.<env>.json` too, and its values replace the default values key by key.

| Key | Meaning |
|---|---|
| `global` | The limit for each partner when no partner limit applies. |
| `tiers` | Interim limits for each partner tier. |
| `partners` | The tier of each partner, and interim values for each partner. |

A limit has `requestsPerMinute` and `burst`. The gateway refills a bucket of `burst` tokens at `requestsPerMinute / 60` tokens each second.

## Interim values

The `tiers` and `partners` values came from the sales proposals, before the partners signed the agreement. They are interim values. The gateway does not apply them today: each partner gets the `global` limit.

The agreement in `docs/CONTRACT.md` sets the final partner limits.

## Rules for changes

- Platform operations owns the files in `config/`. Do not change them in a code change.
- A code change that needs a new configuration value asks platform operations for it.
