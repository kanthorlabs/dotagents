export const KINDS = Object.freeze({
  charge: { label: "Charge", credit: false },
  fee: { label: "Fee", credit: false },
  payment: { label: "Payment", credit: true },
  refund: { label: "Refund", credit: false }
});

export function isCredit(kind) {
  return KINDS[kind]?.credit === true;
}

export function labelOf(kind) {
  return KINDS[kind]?.label ?? kind;
}
