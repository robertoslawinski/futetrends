export const MARKET_RETENTION_DAYS = 7;
const retentionMs = MARKET_RETENTION_DAYS * 86_400_000;

// Archiving is a read policy: votes, results and ranking history stay intact.
export function marketListFilter(query = {}, user = null, now = new Date()) {
  const filter = {};
  if (!(user?.role === "admin" && query.includeArchived === "true")) {
    filter.deadline = { $gt: new Date(now.getTime() - retentionMs) };
  }
  if (query.status === "open") {
    filter.status = "open";
    filter.deadline = { ...filter.deadline, $gt: now };
  } else if (query.status === "closed") {
    filter.status = { $in: ["open", "closed"] };
    filter.deadline = { ...filter.deadline, $lte: now };
  } else if (query.status === "resolved") {
    filter.status = "resolved";
  }
  if (typeof query.category === "string" && query.category) filter.category = query.category;
  return filter;
}

export function effectiveMarketStatus(prediction, now = new Date()) {
  return prediction.status === "open" && new Date(prediction.deadline) <= now
    ? "closed"
    : prediction.status;
}
