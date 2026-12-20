const PARTICLE_PATTERN = /^(van|von|de|da|di|del|della|der|den|du|la|le|ten|ter)$/i;

function clean(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function splitWords(words) {
  let start = words.length - 1;
  while (start > 1 && PARTICLE_PATTERN.test(words[start - 1])) start -= 1;
  return { givenName: words.slice(0, start).join(" "), familyName: words.slice(start).join(" ") };
}

export function splitName(name) {
  const text = clean(name);
  const match = /^([^,]*),(.*)$/.exec(text);
  if (match) return { givenName: match[2].trim(), familyName: match[1].trim() };
  const words = text.split(" ").filter(Boolean);
  if (words.length < 2) return { givenName: text, familyName: "" };
  return splitWords(words);
}

export function joinName({ givenName, familyName }) {
  return [givenName, familyName].filter((part) => part !== "").join(" ");
}

export function withSplitName(record) {
  if (!Object.hasOwn(record, "name")) return record;
  const { name, ...others } = record;
  return { ...others, ...splitName(name) };
}
