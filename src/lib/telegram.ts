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
  if (!window.show_12231127) throw new Error("Ad not available right now, try again shortly");
  await window.show_12231127();
}

let autoAdsStarted = false;
/** Starts Monetag's automatic in-app interstitials once per app session, with gentle frequency limits. */
export async function startAutoAds(settings: Record<string, unknown>) {
  if (autoAdsStarted || typeof window === "undefined") return;
  autoAdsStarted = true;
  for (let i = 0; i < 40 && !window.show_12231127; i++) await new Promise((r) => setTimeout(r, 500));
  try { window.show_12231127?.({ type: "inApp", inAppSettings: settings }); } catch { /* ignore */ }
}

/** Shows an ad only if none was shown through this helper within `gapMs`; never blocks on ad errors. */
export async function maybeAd(key: string, gapMs: number): Promise<boolean> {
  const k = `ad-gap:${key}`;
  const last = Number(sessionStorage.getItem(k) || 0);
  if (Date.now() - last < gapMs) return false;
  try { await showAd(); sessionStorage.setItem(k, String(Date.now())); return true; } catch { return false; }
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

/** Stops Telegram from closing/minimizing the app on vertical swipes while a game is running. */
export function lockSwipes(on: boolean) {
  const wa = getWebApp();
  try { if (on) wa?.disableVerticalSwipes?.(); else wa?.enableVerticalSwipes?.(); } catch { /* old clients */ }
}
