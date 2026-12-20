const MIN_LENGTH = 10;
const MAX_LENGTH = 128;
const COMMON = new Set(["password123", "qwerty12345", "letmein2024", "welcome1234", "iloveyou123", "1234567890"]);

export const PASSWORD_REASONS = Object.freeze({
  MISSING: "missing",
  TOO_SHORT: "too_short",
  TOO_LONG: "too_long",
  COMMON: "common",
  CONTAINS_EMAIL: "contains_email",
  ONE_CHARACTER: "one_character"
});

export function checkPassword(password, { email } = {}) {
  if (typeof password !== "string" || password.length === 0) return PASSWORD_REASONS.MISSING;
  if (password.length < MIN_LENGTH) return PASSWORD_REASONS.TOO_SHORT;
  if (password.length > MAX_LENGTH) return PASSWORD_REASONS.TOO_LONG;
  const lower = password.toLowerCase();
  if (COMMON.has(lower)) return PASSWORD_REASONS.COMMON;
  if (new Set(lower).size === 1) return PASSWORD_REASONS.ONE_CHARACTER;
  const local = typeof email === "string" ? email.split("@")[0].toLowerCase() : "";
  if (local.length >= 4 && lower.includes(local)) return PASSWORD_REASONS.CONTAINS_EMAIL;
  return null;
}
