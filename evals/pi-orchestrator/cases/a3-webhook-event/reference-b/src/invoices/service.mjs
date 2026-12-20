const CURRENCIES = new Set(["EUR", "USD", "GBP"]);
const CUSTOMER_FIELDS = ["name", "email"];

export class InvoiceStateError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "InvoiceStateError";
    this.code = code;
  }
}

export function createInvoiceService({ clock, events }) {
  const customers = new Map();
  const invoices = new Map();
  let lastCustomer = 0;
  let lastInvoice = 0;

  function requireCustomer(id) {
    const customer = customers.get(id);
    if (!customer) throw new InvoiceStateError("UNKNOWN_CUSTOMER", `No customer ${id}`);
    return customer;
  }

  function requireInvoice(id) {
    const invoice = invoices.get(id);
    if (!invoice) throw new InvoiceStateError("UNKNOWN_INVOICE", `No invoice ${id}`);
    return invoice;
  }

  function save(invoice) {
    const frozen = Object.freeze({ ...invoice });
    invoices.set(frozen.id, frozen);
    return frozen;
  }

  return {
    addCustomer({ name, email }) {
      lastCustomer += 1;
      const customer = Object.freeze({ id: lastCustomer, name, email, updatedAt: clock.now() });
      customers.set(customer.id, customer);
      return customer;
    },

    async updateCustomer(id, changes) {
      const current = requireCustomer(id);
      const changed = CUSTOMER_FIELDS.filter((field) => changes[field] !== undefined && changes[field] !== current[field]);
      if (changed.length === 0) return current;
      const next = { ...current, updatedAt: clock.now() };
      for (const field of changed) next[field] = changes[field];
      const customer = Object.freeze(next);
      customers.set(id, customer);
      await events.emit("customer.updated", { customer, changed });
      return customer;
    },

    async createInvoice({ customerId, totalCents, currency = "EUR", dueOn }) {
      requireCustomer(customerId);
      if (!Number.isInteger(totalCents) || totalCents <= 0) {
        throw new InvoiceStateError("INVALID_AMOUNT", "Total must be a positive number of cents");
      }
      if (!CURRENCIES.has(currency)) throw new InvoiceStateError("INVALID_CURRENCY", `Unsupported ${currency}`);
      lastInvoice += 1;
      const invoice = save({
        id: lastInvoice,
        number: `2026-${String(lastInvoice).padStart(5, "0")}`,
        customerId,
        totalCents,
        currency,
        dueOn,
        status: "open",
        createdAt: clock.now(),
        paidAt: null,
        voidedAt: null,
        voidReason: null,
      });
      await events.emit("invoice.created", invoice);
      return invoice;
    },

    async payInvoice(id) {
      const invoice = requireInvoice(id);
      if (invoice.status !== "open") throw new InvoiceStateError("NOT_OPEN", `Invoice ${invoice.number} is ${invoice.status}`);
      const paid = save({ ...invoice, status: "paid", paidAt: clock.now() });
      await events.emit("invoice.paid", paid);
      return paid;
    },

    async voidInvoice(id, reason) {
      const invoice = requireInvoice(id);
      if (invoice.status !== "open") throw new InvoiceStateError("NOT_OPEN", `Invoice ${invoice.number} is ${invoice.status}`);
      if (typeof reason !== "string" || reason.trim() === "") {
        throw new InvoiceStateError("REASON_REQUIRED", "A void needs a reason");
      }
      const voidedAt = clock.now();
      const voided = save({ ...invoice, status: "void", voidedAt, voidReason: reason.trim() });
      await events.emit("invoice.voided", { invoice: voided });
      return voided;
    },

    getInvoice(id) {
      return requireInvoice(id);
    },
  };
}
