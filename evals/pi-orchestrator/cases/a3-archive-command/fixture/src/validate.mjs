import { CommandError, ErrorCode } from "./errors.mjs";

function invalid(field, reason) {
  return new CommandError(ErrorCode.INVALID_INPUT, `${field} ${reason}`, { field, reason });
}

export const t = Object.freeze({
  string({ min = 1, max = 120, pattern } = {}) {
    return (value, field) => {
      if (typeof value !== "string") throw invalid(field, "must be a string");
      const trimmed = value.trim();
      if (trimmed.length < min || trimmed.length > max) throw invalid(field, `must have ${min} to ${max} characters`);
      if (pattern && !pattern.test(trimmed)) throw invalid(field, "has an invalid format");
      return trimmed;
    };
  },
  projectId() {
    return t.string({ min: 5, max: 20, pattern: /^prj_\d{3,}$/ });
  },
  user() {
    return t.string({ min: 2, max: 32, pattern: /^[a-z][a-z0-9._-]*$/ });
  },
  optional(rule) {
    const check = (value, field) => (value === undefined ? undefined : rule(value, field));
    check.optional = true;
    return check;
  }
});

export function validate(schema) {
  const fields = Object.entries(schema);
  return (input) => {
    if (input === null || typeof input !== "object" || Array.isArray(input)) throw invalid("input", "must be an object");
    for (const key of Object.keys(input)) {
      if (!(key in schema)) throw invalid(key, "is not allowed");
    }
    const value = {};
    for (const [field, rule] of fields) {
      if (input[field] === undefined && !rule.optional) throw invalid(field, "is required");
      const checked = rule(input[field], field);
      if (checked !== undefined) value[field] = checked;
    }
    return Object.freeze(value);
  };
}
