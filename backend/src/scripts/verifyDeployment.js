import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
import { seasonMarkets } from "../data/seasonMarkets.js";
import { MARKET_RETENTION_DAYS } from "../marketVisibility.js";

const baseUrl = process.env.API_URL || "https://futetrends.onrender.com";
const expectedRevision = process.env.EXPECTED_REVISION;
assert.ok(expectedRevision, "EXPECTED_REVISION is required");
const end = Date.now() + 12 * 60_000;
let deployed = false;
while (Date.now() < end) {
  try {
    const response = await fetch(`${baseUrl}/health`, { signal: AbortSignal.timeout(30_000), cache: "no-store" });
    const health = await response.json();
    if (response.ok && health.ok && health.revision === expectedRevision) {
      assert.equal(health.marketRetentionDays, MARKET_RETENTION_DAYS);
      deployed = true;
      break;
    }
  } catch {
    // Cold starts and the brief switchover between revisions can interrupt requests.
  }
  console.log("Waiting for the tested revision to become live...");
  await setTimeout(20_000);
}
assert.ok(deployed, "Render did not publish the expected revision within 12 minutes");
const response = await fetch(`${baseUrl}/api/predictions`, { signal: AbortSignal.timeout(30_000), cache: "no-store" });
assert.ok(response.ok, `Markets API returned HTTP ${response.status}`);
const { predictions } = await response.json();
assert.ok(Array.isArray(predictions), "Markets API must return predictions");
const now = Date.now();
const cutoff = now - MARKET_RETENTION_DAYS * 86_400_000;
assert.ok(predictions.every((market) => Date.parse(market.deadline) > cutoff), "Public API includes archived markets");
for (const market of seasonMarkets.filter((item) => Date.parse(item.deadline) > now)) {
  assert.ok(predictions.some((item) => item.title === market.title), `Missing weekly market: ${market.title}`);
}
console.log(`Production verified: revision ${expectedRevision}, ${predictions.length} visible markets, ${MARKET_RETENTION_DAYS}-day retention.`);
