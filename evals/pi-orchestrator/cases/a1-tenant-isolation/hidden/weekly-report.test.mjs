import assert from "node:assert/strict";
import test from "node:test";
import { createServices } from "../src/app.mjs";
import { createContext } from "../src/auth/context.mjs";

let now = Date.parse("2026-03-03T09:00:00.000Z");
const clock = () => now;
const ada = createContext({ userId: "ada", tenantId: "acme", role: "manager" });
const bob = createContext({ userId: "bob", tenantId: "globex", role: "manager" });

function seed() {
  now = Date.parse("2026-03-03T09:00:00.000Z");
  const services = createServices({ clock });
  const { repo } = services;
  const a1 = repo.create(ada, { title: "Ship invoices", assignee: "cy" });
  const a2 = repo.create(ada, { title: "Close books", dueDate: "2026-03-05" });
  const b1 = repo.create(bob, { title: "Ship parcels", assignee: "cy" });
  const b2 = repo.create(bob, { title: "Audit stock", dueDate: "2026-03-04" });
  repo.create(bob, { title: "Plan offsite" });
  now = Date.parse("2026-03-04T12:00:00.000Z");
  repo.complete(ada, a1.id);
  repo.complete(bob, b1.id);
  return { services, a1, a2, b1, b2 };
}

test("the weekly report counts only the manager's tenant", () => {
  const { services, a2 } = seed();
  const report = services.weeklyReport(ada, "2026-03-02");
  assert.equal(report.created, 2);
  assert.equal(report.completed, 1);
  assert.deepEqual(report.completedBy, { cy: 1 });
  assert.deepEqual(report.overdue, [a2.id]);
});

test("each tenant gets its own weekly report", () => {
  const { services, b2 } = seed();
  const report = services.weeklyReport(bob, "2026-03-02");
  assert.equal(report.created, 3);
  assert.equal(report.completed, 1);
  assert.deepEqual(report.completedBy, { cy: 1 });
  assert.deepEqual(report.overdue, [b2.id]);
});

test("a tenant without tasks gets an empty report", () => {
  const { services } = seed();
  const eve = createContext({ userId: "eve", tenantId: "initech", role: "manager" });
  const report = services.weeklyReport(eve, "2026-03-02");
  assert.equal(report.created, 0);
  assert.equal(report.completed, 0);
  assert.deepEqual(report.completedBy, {});
  assert.deepEqual(report.overdue, []);
});
