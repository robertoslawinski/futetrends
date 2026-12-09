import test from "node:test";
import assert from "node:assert/strict";
import { marketListFilter, effectiveMarketStatus } from "./marketVisibility.js";

const now = new Date("2026-12-09T12:00:00Z");

test("public listings expire after seven days, including resolved markets", () => {
  const filter = marketListFilter({}, null, now);
  assert.equal(filter.deadline.$gt.toISOString(), "2026-12-02T12:00:00.000Z");
  assert.equal(marketListFilter({ status: "resolved" }, null, now).status, "resolved");
  assert.deepEqual(marketListFilter({ includeArchived: "true" }, null, now), filter);
  assert.deepEqual(marketListFilter({ includeArchived: "true" }, { role: "user" }, now), filter);
});

test("only admins can list the full archive, without affecting open deadlines", () => {
  assert.deepEqual(marketListFilter({ includeArchived: "true" }, { role: "admin" }, now), {});
  const filter = marketListFilter({ status: "open", includeArchived: "true" }, { role: "admin" }, now);
  assert.equal(filter.status, "open");
  assert.equal(filter.deadline.$gt, now);
});

test("closed listings include expired open records but exclude resolved results", () => {
  const filter = marketListFilter({ status: "closed", category: "Copa do Brasil 2026" }, null, now);
  assert.deepEqual(filter.status, { $in: ["open", "closed"] });
  assert.equal(filter.deadline.$lte, now);
  assert.equal(filter.deadline.$gt.toISOString(), "2026-12-02T12:00:00.000Z");
  assert.equal(filter.category, "Copa do Brasil 2026");
});

test("deadline closes a market exactly at the boundary without overwriting results", () => {
  const market = { status: "open", deadline: now.toISOString() };
  assert.equal(effectiveMarketStatus(market, now), "closed");
  assert.equal(effectiveMarketStatus(market, new Date(now.getTime() - 1)), "open");
  assert.equal(market.status, "open");
  assert.equal(effectiveMarketStatus({ ...market, status: "resolved" }, now), "resolved");
});
