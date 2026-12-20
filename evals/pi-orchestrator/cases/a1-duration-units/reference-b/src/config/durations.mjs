export const DURATION_KEYS = Object.freeze({
  http: ["timeout"],
  retry: ["backoff", "maxBackoff"],
  health: ["interval", "timeout"]
});

export function durationMs(section, name, fallbackMs) {
  const values = section ?? {};
  if (values[`${name}Ms`] !== undefined) return values[`${name}Ms`];
  if (values[name] !== undefined) return Math.round(values[name] * 1000);
  return fallbackMs;
}

export function toMillisecondView(config) {
  const view = structuredClone(config);
  for (const [section, names] of Object.entries(DURATION_KEYS)) {
    if (!view[section]) continue;
    for (const name of names) {
      const value = durationMs(view[section], name);
      delete view[section][name];
      delete view[section][`${name}Ms`];
      if (value !== undefined) view[section][`${name}Ms`] = value;
    }
  }
  return view;
}
