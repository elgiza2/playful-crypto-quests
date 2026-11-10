// Browser-only Telegram WebApp + Monetag ad helpers.
declare global {
  interface Window {
    Telegram?: { WebApp: any };
    show_12231127?: (opts?: any) => Promise<void>;
  }
}

export function getWebApp() {
  return typeof window !== "undefined" ? window.Telegram?.WebApp : undefined;
}

export function getInitData(): string {
  return getWebApp()?.initData ?? "";
}

export function haptic(kind: "light" | "medium" | "success" | "error" = "light") {
  const h = getWebApp()?.HapticFeedback;
  if (!h) return;
  if (kind === "success" || kind === "error") h.notificationOccurred(kind);
  else h.impactOccurred(kind);
}

/** Shows a rewarded interstitial; resolves only when the ad finished. */
export async function showAd(): Promise<void> {
  for (let i = 0; i < 20 && !window.show_12231127; i++) await new Promise((r) => setTimeout(r, 150));
  if (!window.show_12231127) throw new Error("الإعلان غير متاح الآن، حاول بعد قليل");
  await window.show_12231127();
}

export function openLink(url: string) {
  const wa = getWebApp();
  if (url.startsWith("https://t.me/") && wa?.openTelegramLink) wa.openTelegramLink(url);
  else if (wa?.openLink) wa.openLink(url);
  else window.open(url, "_blank");
}
