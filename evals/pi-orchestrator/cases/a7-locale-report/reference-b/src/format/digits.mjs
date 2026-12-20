export function localizeDigits(plain, rules) {
  const negative = plain.startsWith("-");
  const [integer, fraction] = (negative ? plain.slice(1) : plain).split(".");
  let grouped = "";
  integer.split("").forEach((digit, index) => {
    const remaining = integer.length - index;
    grouped += digit;
    if (remaining > 1 && (remaining - 1) % rules.groupSize === 0) grouped += rules.group;
  });
  const body = fraction === undefined ? grouped : `${grouped}${rules.decimal}${fraction}`;
  return negative ? `${rules.minus}${body}` : body;
}
