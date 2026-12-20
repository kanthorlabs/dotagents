export function slugify(text, options = {}) {
  let slug = text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  slug = slug.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (typeof options.maxLength === "number") slug = slug.slice(0, options.maxLength).replace(/-+$/, "");
  return slug || "n-a";
}
