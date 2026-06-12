import { NextResponse } from "next/server";
import type { ReleaseStatusResult } from "@/types";

/**
 * Server-side release status endpoint with a safe cache + rate limit.
 *
 * Reality rules enforced here:
 *  - status is NEVER "RELEASED" unless a verified official source sets it.
 *  - In demo mode the sourceType is explicitly "DEMO".
 *  - The cache prevents high-frequency scraping of any future upstream source.
 *
 * To connect a real integration later, implement checkOfficialResultStatus()
 * and checkNewsMentions() below against an authorised official API or a
 * polite server-side monitor (>= 15 min interval).
 */

// Next.js must never statically prerender this route — status is live data.
export const dynamic = "force-dynamic";

const CACHE_TTL_MS = 60_000; // serve cached status if checked within the last 60s
let cache: { result: ReleaseStatusResult; at: number } | null = null;

async function checkOfficialResultStatus(): Promise<ReleaseStatusResult> {
  // FUTURE: call the authorised Department of Examinations source here.
  // Until an official integration exists, the only honest answer is a
  // demo-labelled NOT_RELEASED status.
  return {
    status: "NOT_RELEASED",
    sourceType: "DEMO",
    confidence: "Unverified",
    lastChecked: new Date().toISOString(),
    message:
      "Demo monitor: no authorised official integration is connected. Results are treated as not released.",
    newsExpectation: "mid-June 2026 (news reports — expectation only)",
    cached: false,
  };
}

async function checkNewsMentions(): Promise<{ expectation: string }> {
  // FUTURE: poll a curated, trusted news feed server-side (rate-limited).
  return { expectation: "mid-June 2026 (news reports — expectation only)" };
}

async function updateReleaseStatus(): Promise<ReleaseStatusResult> {
  const [official, news] = await Promise.all([
    checkOfficialResultStatus(),
    checkNewsMentions(),
  ]);
  const result: ReleaseStatusResult = {
    ...official,
    newsExpectation: news.expectation,
  };
  cache = { result, at: Date.now() };
  return result;
}

export async function GET() {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) {
    return NextResponse.json({ ...cache.result, cached: true });
  }
  const result = await updateReleaseStatus();
  return NextResponse.json(result);
}
