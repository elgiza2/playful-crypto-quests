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

/* Telegram BackButton: a stack so nested screens override the page-level handler. */
import { useEffect as _useEffect } from "react";
const backStack: Array<() => void> = [];
function syncBack() {
  const bb = getWebApp()?.BackButton;
  if (!bb) return;
  bb.offClick(onBack);
  if (backStack.length) { bb.onClick(onBack); bb.show(); } else bb.hide();
}
function onBack() { backStack[backStack.length - 1]?.(); }
export function useTelegramBack(handler: (() => void) | null) {
  _useEffect(() => {
    if (!handler) return;
    backStack.push(handler); syncBack();
    return () => { const i = backStack.lastIndexOf(handler); if (i >= 0) backStack.splice(i, 1); syncBack(); };
  }, [handler]);
}
