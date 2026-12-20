import { firstStrictViolation } from "./strict-rules.mjs";

const MAX_LENGTH = 254;
const DOMAIN_LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export const EMAIL_REASONS = Object.freeze({
  EMPTY: "empty",
  TOO_LONG: "too_long",
  WHITESPACE: "whitespace",
  MISSING_AT: "missing_at",
  MULTIPLE_AT: "multiple_at",
  EMPTY_LOCAL: "empty_local",
  INVALID_DOMAIN: "invalid_domain",
  LOCAL_TOO_LONG: "local_too_long",
  LOCAL_CHARACTERS: "local_characters",
  PLUS_ADDRESS: "plus_address",
  DOT_PLACEMENT: "dot_placement",
  TOP_LEVEL_DOMAIN: "top_level_domain"
});

function rejected(reason) {
  return Object.freeze({ valid: false, reason });
}

export function normalizeEmail(address) {
  const trimmed = address.trim();
  const at = trimmed.lastIndexOf("@");
  return `${trimmed.slice(0, at)}@${trimmed.slice(at + 1).toLowerCase()}`;
}

function domainProblem(domain) {
  const labels = domain.split(".");
  if (labels.length < 2) return EMAIL_REASONS.INVALID_DOMAIN;
  if (!labels.every((label) => DOMAIN_LABEL.test(label))) return EMAIL_REASONS.INVALID_DOMAIN;
  return null;
}

export function validateEmail(input, { strict = false } = {}) {
  if (typeof input !== "string" || input.trim() === "") return rejected(EMAIL_REASONS.EMPTY);
  const address = input.trim();
  if (address.length > MAX_LENGTH) return rejected(EMAIL_REASONS.TOO_LONG);
  if (/\s/.test(address)) return rejected(EMAIL_REASONS.WHITESPACE);
  const parts = address.split("@");
  if (parts.length < 2) return rejected(EMAIL_REASONS.MISSING_AT);
  if (parts.length > 2) return rejected(EMAIL_REASONS.MULTIPLE_AT);
  const [local, domain] = parts;
  if (local === "") return rejected(EMAIL_REASONS.EMPTY_LOCAL);
  const problem = domainProblem(domain) ?? (strict ? firstStrictViolation(local, domain) : null);
  if (problem) return rejected(problem);
  return Object.freeze({ valid: true, address: normalizeEmail(address) });
}
