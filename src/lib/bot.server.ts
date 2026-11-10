import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { tg, appUrl, botUsername, type TgUser } from "./tg.server";
import { OWNER_USERNAMES, REF_BONUS, fmt, NOT_JETTON } from "./economy";

const db = supabaseAdmin;
/* Custom emoji (packs Des_Ch_9722f_by_TgEmodziBot + TgAndroidIcons). Falls back to the plain emoji when unsupported. */
const CE: Record<string, string> = {
  "🚀": "6021717412267693268", "💰": "6021669136835286384", "👑": "6021566418397435020", "✅": "6021678242165952942",
  "🎁": "6032937473162614352", "📰": "5886506997066502636", "👤": "5771887475421090729", "⭐️": "6021614406067035634",
  "▶️": "6021808207876330558", "🟢": "6021796787558290441", "📊": "5877485980901971030", "💫": "6021599511120450158",
  "🔗": "5877465816030515018",
};
const e = (ch: string) => (CE[ch] ? `<tg-emoji emoji-id="${CE[ch]}">${ch}</tg-emoji>` : ch);
const btn = (text: string, ch: string, extra: Record<string, unknown>, style: "primary" | "success" | "danger") =>
  ({ text, style, ...(CE[ch] ? { icon_custom_emoji_id: CE[ch] } : {}), ...extra });
export const COMMUNITY_URL = "https://t.me/shroaioo";
export const COMMUNITY_CHAT = "@shroaioo";

const esc = (s: string) => s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]!);

/** Upserts a Telegram user; credits the inviter once on first creation. */
export async function ensureUser(u: TgUser, refParam?: string, fromBot = false) {
  const { data: existing } = await db.from("users").select("*").eq("tg_id", u.id).maybeSingle();
  if (existing) {
    const patch: any = { username: u.username ?? null, first_name: u.first_name ?? null, last_seen: new Date().toISOString() };
    if (u.photo_url) patch.photo_url = u.photo_url;
    if (fromBot) { patch.started_bot = true; patch.blocked = false; }
    const { data } = await db.from("users").update(patch).eq("tg_id", u.id).select("*").single();
    return data!;
  }
  let referrer: number | null = null;
  const m = refParam?.match(/^r(\d+)$/);
  if (m && Number(m[1]) !== u.id) {
    const { data: r } = await db.from("users").select("tg_id").eq("tg_id", Number(m[1])).maybeSingle();
    if (r) referrer = r.tg_id;
  }
  const { data, error } = await db.from("users").insert({
    tg_id: u.id, username: u.username ?? null, first_name: u.first_name ?? null, photo_url: u.photo_url ?? null,
    referrer_id: referrer, started_bot: fromBot,
  }).select("*").single();
  if (error) {
    const { data: again } = await db.from("users").select("*").eq("tg_id", u.id).single();
    return again!;
  }
  if (referrer) {
    const { data: ref } = await db.from("users").select("ref_count, ref_earned, balance").eq("tg_id", referrer).single();
    if (ref) {
      await db.from("users").update({
        ref_count: ref.ref_count + 1, ref_earned: Number(ref.ref_earned) + REF_BONUS, balance: Number(ref.balance) + REF_BONUS,
      }).eq("tg_id", referrer);
      await tg("sendMessage", {
        chat_id: referrer, parse_mode: "HTML",
        text: `<b>${e("💫")} A new friend joined with your link!</b>\n\n<b>${esc(u.first_name ?? "Friend")}</b> just started mining\n<b>+${REF_BONUS} NOT</b> added to your balance`,
      }).catch(() => {});
    }
  }
  return data!;
}

export async function notifyWithdrawal(id: string, user: { tg_id: number; first_name: string | null; username: string | null }, amount: number, address: string) {
  const ids = await ownerChatIds();
  const text = `<b>New withdrawal request</b>\n\nUser: <b>${esc(user.first_name ?? "")}</b> ${user.username ? "@" + esc(user.username) : ""} (${user.tg_id})\nAmount: <b>${amount} NOT</b>\nAddress: <code>${address}</code>\n\n<b>Approve to send it automatically.</b>`;
  const reply_markup = { inline_keyboard: [[btn("Approve & send", "✅", { callback_data: `wd:ok:${id}` }, "success"), btn("Reject", "❌", { callback_data: `wd:no:${id}` }, "danger")]] };
  for (const chat_id of ids) await tg("sendMessage", { chat_id, parse_mode: "HTML", text, reply_markup }).catch(() => {});
}

async function ownerChatIds() {
  const { data: extra } = await db.from("admins").select("username").eq("role", "owner");
  const names = [...OWNER_USERNAMES, ...(extra ?? []).map((a) => a.username)];
  const { data } = await db.from("users").select("tg_id, username").in("username", names);
  // username match is case-sensitive in SQL; also try a case-insensitive pass
  const { data: ci } = await db.from("users").select("tg_id, username").or(names.map((n) => `username.ilike.${n}`).join(","));
  return [...new Set([...(data ?? []), ...(ci ?? [])].map((u) => u.tg_id))];
}

export async function notifyOwners(html: string) {
  const ids = await ownerChatIds();
  await Promise.all(ids.map((id) => tg("sendMessage", { chat_id: id, text: html, parse_mode: "HTML" }).catch(() => {})));
}

function mainKeyboard(refLink?: string) {
  const rows: any[] = [
    [btn("Start Mining", "🚀", { web_app: { url: appUrl() } }, "primary")],
    [btn("Tasks & Rewards", "🎁", { web_app: { url: `${appUrl()}/tasks` } }, "success"), btn("Games", "⭐️", { web_app: { url: `${appUrl()}/games` } }, "danger")],
    [btn("News Community", "📰", { url: COMMUNITY_URL }, "primary")],
  ];
  if (refLink) rows.push([btn("Invite Friends & Earn", "👤", { url: `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent("⛏️ Mine Notcoin (NOT) for free with me!")}` }, "success")]);
  return { inline_keyboard: rows };
}

async function claimGift(giftId: string, userId: number) {
  const { data: g } = await db.from("gifts").select("*").eq("id", giftId).maybeSingle();
  if (!g || g.user_id !== userId) return { ok: false, msg: "Gift not available" };
  if (g.claimed) return { ok: false, msg: "Gift already claimed ✅" };
  const { data: upd } = await db.from("gifts").update({ claimed: true, claimed_at: new Date().toISOString() }).eq("id", giftId).eq("claimed", false).select("id");
  if (!upd?.length) return { ok: false, msg: "Gift already claimed ✅" };
  await db.rpc("add_balance", { _uid: userId, _amount: g.amount });
  return { ok: true, msg: `+${fmt(Number(g.amount))} NOT added to your balance 🎉`, amount: Number(g.amount) };
}

export async function handleUpdate(update: any) {
  if (update.message?.text && update.message.chat?.type === "private") {
    const msg = update.message;
    const text: string = msg.text;
    if (text.startsWith("/start")) {
      const param = text.split(" ")[1];
      const user = await ensureUser(msg.from, param, true);
      const bot = await botUsername();
      const refLink = `https://t.me/${bot}?startapp=r${user.tg_id}`;
      await tg("sendMessage", {
        chat_id: msg.chat.id, parse_mode: "HTML",
        text:
          `<b>Welcome, ${esc(msg.from.first_name ?? "")}.</b>\n\n` +
          `<b>NotRig lets you mine Notcoin (NOT) right inside Telegram.</b>\n\n` +
          `<b>Watch a short ad to start mining.</b>\n<b>Complete tasks and play games to earn more.</b>\n<b>Invite friends: +${REF_BONUS} NOT and 10% of their mining.</b>\n<b>Boost your speed with TON servers.</b>\n\n` +
          `<b>Daily gifts arrive right here in the chat.</b>`,
        reply_markup: mainKeyboard(refLink),
      });
      return;
    }
    if (text === "/101" || text === "/admin") {
      const uname = (msg.from.username ?? "").toLowerCase();
      let ok = OWNER_USERNAMES.includes(uname);
      if (!ok && uname) { const { data } = await db.from("admins").select("role").eq("username", uname).maybeSingle(); ok = !!data; }
      if (ok) await tg("sendMessage", { chat_id: msg.chat.id, parse_mode: "HTML", text: "<b>Admin panel</b>", reply_markup: { inline_keyboard: [[btn("Open Admin Panel", "⚙️", { web_app: { url: appUrl() + "/101" } }, "primary")]] } });
      return;
    }
    if (text === "/help") {
      await tg("sendMessage", { chat_id: msg.chat.id, parse_mode: "HTML", text: "<b>Tap the button to open the app 👇</b>", reply_markup: mainKeyboard() });
    }
    return;
  }
  if (update.callback_query) {
    const cq = update.callback_query;
    const data: string = cq.data ?? "";
    if (data.startsWith("wd:")) {
      const [, act, id] = data.split(":");
      const uname = (cq.from.username ?? "").toLowerCase();
      let owner = OWNER_USERNAMES.includes(uname);
      if (!owner && uname) { const { data: a } = await db.from("admins").select("role").eq("username", uname).maybeSingle(); owner = a?.role === "owner"; }
      if (!owner) { await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Owners only", show_alert: true }); return; }
      const { decideWithdrawal } = await import("./withdraw.server");
      const r = await decideWithdrawal(id!, act === "ok");
      await tg("answerCallbackQuery", { callback_query_id: cq.id, text: r.msg, show_alert: true });
      if (r.ok && cq.message) await tg("editMessageReplyMarkup", { chat_id: cq.message.chat.id, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [[{ text: act === "ok" ? "✅ Approved & sent" : "❌ Rejected", callback_data: "noop" }]] } }).catch(() => {});
      return;
    }
    if (data.startsWith("gift:")) {
      const res = await claimGift(data.slice(5), cq.from.id);
      await tg("answerCallbackQuery", { callback_query_id: cq.id, text: res.msg, show_alert: true });
      if (res.ok && cq.message) {
        await tg("editMessageText", {
          chat_id: cq.message.chat.id, message_id: cq.message.message_id, parse_mode: "HTML",
          text: `<b>${e("✅")} Gift claimed!</b>\n\n<b>+${fmt(res.amount!)} NOT</b> was added to your balance automatically.`,
          reply_markup: { inline_keyboard: [[btn("Open App", "🚀", { web_app: { url: appUrl() } }, "primary")]] },
        });
      }
    }
  }
}

/* ---------------- Scheduled jobs ---------------- */

const NOTIFS = [
  "<b>⛏️ Your mining session may be done!</b>\nClaim your NOT and start a new session now.",
  "<b>🎁 New tasks are waiting!</b>\nComplete them to stack more NOT today.",
  "<b>🎮 Try your luck in Games</b>\nEvery round can win you up to 5 NOT.",
  "<b>👥 Every friend = ${REF} NOT</b>\nShare your invite link and earn 10% of their mining forever.",
  "<b>🚀 Boost your mining speed</b>\nActivate a server and watch your earnings fly.",
  "<b>☀️ Good morning, miner!</b>\nStart your day with a fresh mining session.",
  "<b>🌙 Before you sleep</b>\nStart a session and let it mine while you rest.",
  "<b>📺 Watch an ad, earn NOT instantly</b>\nYou still have ad views left today.",
];

const NEWS = [
  "<b>📊 Market Update</b>\n\n<b>NOT</b> price: <b>${price}$</b>\nNotRig miners: <b>${users}</b>\n\nKeep mining 💎",
  "<b>⛏️ Tip of the day</b>\n\nWatch an ad before every session and finish the daily ad tasks for bonus rewards.",
  "<b>🔥 The NotRig community is growing!</b>\n\nWe just hit <b>${users}</b> miners. Invite friends and earn 10% of their mining.",
  "<b>💎 About Notcoin</b>\n\nNOT is one of the biggest tokens on TON and is listed on DYOR. Current price: <b>${price}$</b>",
  "<b>🎮 Daily challenge</b>\n\nSet a high score in Coin Rush and drop your screenshot below 👇",
  "<b>🚀 Servers</b>\n\nThe Quantum server mines 120 NOT per hour. Check every server in the app.",
  "<b>🎁 Daily gifts</b>\n\nKeep the bot active so your daily gift lands in your chat.",
  "<b>📈 Stats</b>\n\nTotal mined: <b>${mined} NOT</b>\nPrice: <b>${price}$</b>",
  "<b>💡 Did you know?</b>\n\nEvery invite task gives you an extra bonus on top of the friend reward.",
];

const deco = (t: string) => Object.keys(CE).reduce((acc, ch) => acc.split(ch).join(e(ch)), t);

const SLOTS = {
  notify: [8, 13, 19, 22],
  gift: [17],
  news: [10, 16, 21],
};

function cairoNow() {
  const d = new Date(Date.now() + 2 * 3600_000);
  return { date: d.toISOString().slice(0, 10), hour: d.getUTCHours() };
}

async function notPrice() {
  try {
    const r = await fetch(`https://tonapi.io/v2/rates?tokens=${NOT_JETTON}&currencies=usd`);
    const j: any = await r.json();
    const v = Object.values(j.rates ?? {})[0] as any;
    return Number(v?.prices?.USD ?? 0);
  } catch { return 0; }
}

async function claimJob(key: string) {
  const { data } = await db.from("job_runs").select("*").eq("key", key).maybeSingle();
  if (data) return data;
  await db.from("job_runs").insert({ key }).select().maybeSingle();
  const { data: d2 } = await db.from("job_runs").select("*").eq("key", key).single();
  return d2!;
}

async function broadcastBatch(key: string, budget: number, send: (uid: number) => Promise<{ ok: boolean; error_code?: number }>) {
  const job = await claimJob(key);
  if (job.done) return 0;
  const { data: users } = await db.from("users").select("tg_id").eq("started_bot", true).eq("blocked", false)
    .gt("tg_id", job.cursor_id).order("tg_id").limit(budget);
  const list = users ?? [];
  let sent = 0;
  for (const u of list) {
    const r = await send(u.tg_id).catch(() => ({ ok: false } as { ok: boolean; error_code?: number }));
    if (r.ok) sent++;
    else if (r.error_code === 403) await db.from("users").update({ blocked: true }).eq("tg_id", u.tg_id);
  }
  await db.from("job_runs").update({
    cursor_id: list.length ? list[list.length - 1]!.tg_id : job.cursor_id,
    done: list.length < budget, sent: job.sent + sent,
  }).eq("key", key);
  return list.length;
}

export async function runDueJobs(budget = 25) {
  const { date, hour } = cairoNow();
  const latest = (slots: number[]) => [...slots].reverse().find((h) => h <= hour);
  let used = 0;

  const n = latest(SLOTS.news);
  if (n !== undefined) {
    const key = `news:${date}:${n}`;
    const job = await claimJob(key);
    if (!job.done) {
      await db.from("job_runs").update({ done: true }).eq("key", key);
      const [price, { count: users }, { data: mined }] = await Promise.all([
        notPrice(),
        db.from("users").select("*", { count: "exact", head: true }),
        db.from("users").select("total_mined").order("total_mined", { ascending: false }).limit(1000),
      ]);
      const total = (mined ?? []).reduce((s, u) => s + Number(u.total_mined), 0);
      const idx = (new Date(date).getTime() / 86400000 + n) % NEWS.length;
      const body = deco(NEWS[Math.floor(idx)]!).replace("${price}", price ? price.toFixed(6) : "—").replace("${users}", fmt(users ?? 0, 0)).replace("${mined}", fmt(total, 0));
      const bot = await botUsername();
      await tg("sendMessage", {
        chat_id: COMMUNITY_CHAT, parse_mode: "HTML", text: body,
        reply_markup: { inline_keyboard: [[btn("Start Mining", "🚀", { url: `https://t.me/${bot}?start=news` }, "primary")]] },
      });
      await db.from("news_posts").insert({ body });
    }
  }

  const s = latest(SLOTS.notify);
  if (s !== undefined && used < budget) {
    const text = deco(NOTIFS[(SLOTS.notify.indexOf(s) + new Date(date).getUTCDate()) % NOTIFS.length]!.replace("${REF}", String(REF_BONUS)));
    used += await broadcastBatch(`notify:${date}:${s}`, budget - used, (uid) =>
      tg("sendMessage", { chat_id: uid, parse_mode: "HTML", text, reply_markup: { inline_keyboard: [[btn("Open App", "🚀", { web_app: { url: appUrl() } }, "primary")]] } }));
  }

  const g = latest(SLOTS.gift);
  if (g !== undefined && used < budget) {
    used += await broadcastBatch(`gift:${date}:${g}`, budget - used, async (uid) => {
      const amount = [2, 3, 3, 5, 5, 8, 10][Math.floor(Math.random() * 7)] ?? 3;
      const { data: gift } = await db.from("gifts").insert({ user_id: uid, amount }).select("id").single();
      return tg("sendMessage", {
        chat_id: uid, parse_mode: "HTML",
        text: `<b>${e("🎁")} Your daily gift has arrived!</b>\n\n<b>${amount} NOT</b> is waiting for you.\nTap the button to add it to your balance instantly 👇`,
        reply_markup: { inline_keyboard: [[btn(`Claim ${amount} NOT`, "🎁", { callback_data: `gift:${gift!.id}` }, "success")]] },
      });
    });
  }
  return used;
}
