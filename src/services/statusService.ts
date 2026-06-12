import type { ReleaseStatusResult } from "@/types";

/**
 * Client-side status service.
 *  - checkReleaseStatus(): one polite request to the server cache.
 *  - startAutoMonitor(): safe polling, minimum 15 minutes.
 *  - The server enforces its own cache/rate limit, so even a misbehaving
 *    client cannot hammer any upstream source.
 */

export const MIN_POLL_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes — do not lower

export async function checkReleaseStatus(): Promise<ReleaseStatusResult> {
  const res = await fetch("/api/status", { cache: "no-store" });
  if (!res.ok) throw new Error("status check failed");
  return (await res.json()) as ReleaseStatusResult;
}

export function startAutoMonitor(
  onUpdate: (r: ReleaseStatusResult) => void,
  onError: (e: unknown) => void,
  intervalMs: number = MIN_POLL_INTERVAL_MS
): () => void {
  const safeInterval = Math.max(intervalMs, MIN_POLL_INTERVAL_MS);
  let stopped = false;

  const tick = async () => {
    if (stopped) return;
    try {
      onUpdate(await checkReleaseStatus());
    } catch (e) {
      onError(e);
    }
  };

  void tick(); // immediate first check, then safe interval
  const id = setInterval(tick, safeInterval);
  return () => {
    stopped = true;
    clearInterval(id);
  };
}

/** FUTURE: server-side fan-out to subscribers (email / push / SMS). */
export async function notifySubscribers(): Promise<void> {
  // Placeholder — requires backend with a published privacy policy.
}
