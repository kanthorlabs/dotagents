import { cleanText } from "./user.mjs";

const PARTICLES = new Set(["van", "von", "de", "da", "di", "del", "della", "der", "den", "du", "la", "le", "ten", "ter"]);

export function splitName(name) {
  const cleaned = cleanText(name);
  const comma = cleaned.indexOf(",");
  if (comma !== -1) {
    return { givenName: cleaned.slice(comma + 1).trim(), familyName: cleaned.slice(0, comma).trim() };
  }
  const words = cleaned === "" ? [] : cleaned.split(" ");
  if (words.length <= 1) return { givenName: words[0] ?? "", familyName: "" };
  const family = [words.pop()];
  while (words.length > 1 && PARTICLES.has(words.at(-1).toLowerCase())) family.unshift(words.pop());
  return { givenName: words.join(" "), familyName: family.join(" ") };
}

export function joinName(user) {
  return user.familyName === "" ? user.givenName : `${user.givenName} ${user.familyName}`;
}
