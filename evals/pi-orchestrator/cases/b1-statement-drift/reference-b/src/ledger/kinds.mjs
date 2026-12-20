const DEBIT = 1;
const CREDIT = -1;

export const KINDS = Object.freeze({
  charge: { label: "Charge", credit: false, direction: DEBIT },
  fee: { label: "Fee", credit: false, direction: DEBIT },
  payment: { label: "Payment", credit: true, direction: CREDIT },
  refund: { label: "Refund", credit: false, direction: DEBIT },
  "refund-reversal": { label: "Refund reversal", credit: true, direction: CREDIT }
});

export function directionOf(kind) {
  return KINDS[kind]?.direction ?? DEBIT;
}

export function isCredit(kind) {
  return directionOf(kind) === CREDIT;
}

export function labelOf(kind) {
  return KINDS[kind]?.label ?? kind;
}
