export const KINDS = Object.freeze({
  charge: { label: "Charge", credit: false },
  fee: { label: "Fee", credit: false },
  payment: { label: "Payment", credit: true },
  refund: { label: "Refund", credit: false },
  "refund-reversal": { label: "Refund reversal", credit: true }
});

export function isCredit(kind) {
  return KINDS[kind]?.credit === true;
}

export function labelOf(kind) {
  return KINDS[kind]?.label ?? kind;
}
