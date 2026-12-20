export const TEAMS = Object.freeze(["platform", "payments", "growth", "support"]);

const ID_PATTERN = /^u-\d+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/;
const MAX_NAME_LENGTH = 120;

export class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

export function cleanText(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function checkLength(field, text) {
  if (text.length > MAX_NAME_LENGTH) throw new ValidationError(field, `${field} is longer than ${MAX_NAME_LENGTH}`);
  return text;
}

const FIELD_RULES = Object.freeze({
  givenName: (value) => {
    const text = cleanText(value);
    if (text === "") throw new ValidationError("givenName", "givenName is required");
    return checkLength("givenName", text);
  },
  familyName: (value) => checkLength("familyName", cleanText(value)),
  email: (value) => {
    const email = cleanText(value).toLowerCase();
    if (!EMAIL_PATTERN.test(email)) throw new ValidationError("email", "email is invalid");
    return email;
  },
  team: (value) => {
    const team = value === undefined ? "support" : value;
    if (!TEAMS.includes(team)) throw new ValidationError("team", `team must be one of ${TEAMS.join(", ")}`);
    return team;
  }
});

export function createUser(input) {
  if (!input || typeof input !== "object") throw new ValidationError("user", "user must be an object");
  if (!ID_PATTERN.test(input.id ?? "")) throw new ValidationError("id", "id is invalid");
  const user = { id: input.id };
  for (const [field, rule] of Object.entries(FIELD_RULES)) user[field] = rule(input[field]);
  return Object.freeze(user);
}

export function updateUser(user, changes) {
  if (!changes || typeof changes !== "object") throw new ValidationError("user", "changes must be an object");
  for (const field of Object.keys(changes)) {
    if (!Object.hasOwn(FIELD_RULES, field)) throw new ValidationError(field, `${field} cannot change`);
  }
  return createUser({ ...user, ...changes });
}

export function idNumber(id) {
  return Number(id.slice(2));
}
