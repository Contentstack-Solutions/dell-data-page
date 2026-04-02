import { NextResponse } from "next/server";
import {
  getEntryPickerLabel,
  listContentstackEntries,
} from "@/lib/server/list-contentstack-entries";
import { isContentstackConfigured } from "@/lib/server/contentstack";

const ALLOWED_CONTENT_TYPES = new Set(["product_line", "category", "platform"]);

/**
 * GET /api/contentstack/entries?contentTypeUid=platform&page=1&pageSize=30
 * Server-only; uses Management API. Whitelisted content types for Offer references.
 */
export async function GET(request) {
  if (!isContentstackConfigured()) {
    return NextResponse.json(
      { error: "Contentstack is not configured" },
      { status: 503 },
    );
  }

  const { searchParams } = new URL(request.url);
  const contentTypeUid = searchParams.get("contentTypeUid")?.trim() ?? "";
  if (!contentTypeUid || !ALLOWED_CONTENT_TYPES.has(contentTypeUid)) {
    return NextResponse.json(
      { error: "Invalid or forbidden contentTypeUid" },
      { status: 400 },
    );
  }

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, Number(searchParams.get("pageSize")) || 30),
  );

  try {
    const { entries, total } = await listContentstackEntries(contentTypeUid, {
      page,
      pageSize,
    });

    const rows = entries.map((entry) => ({
      uid: entry.uid,
      label: getEntryPickerLabel(entry),
      locale: entry.locale,
    }));

    return NextResponse.json({
      contentTypeUid,
      page,
      pageSize,
      total,
      entries: rows,
    });
  } catch (e) {
    console.error("[api/contentstack/entries]", e);
    return NextResponse.json(
      { error: e?.message ?? "Failed to list entries" },
      { status: 502 },
    );
  }
}
