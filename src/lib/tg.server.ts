// Telegram helpers — server only.
const enc = new TextEncoder();

async function hmac(key: Uint8Array, msg: string) {
  const k = await crypto.subtle.importKey("raw", key as unknown as ArrayBuffer, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");

export function botToken() {
  const t = process.env["TELEGRAM_BOT_TOKEN"];
  if (!t) throw new Error("TELEGRAM_BOT_TOKEN missing");
  return t;
}

export async function sha256Hex(s: string) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s))));
}

export type TgUser = { id: number; username?: string; first_name?: string; photo_url?: string };

export async function verifyInitData(initData: string): Promise<{ user: TgUser; startParam: string | undefined }> {
  const p = new URLSearchParams(initData);
  const hash = p.get("hash");
  if (!hash) throw new Error("unauthorized");
  p.delete("hash");
  const dcs = [...p.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join("\n");
  const secret = await hmac(enc.encode("WebAppData"), botToken());
  const calc = hex(await hmac(secret, dcs));
  if (calc !== hash) throw new Error("unauthorized");
  const authDate = Number(p.get("auth_date") || 0);
  if (Date.now() / 1000 - authDate > 7 * 86400) throw new Error("session expired");
  const user = JSON.parse(p.get("user") || "null") as TgUser | null;
  if (!user?.id) throw new Error("unauthorized");
  return { user, startParam: p.get("start_param") || undefined };
}

export async function tg<T = any>(method: string, body: Record<string, unknown>): Promise<{ ok: boolean; result?: T; error_code?: number; description?: string }> {
  const r = await fetch(`https://api.telegram.org/bot${botToken()}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return r.json();
}

let _botUsername: string | null = null;
export async function botUsername() {
  if (_botUsername) return _botUsername;
  const r = await tg<{ username: string }>("getMe", {});
  _botUsername = r.result?.username ?? "NotRigBot";
  return _botUsername;
}

export function appUrl() {
  return "https://project--2e61d1a4-478c-40e6-9c3d-56d3d504ccea-dev.lovable.app";
}
