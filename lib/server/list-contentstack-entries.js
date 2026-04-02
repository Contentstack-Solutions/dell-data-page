import "server-only";

import { getContentstackConfig, isContentstackConfigured } from "@/lib/server/contentstack";

/** Contentstack Management API hosts by stack region code. */
const REGION_API_HOST = {
  NA: "api.contentstack.io",
  EU: "eu-api.contentstack.io",
  "AZURE_NA": "azure-na-api.contentstack.com",
  "AZURE_EU": "azure-eu-api.contentstack.com",
  "GCP_NA": "gcp-na-api.contentstack.io",
  "GCP_EU": "gcp-eu-api.contentstack.io",
};

/**
 * Lists entries for a content type (Management API), paginated.
 * @param {string} contentTypeUid e.g. "platform"
 * @param {{ page?: number, pageSize?: number }} opts page is 1-based
 * @returns {Promise<{ entries: Array<Record<string, unknown>>, total: number }>}
 */
export async function listContentstackEntries(contentTypeUid, opts = {}) {
  if (!isContentstackConfigured()) {
    const err = new Error("CONTENTSTACK_NOT_CONFIGURED");
    err.code = "CONTENTSTACK_NOT_CONFIGURED";
    throw err;
  }

  const page = Math.max(1, Number(opts.page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(opts.pageSize) || 30));
  const skip = (page - 1) * pageSize;

  const { apiKey, managementToken, region, branchUid, locale } =
    getContentstackConfig();
  const host = REGION_API_HOST[region] ?? REGION_API_HOST.NA;

  const url = new URL(
    `https://${host}/v3/content_types/${encodeURIComponent(contentTypeUid)}/entries`,
  );
  url.searchParams.set("locale", locale || "en");
  url.searchParams.set("limit", String(pageSize));
  url.searchParams.set("skip", String(skip));
  url.searchParams.set("include_count", "true");

  const headers = {
    api_key: apiKey,
    authorization: managementToken,
  };
  if (branchUid) {
    headers.branch = branchUid;
  }

  const res = await fetch(url.toString(), { headers, cache: "no-store" });
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`Contentstack list failed: ${res.status} ${text}`);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  const entries = Array.isArray(data.entries) ? data.entries : [];
  /** Total count in stack for this query (when include_count is supported). */
  const total =
    typeof data.count === "number"
      ? data.count
      : entries.length + skip;

  return { entries, total };
}

/**
 * Best display label for a Contentstack entry in the picker.
 * @param {Record<string, unknown>} entry
 */
export function getEntryPickerLabel(entry) {
  if (!entry || typeof entry !== "object") return "—";
  const t = entry.title;
  if (typeof t === "string" && t.trim()) return t;
  const n = entry.name;
  if (typeof n === "string" && n.trim()) return n;
  const u = entry.uid;
  if (typeof u === "string") return u;
  return "—";
}
