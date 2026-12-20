import { createHash } from "node:crypto";
import { validateEmail } from "../validation/email.mjs";
import { checkPassword } from "../validation/password.mjs";
import { SignupError } from "./errors.mjs";

const DISPLAY_NAME_MAX = 60;

function hashPassword(password, salt) {
  return createHash("sha256").update(`${salt}:${password}`).digest("hex");
}

function publicUser(user) {
  const { passwordHash, ...visible } = user;
  return visible;
}

function cleanDisplayName(raw, email) {
  const name = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ") : "";
  if (name.length > DISPLAY_NAME_MAX) throw new SignupError("displayName", "too_long");
  return name || email.split("@")[0];
}

export function createSignupService({ users, mailer, clock, newId }) {
  function acceptedEmail(raw) {
    const result = validateEmail(raw, { strict: true });
    if (!result.valid) throw new SignupError("email", result.reason);
    if (users.findByEmail(result.address)) throw new SignupError("email", "taken");
    return result.address;
  }

  async function signUp(form) {
    const email = acceptedEmail(form?.email);
    const problem = checkPassword(form?.password, { email });
    if (problem) throw new SignupError("password", problem);
    const id = newId();
    const user = users.insert({
      id,
      email,
      displayName: cleanDisplayName(form.displayName, email),
      passwordHash: hashPassword(form.password, id),
      marketingOptIn: form.marketingOptIn === true,
      status: "pending",
      source: "form",
      createdAt: clock().toISOString()
    });
    await mailer.send({ to: email, template: "verify-email", data: { userId: id } });
    return publicUser(user);
  }

  async function signUpWithProvider(profile) {
    if (!profile?.emailVerified) throw new SignupError("email", "unverified");
    const email = acceptedEmail(profile.email);
    const id = newId();
    const user = users.insert({
      id,
      email,
      displayName: cleanDisplayName(profile.name, email),
      passwordHash: null,
      marketingOptIn: false,
      status: "active",
      source: profile.provider,
      createdAt: clock().toISOString()
    });
    await mailer.send({ to: email, template: "welcome", data: { userId: id } });
    return publicUser(user);
  }

  return Object.freeze({ signUp, signUpWithProvider });
}
