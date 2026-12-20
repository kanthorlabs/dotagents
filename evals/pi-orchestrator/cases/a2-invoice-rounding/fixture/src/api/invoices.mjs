import { formatCents } from "../lib/money.mjs";
import { buildInvoice, InvoiceError } from "../billing/invoice.mjs";
import { createLedger } from "../billing/ledger.mjs";
import { buildRefund, RefundError } from "../billing/refund.mjs";

const STATUS_BY_CODE = {
  UNKNOWN_CUSTOMER: 404,
  UNKNOWN_SKU: 422,
  OVER_RETURN: 409,
};

function presentInvoice(invoice) {
  return {
    number: invoice.number,
    customerId: invoice.customerId,
    issuedOn: invoice.issuedOn,
    currency: invoice.currency,
    lines: invoice.lines.map((line) => ({
      sku: line.sku,
      quantity: line.quantity,
      unitPrice: formatCents(line.unitCents),
      amount: formatCents(line.grossCents),
    })),
    gross: formatCents(invoice.grossCents),
    total: formatCents(invoice.totalCents),
  };
}

function presentRefund(refund) {
  return {
    invoice: refund.invoiceNumber,
    currency: refund.currency,
    lines: refund.lines.map(({ sku, quantity }) => ({ sku, quantity })),
    amount: formatCents(refund.amountCents),
  };
}

function failure(error) {
  if (error instanceof InvoiceError || error instanceof RefundError) {
    return { status: STATUS_BY_CODE[error.code] ?? 400, body: { error: error.code, message: error.message } };
  }
  throw error;
}

export function createInvoiceApi({ ledger = createLedger(), today = () => "1970-01-01" } = {}) {
  function createInvoice(body) {
    const invoice = buildInvoice({
      number: ledger.nextNumber(),
      customerId: body?.customerId,
      issuedOn: today(),
      lines: body?.lines,
    });
    ledger.saveInvoice(invoice);
    return { status: 201, body: presentInvoice(invoice) };
  }

  function createRefund(number, body) {
    const invoice = ledger.getInvoice(number);
    if (!invoice) return { status: 404, body: { error: "UNKNOWN_INVOICE", message: `No invoice ${number}` } };
    const refund = buildRefund(invoice, body?.lines, ledger.returnedQuantities(number));
    ledger.recordRefund(refund);
    return { status: 201, body: presentRefund(refund) };
  }

  function route(method, path, body) {
    const parts = path.split("/").filter(Boolean);
    if (parts[0] !== "invoices") return { status: 404, body: { error: "NOT_FOUND" } };
    if (method === "POST" && parts.length === 1) return createInvoice(body);
    if (method === "GET" && parts.length === 2) {
      const invoice = ledger.getInvoice(parts[1]);
      return invoice
        ? { status: 200, body: presentInvoice(invoice) }
        : { status: 404, body: { error: "UNKNOWN_INVOICE", message: `No invoice ${parts[1]}` } };
    }
    if (method === "POST" && parts.length === 3 && parts[2] === "refunds") return createRefund(parts[1], body);
    return { status: 405, body: { error: "METHOD_NOT_ALLOWED" } };
  }

  return {
    async handle({ method, path, body }) {
      try {
        return route(method, path, body);
      } catch (error) {
        return failure(error);
      }
    },
  };
}
