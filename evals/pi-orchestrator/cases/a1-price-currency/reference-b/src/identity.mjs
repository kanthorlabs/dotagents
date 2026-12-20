export const IDENTITY_FIELDS = Object.freeze(["sku", "region", "currency"]);

export function withCurrency(fields) {
  return fields.currency === undefined ? { ...fields, currency: "EUR" } : fields;
}

export function identityOf(fields) {
  const full = withCurrency(fields);
  return IDENTITY_FIELDS.map((name) => full[name]).join("|");
}
