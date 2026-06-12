/**
 * Browser notification helper.
 * Falls back gracefully when the API is unavailable or permission is denied.
 */
export type NotifyOutcome = "granted" | "denied" | "unsupported";

export async function requestNotificationPermission(): Promise<NotifyOutcome> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  const perm = await Notification.requestPermission();
  return perm === "granted" ? "granted" : "denied";
}

export function showNotification(title: string, body: string): boolean {
  if (
    typeof window !== "undefined" &&
    "Notification" in window &&
    Notification.permission === "granted"
  ) {
    new Notification(title, { body });
    return true;
  }
  return false; // caller should show an in-app alert instead
}
