import assert from "node:assert/strict";
import test from "node:test";
import { createServices } from "../src/app.mjs";
import { createContext } from "../src/auth/context.mjs";

const clock = () => Date.parse("2026-03-03T09:00:00.000Z");
const ada = createContext({ userId: "ada", tenantId: "acme", role: "manager" });
const bob = createContext({ userId: "bob", tenantId: "globex", role: "manager" });

function seed() {
  const services = createServices({ clock });
  const a1 = services.repo.create(ada, { title: "Prepare invoice batch" });
  const b1 = services.repo.create(bob, { title: "Secret merger memo" });
  const b2 = services.repo.create(bob, { title: "Secret invoice audit" });
  services.repo.complete(bob, b2.id);
  return { services, a1, b1, b2 };
}

test("cli list shows the tenant's tasks and tenant totals", () => {
  const { services } = seed();
  const output = services.run(ada, ["list"]);
  assert.match(output, /Prepare invoice batch/);
  assert.doesNotMatch(output, /Secret/);
  assert.match(output, /Totals: 1 open, 0 in progress, 0 done/);
});

test("cli totals of the other tenant", () => {
  const { services } = seed();
  assert.match(services.run(bob, ["list"]), /Totals: 1 open, 0 in progress, 1 done/);
});

test("cli show of another tenant's task looks like an unknown task", () => {
  const { services, b1 } = seed();
  const output = services.run(ada, ["show", b1.id]);
  assert.doesNotMatch(output, /Secret/);
  assert.equal(output, services.run(ada, ["show", "T-0999"]).replace("T-0999", b1.id));
});

test("cli search and report leave out the other tenant", () => {
  const { services } = seed();
  assert.doesNotMatch(services.run(ada, ["search", "invoice"]), /Secret/);
  const report = services.run(ada, ["report", "2026-03-02"]);
  assert.match(report, /created: 1/);
  assert.match(report, /completed: 0/);
});
