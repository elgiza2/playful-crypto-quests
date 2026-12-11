// Browser-only Telegram WebApp + AdsGram interstitial helpers.
declare global {
  interface Window {
    Telegram?: { WebApp: any };
    Adsgram?: { init: (options: { blockId: string }) => { show: () => Promise<{ done: boolean }> } };
  }
}

const ADSGRAM_BLOCK_ID = "int-64014";
let adController: ReturnType<NonNullable<Window["Adsgram"]>["init"]> | null = null;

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

/** Shows AdsGram's interstitial. This format must never be used to grant an ad-view reward. */
export async function showAd(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  for (let i = 0; i < 40 && !window.Adsgram; i++) await new Promise((r) => setTimeout(r, 150));
  if (!window.Adsgram) return false;
  try {
    adController ??= window.Adsgram.init({ blockId: ADSGRAM_BLOCK_ID });
    const result = await adController.show();
    return result.done === true;
  } catch {
    return false;
  }
}

/** Shows an ad only if none was shown through this helper within `gapMs`; never blocks on ad errors. */
export async function maybeAd(key: string, gapMs: number): Promise<boolean> {
  const k = `ad-gap:${key}`;
  const last = Number(sessionStorage.getItem(k) || 0);
  if (Date.now() - last < gapMs) return false;
  const shown = await showAd();
  if (shown) sessionStorage.setItem(k, String(Date.now()));
  return shown;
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
