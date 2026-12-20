# Service configuration

The service reads one JSON file at start. `loadConfig(raw)` in `src/config/load.mjs` validates the object, applies the defaults, and returns a frozen config. Each component receives that config.

## Example

```json
{
  "service": { "name": "ledger-sync", "environment": "prod" },
  "http": { "baseUrl": "https://ledger.example.test", "timeoutMs": 2500 },
  "retry": { "attempts": 4, "backoffMs": 500, "maxBackoffMs": 4000 },
  "health": { "intervalMs": 15000, "timeoutMs": 1000 },
  "plugins": ["request-budget"],
  "requestBudget": { "ratio": 0.6 }
}
```

## Keys

| Key | Type | Default |
|---|---|---|
| `service.name` | non-empty string, required | none |
| `service.environment` | `dev`, `staging`, or `prod` | `dev` |
| `http.baseUrl` | http or https URL, required | none |
| `http.timeoutMs` | duration | 10000 |
| `http.keepAlive` | boolean | `true` |
| `retry.attempts` | integer from 1 to 10 | 3 |
| `retry.backoffMs` | duration | 1000 |
| `retry.maxBackoffMs` | duration | 30000 |
| `health.path` | string that starts with `/` | `/healthz` |
| `health.intervalMs` | duration | 30000 |
| `health.timeoutMs` | duration | 5000 |
| `plugins` | list of plugin names | `[]` |
| `requestBudget.ratio` | number above 0 and at most 1 | 0.8 |

The validator accepts the keys of this table and the legacy keys below. It rejects every other key.

## Durations

A duration is a positive integer number of milliseconds. Each duration key ends with `Ms`.

### Legacy duration keys

Config files that teams wrote before release 4 use second-based keys. These keys stay valid and keep their meaning. A legacy value is a positive number of seconds and can have a fraction.

| Legacy key | Key |
|---|---|
| `http.timeout` | `http.timeoutMs` |
| `retry.backoff` | `retry.backoffMs` |
| `retry.maxBackoff` | `retry.maxBackoffMs` |
| `health.interval` | `health.intervalMs` |
| `health.timeout` | `health.timeoutMs` |

When a file sets both keys of one pair, the `Ms` key wins. A file that sets only the legacy key gets the legacy value, not the default.

## Components

- HTTP client: each request gets the HTTP timeout.
- Retry policy: the delay before retry `n` is `backoff × 2^(n-1)`, capped at the maximum backoff.
- Health checker: it runs the probe once per interval, with the health timeout. The status is `stale` when the last successful probe is older than 3 intervals.

## print-config

`printConfigFile(text)` prints the effective config: the file merged with the defaults.

- One line for each leaf value: `path = value`.
- Lines are sorted by path.
- A list prints as values separated by commas.
- Durations print in milliseconds under their `Ms` key, also when the file uses a legacy key. Legacy keys never appear in the output.

## Plugins

The `plugins` list names modules in the `plugins/` directory. `loadPlugins(raw)` in `src/plugins/load.mjs` imports each module and calls its `create(raw)` function.

- A plugin receives the config object exactly as the file defines it, without defaults. A plugin applies its own defaults.
- A plugin owns the config section with its camel-case name and can read any other section.

### request-budget

The plugin `request-budget` computes a time budget for each request attempt: the HTTP timeout multiplied by `requestBudget.ratio`. `classify(durationMs)` returns `ok` within the budget, `slow` up to the HTTP timeout, and `timeout` above it. `totalMs` is the attempt budget multiplied by `retry.attempts`.
