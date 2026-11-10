import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { tg, appUrl, botUsername, type TgUser } from "./tg.server";
import { OWNER_USERNAMES, REF_BONUS, fmt, NOT_JETTON } from "./economy";

const db = supabaseAdmin;
const esc = (s: string) => s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]!);

/** Upserts a Telegram user; credits the inviter once on first creation. */
export async function ensureUser(u: TgUser, refParam?: string, fromBot = false) {
  const { data: existing } = await db.from("users").select("*").eq("tg_id", u.id).maybeSingle();
  if (existing) {
    const patch: Record<string, unknown> = { username: u.username ?? null, first_name: u.first_name ?? null, last_seen: new Date().toISOString() };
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
        text: `<b>🎉 صديق جديد انضم عن طريقك!</b>\n\n<b>${esc(u.first_name ?? "صديق")}</b> بدأ التعدين الآن\n<b>+${REF_BONUS} NOT</b> أُضيفت لرصيدك`,
      }).catch(() => {});
    }
  }
  return data!;
}

export async function notifyOwners(html: string) {
  const { data: extra } = await db.from("admins").select("username").eq("role", "owner");
  const names = [...OWNER_USERNAMES, ...(extra ?? []).map((a) => a.username)];
  const { data } = await db.from("users").select("tg_id, username").in("username", names);
  // username match is case-sensitive in SQL; also try a case-insensitive pass
  const { data: ci } = await db.from("users").select("tg_id, username").or(names.map((n) => `username.ilike.${n}`).join(","));
  const ids = new Set([...(data ?? []), ...(ci ?? [])].map((u) => u.tg_id));
  await Promise.all([...ids].map((id) => tg("sendMessage", { chat_id: id, text: html, parse_mode: "HTML" }).catch(() => {})));
}

function mainKeyboard(refLink?: string) {
  const rows: any[] = [
    [{ text: "⛏️ ابدأ التعدين الآن", web_app: { url: appUrl() }, style: "primary" }],
    [
      { text: "🎁 المهام والمكافآت", web_app: { url: `${appUrl()}/tasks` }, style: "success" },
      { text: "🎮 الألعاب", web_app: { url: `${appUrl()}/games` }, style: "danger" },
    ],
    [{ text: "📣 مجتمع الأخبار", url: "https://t.me/c/3975212380", style: "primary" }],
  ];
  if (refLink) rows.push([{ text: "👥 ادعُ أصدقاءك واربح", url: `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent("⛏️ عدّن عملة NOT مجانًا معي!")}`, style: "success" }]);
  return { inline_keyboard: rows };
}

async function claimGift(giftId: string, userId: number) {
  const { data: g } = await db.from("gifts").select("*").eq("id", giftId).maybeSingle();
  if (!g || g.user_id !== userId) return { ok: false, msg: "الهدية غير متاحة" };
  if (g.claimed) return { ok: false, msg: "تم استلام الهدية من قبل ✅" };
  const { data: upd } = await db.from("gifts").update({ claimed: true, claimed_at: new Date().toISOString() }).eq("id", giftId).eq("claimed", false).select("id");
  if (!upd?.length) return { ok: false, msg: "تم استلام الهدية من قبل ✅" };
  await db.rpc("add_balance", { _uid: userId, _amount: g.amount });
  return { ok: true, msg: `+${fmt(Number(g.amount))} NOT أضيفت لرصيدك 🎉`, amount: Number(g.amount) };
}

export async function handleUpdate(update: any) {
  if (update.message?.text && update.message.chat?.type === "private") {
    const msg = update.message;
    const text: string = msg.text;
    if (text.startsWith("/start")) {
      const param = text.split(" ")[1];
      const user = await ensureUser(msg.from, param, true);
      const bot = await botUsername();
      const refLink = `https://t.me/${bot}?start=r${user.tg_id}`;
      await tg("sendMessage", {
        chat_id: msg.chat.id, parse_mode: "HTML",
        text:
          `<b>⛏️ أهلًا ${esc(msg.from.first_name ?? "")}!</b>\n\n` +
          `<b>مرحبًا بك في NotRig</b>\nعدّن عملة <b>Notcoin (NOT)</b> المدرجة على DYOR مباشرة من تيليجرام.\n\n` +
          `<b>▫️ شاهد إعلانًا وابدأ جلسة التعدين</b>\n<b>▫️ أكمل المهام والعب لزيادة أرباحك</b>\n<b>▫️ ادعُ أصدقاءك واحصل على ${REF_BONUS} NOT + 10%</b>\n<b>▫️ فعّل سيرفرات أقوى بالـ TON</b>\n\n` +
          `<b>🎁 هدايا يومية ستصلك هنا في الشات</b>`,
        reply_markup: mainKeyboard(refLink),
      });
      return;
    }
    if (text === "/help") {
      await tg("sendMessage", { chat_id: msg.chat.id, parse_mode: "HTML", text: "<b>اضغط على الزر لفتح التطبيق 👇</b>", reply_markup: mainKeyboard() });
    }
    return;
  }
  if (update.callback_query) {
    const cq = update.callback_query;
    const data: string = cq.data ?? "";
    if (data.startsWith("gift:")) {
      const res = await claimGift(data.slice(5), cq.from.id);
      await tg("answerCallbackQuery", { callback_query_id: cq.id, text: res.msg, show_alert: true });
      if (res.ok && cq.message) {
        await tg("editMessageText", {
          chat_id: cq.message.chat.id, message_id: cq.message.message_id, parse_mode: "HTML",
          text: `<b>✅ تم استلام هديتك!</b>\n\n<b>+${fmt(res.amount!)} NOT</b> أضيفت إلى رصيدك تلقائيًا.`,
          reply_markup: { inline_keyboard: [[{ text: "⛏️ افتح التطبيق", web_app: { url: appUrl() }, style: "primary" }]] },
        });
      }
    }
  }
}

/* ---------------- Scheduled jobs ---------------- */

const NOTIFS = [
  "<b>⛏️ جلسة التعدين بتاعتك خلصت؟</b>\nادخل استلم أرباحك وابدأ جلسة جديدة دلوقتي!",
  "<b>🎁 مهام جديدة مستنياك!</b>\nكمّل المهام واجمع NOT أكتر النهارده.",
  "<b>🎮 جرّب حظك في الألعاب</b>\nكل جولة ممكن تكسبك لحد 5 NOT.",
  "<b>👥 كل صديق = ${REF} NOT</b>\nابعت رابط الدعوة واكسب 10% من تعدين أصحابك للأبد.",
  "<b>🚀 ضاعف سرعة التعدين</b>\nفعّل سيرفر من صفحة السيرفرات وخلي أرباحك تطير.",
  "<b>☀️ صباح الأرباح!</b>\nابدأ يومك بجلسة تعدين جديدة.",
  "<b>🌙 قبل ما تنام</b>\nابدأ جلسة تعدين وسيبها تشتغل وانت نايم.",
  "<b>📺 شاهد إعلان واكسب NOT فورًا</b>\nلسه عندك مشاهدات متاحة النهارده.",
];

const NEWS = [
  "<b>📊 تحديث السوق</b>\n\nسعر <b>NOT</b> الآن: <b>${price}$</b>\nعدد المعدّنين في NotRig: <b>${users}</b>\n\nاستمر في التعدين 💎",
  "<b>⛏️ نصيحة اليوم</b>\n\nشاهد إعلانًا قبل كل جلسة، وكمّل مهام الإعلانات اليومية علشان تاخد مكافآت إضافية.",
  "<b>🔥 مجتمع NotRig يكبر!</b>\n\nوصلنا <b>${users}</b> معدّن. ادعُ أصدقاءك واحصل على 10% من أرباحهم.",
  "<b>💎 عن Notcoin</b>\n\nNOT من أشهر عملات شبكة TON ومدرجة على DYOR. السعر الحالي: <b>${price}$</b>",
  "<b>🎮 تحدّي اليوم</b>\n\nاجمع أعلى نتيجة في Coin Rush وشارك سكرين شوت هنا 👇",
  "<b>🚀 السيرفرات</b>\n\nسيرفر Quantum بيعدّن 120 NOT في الساعة. شوف كل السيرفرات من التطبيق.",
  "<b>🎁 الهدايا اليومية</b>\n\nتأكد إنك مفعّل البوت علشان توصلك هدية كل يوم في الشات.",
  "<b>📈 إحصائيات</b>\n\nإجمالي ما تم تعدينه: <b>${mined} NOT</b>\nالسعر: <b>${price}$</b>",
  "<b>💡 هل تعلم؟</b>\n\nكل مهمة دعوة بتديك مكافأة إضافية فوق مكافأة الصديق نفسه.",
];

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
    cursor_id: list.length ? list[list.length - 1].tg_id : job.cursor_id,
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
      const body = NEWS[Math.floor(idx)].replace("${price}", price ? price.toFixed(6) : "—").replace("${users}", fmt(users ?? 0, 0)).replace("${mined}", fmt(total, 0));
      const bot = await botUsername();
      await tg("sendMessage", {
        chat_id: process.env["TELEGRAM_COMMUNITY_ID"], parse_mode: "HTML", text: body,
        reply_markup: { inline_keyboard: [[{ text: "⛏️ ابدأ التعدين", url: `https://t.me/${bot}?start=news`, style: "primary" }]] },
      });
      await db.from("news_posts").insert({ body });
    }
  }

  const s = latest(SLOTS.notify);
  if (s !== undefined && used < budget) {
    const text = NOTIFS[(SLOTS.notify.indexOf(s) + new Date(date).getUTCDate()) % NOTIFS.length].replace("${REF}", String(REF_BONUS));
    used += await broadcastBatch(`notify:${date}:${s}`, budget - used, (uid) =>
      tg("sendMessage", { chat_id: uid, parse_mode: "HTML", text, reply_markup: { inline_keyboard: [[{ text: "⛏️ افتح التطبيق", web_app: { url: appUrl() }, style: "primary" }]] } }));
  }

  const g = latest(SLOTS.gift);
  if (g !== undefined && used < budget) {
    used += await broadcastBatch(`gift:${date}:${g}`, budget - used, async (uid) => {
      const amount = [2, 3, 3, 5, 5, 8, 10][Math.floor(Math.random() * 7)];
      const { data: gift } = await db.from("gifts").insert({ user_id: uid, amount }).select("id").single();
      return tg("sendMessage", {
        chat_id: uid, parse_mode: "HTML",
        text: `<b>🎁 وصلتك هدية اليوم!</b>\n\n<b>${amount} NOT</b> مستنياك.\nاضغط الزر وهتتضاف لرصيدك فورًا 👇`,
        reply_markup: { inline_keyboard: [[{ text: `🎁 استلم ${amount} NOT`, callback_data: `gift:${gift!.id}`, style: "success" }]] },
      });
    });
  }
  return used;
}
