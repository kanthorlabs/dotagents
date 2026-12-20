import { legacyReconcileReport } from "../reconcile/legacy-report.mjs";

export function reconcileReport(rows, { limit } = {}) {
  return legacyReconcileReport(rows, { limit });
}
