import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  ARCADE_GAMES, AD_DAILY_CAP, AD_REWARD, AD_TOTAL_CAP, BASE_RATE_PER_HOUR, GAME_DAILY_CAP, MIN_WITHDRAW, REF_PERCENT, RUSH_SECONDS,
  SESSION_HOURS, SPIN_PRIZES, SPIN_WEIGHTS, miningAmount, rushReward,
} from "./economy";

const Auth = z.object({ initData: z.string().min(10).max(4096) });
const today = () => new Date().toISOString().slice(0, 10);

async function ctx(initData: string) {
  const { verifyInitData } = await import("./tg.server");
  const { ensureUser } = await import("./bot.server");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { user: tgUser, startParam } = await verifyInitData(initData);
  const user = await ensureUser(tgUser, startParam);
  // daily counter reset
  const t = today();
  if (user.ads_date !== t || user.games_date !== t) {
    await supabaseAdmin.from("users").update({ ads_today: user.ads_date === t ? user.ads_today : 0, ads_date: t, games_today: user.games_date === t ? user.games_today : 0, games_date: t }).eq("tg_id", user.tg_id);
    if (user.ads_date !== t) user.ads_today = 0;
    if (user.games_date !== t) user.games_today = 0;
  }
  return { db: supabaseAdmin, user, tgUser };
}

async function currentRate(db: any, uid: number) {
  const { data } = await db.from("user_servers").select("rate_per_hour").eq("user_id", uid).gt("expires_at", new Date().toISOString());
  return BASE_RATE_PER_HOUR + (data ?? []).reduce((s: number, r: any) => s + Number(r.rate_per_hour), 0);
}

async function consumeAd(db: any, uid: number, purpose: string) {
  const since = new Date(Date.now() - 5 * 60_000).toISOString();
  const { data } = await db.from("ad_events").select("id").eq("user_id", uid).eq("purpose", purpose).gt("created_at", since).limit(1);
  if (!data?.length) throw new Error("Watch the ad first");
  await db.from("ad_events").delete().eq("id", data[0].id);
}

export const getMe = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db, user } = await ctx(data.initData);
  const rate = await currentRate(db, user.tg_id);
  const { botUsername } = await import("./tg.server");
  const { OWNER_USERNAMES } = await import("./economy");
  const uname = (user.username ?? "").toLowerCase();
  const { data: adm } = await db.from("admins").select("role").eq("username", uname).maybeSingle();
  return {
    id: user.tg_id, name: user.first_name ?? "", username: user.username, photo: user.photo_url,
    balance: Number(user.balance), totalMined: Number(user.total_mined), miningStartedAt: user.mining_started_at as string | null,
    rate, adsToday: user.ads_today, gamesToday: user.games_today, refCount: user.ref_count, refEarned: Number(user.ref_earned),
    bot: await botUsername(), isAdmin: OWNER_USERNAMES.includes(uname) || !!adm,
  };
});

export const recordAd = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ purpose: z.enum(["mining", "game", "reward", "withdraw", "claim", "task"]) }).parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    if (user.ads_today >= AD_TOTAL_CAP) throw new Error("Daily ad limit reached");
    const reward = data.purpose === "reward" && user.ads_today < AD_DAILY_CAP ? AD_REWARD : 0;
    await db.from("users").update({ ads_today: user.ads_today + 1, balance: Number(user.balance) + reward }).eq("tg_id", user.tg_id);
    if (["mining", "game", "withdraw"].includes(data.purpose)) await db.from("ad_events").insert({ user_id: user.tg_id, purpose: data.purpose });
    return { reward, adsToday: user.ads_today + 1 };
  });

export const startMining = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db, user } = await ctx(data.initData);
  if (user.mining_started_at && Date.now() - new Date(user.mining_started_at).getTime() < SESSION_HOURS * 3600_000)
    throw new Error("Mining session is still running");
  if (user.mining_started_at) throw new Error("Claim your earnings first");
  await consumeAd(db, user.tg_id, "mining");
  const now = new Date().toISOString();
  await db.from("users").update({ mining_started_at: now }).eq("tg_id", user.tg_id);
  return { miningStartedAt: now };
});

export const claimMining = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db, user } = await ctx(data.initData);
  if (!user.mining_started_at) throw new Error("No active session");
  if (Date.now() - new Date(user.mining_started_at).getTime() < SESSION_HOURS * 3600_000) throw new Error("Session not finished yet");
  const rate = await currentRate(db, user.tg_id);
  const amount = Math.round(miningAmount(user.mining_started_at, rate) * 1000) / 1000;
  const { data: upd } = await db.from("users").update({
    mining_started_at: null, balance: Number(user.balance) + amount, total_mined: Number(user.total_mined) + amount,
  }).eq("tg_id", user.tg_id).eq("mining_started_at", user.mining_started_at).select("balance");
  if (!upd?.length) throw new Error("Already claimed");
  if (user.referrer_id) {
    const share = Math.round(amount * REF_PERCENT * 1000) / 1000;
    const { data: r } = await db.from("users").select("balance, ref_earned").eq("tg_id", user.referrer_id).single();
    if (r) await db.from("users").update({ balance: Number(r.balance) + share, ref_earned: Number(r.ref_earned) + share }).eq("tg_id", user.referrer_id);
  }
  return { amount };
});

/* ---------- Tasks ---------- */
export const listTasks = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db, user } = await ctx(data.initData);
  const [{ data: tasks }, { data: done }] = await Promise.all([
    db.from("tasks").select("*").eq("active", true).order("sort"),
    db.from("task_completions").select("task_id, created_at").eq("user_id", user.tg_id),
  ]);
  const t = today();
  const doneMap = new Map((done ?? []).map((d) => [d.task_id, d.created_at.slice(0, 10)]));
  return (tasks ?? []).map((k) => {
    const daily = k.kind === "ads" || k.kind === "games";
    const d = doneMap.get(k.id);
    const completed = !!d && (!daily || d === t);
    const progress = k.kind === "referral" ? user.ref_count : k.kind === "ads" ? user.ads_today : k.kind === "games" ? user.games_today : 0;
    return { id: k.id, title: k.title, description: k.description, kind: k.kind, url: k.url, target: k.target, reward: Number(k.reward), icon: k.icon, image: k.image, completed, progress, daily };
  });
});

export const claimTask = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ taskId: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    const { data: task } = await db.from("tasks").select("*").eq("id", data.taskId).eq("active", true).single();
    if (!task) throw new Error("Task not found");
    const daily = task.kind === "ads" || task.kind === "games";
    const { data: prev } = await db.from("task_completions").select("created_at").eq("user_id", user.tg_id).eq("task_id", task.id).maybeSingle();
    if (prev && (!daily || prev.created_at.slice(0, 10) === today())) throw new Error("Task already completed");
    if (task.kind === "referral" && user.ref_count < task.target) throw new Error(`You need ${task.target} friends`);
    if (task.kind === "ads" && user.ads_today < task.target) throw new Error(`Watch ${task.target} ads today`);
    if (task.kind === "games" && user.games_today < task.target) throw new Error(`Play ${task.target} rounds today`);
    if (task.kind === "channel" && task.chat_id) {
      const { tg } = await import("./tg.server");
      const r = await tg<{ status: string }>("getChatMember", { chat_id: task.chat_id, user_id: user.tg_id });
      if (!r.ok || !["member", "administrator", "creator", "restricted"].includes(r.result!.status)) throw new Error("Join the channel first");
    }
    await db.from("task_completions").upsert({ user_id: user.tg_id, task_id: task.id, created_at: new Date().toISOString() });
    await db.rpc("add_balance", { _uid: user.tg_id, _amount: task.reward });
    return { reward: Number(task.reward) };
  });

/* ---------- Friends ---------- */
export const listFriends = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db, user } = await ctx(data.initData);
  const { data: f } = await db.from("users").select("first_name, username, total_mined, created_at").eq("referrer_id", user.tg_id).order("created_at", { ascending: false }).limit(100);
  return (f ?? []).map((x) => ({ name: x.first_name || x.username || "Friend", mined: Number(x.total_mined) }));
});

/* ---------- Servers / payments ---------- */
export const listServers = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db, user } = await ctx(data.initData);
  const [{ data: servers }, { data: mine }] = await Promise.all([
    db.from("servers").select("*").eq("active", true).order("sort"),
    db.from("user_servers").select("server_id, expires_at").eq("user_id", user.tg_id).gt("expires_at", new Date().toISOString()),
  ]);
  const ids = (servers ?? []).map((s) => s.id);
  const { data: soldRows } = ids.length ? await db.from("user_servers").select("server_id").in("server_id", ids) : { data: [] as { server_id: string }[] };
  const sold = new Map<string, number>();
  for (const r of soldRows ?? []) sold.set(r.server_id, (sold.get(r.server_id) ?? 0) + 1);
  return {
    servers: (servers ?? []).map((s) => ({ id: s.id, name: s.name, image: s.image, tier: s.tier, price: Number(s.price_ton), rate: Number(s.rate_per_hour), days: s.duration_days, supply: s.max_supply as number | null, sold: sold.get(s.id) ?? 0 })),
    owned: (mine ?? []).map((m) => ({ serverId: m.server_id, expiresAt: m.expires_at })),
    address: process.env["TON_PAYMENT_ADDRESS"]!,
  };
});

export const createPayment = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ serverId: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    const { data: s } = await db.from("servers").select("*").eq("id", data.serverId).single();
    if (!s || !s.active) throw new Error("not found");
    if (s.max_supply) {
      const { count } = await db.from("user_servers").select("id", { count: "exact", head: true }).eq("server_id", s.id);
      if ((count ?? 0) >= s.max_supply) throw new Error("Sold out");
    }
    const memo = `NR${user.tg_id.toString(36)}${Math.random().toString(36).slice(2, 7)}`.toUpperCase();
    const { data: p } = await db.from("payments").insert({ user_id: user.tg_id, server_id: s.id, amount_ton: s.price_ton, memo }).select("id").single();
    return { id: p!.id, memo, amount: Number(s.price_ton), address: process.env["TON_PAYMENT_ADDRESS"]! };
  });

export const checkPayment = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ paymentId: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    const { data: p } = await db.from("payments").select("*").eq("id", data.paymentId).eq("user_id", user.tg_id).single();
    if (!p) throw new Error("not found");
    if (p.status === "confirmed") return { confirmed: true };
    const addr = process.env["TON_PAYMENT_ADDRESS"]!;
    const r = await fetch(`https://toncenter.com/api/v2/getTransactions?address=${addr}&limit=50`);
    const j: any = await r.json();
    const tx = (j.result ?? []).find((t: any) => (t.in_msg?.message ?? "").trim().toUpperCase() === p.memo && Number(t.in_msg?.value ?? 0) >= Number(p.amount_ton) * 1e9 * 0.99);
    if (!tx) return { confirmed: false };
    const hash = tx.transaction_id?.hash as string;
    const { data: used } = await db.from("payments").select("id").eq("tx_hash", hash).limit(1);
    if (used?.length) return { confirmed: false };
    const { data: upd, error } = await db.from("payments").update({ status: "confirmed", tx_hash: hash, confirmed_at: new Date().toISOString() }).eq("id", p.id).eq("status", "pending").select("id");
    if (error || !upd?.length) return { confirmed: true };
    const { data: s } = await db.from("servers").select("*").eq("id", p.server_id!).single();
    await db.from("user_servers").insert({ user_id: user.tg_id, server_id: s!.id, rate_per_hour: s!.rate_per_hour, expires_at: new Date(Date.now() + s!.duration_days * 86400_000).toISOString() });
    const { notifyOwners } = await import("./bot.server");
    await notifyOwners(`<b>💰 New confirmed payment</b>\n\nUser: <b>${user.first_name ?? ""}</b> ${user.username ? "@" + user.username : ""} (${user.tg_id})\nServer: <b>${s!.name}</b>\nAmount: <b>${p.amount_ton} TON</b>`);
    return { confirmed: true };
  });

/* ---------- Withdraw ---------- */
export const WITHDRAW_FEE_TON = 0.15;
export const createWithdrawFee = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    const memo = `WD${user.tg_id.toString(36)}${Math.random().toString(36).slice(2, 7)}`.toUpperCase();
    const { data: p } = await db.from("payments").insert({ user_id: user.tg_id, server_id: null, amount_ton: WITHDRAW_FEE_TON, memo }).select("id").single();
    return { id: p!.id as string, memo, amount: WITHDRAW_FEE_TON, address: process.env["TON_PAYMENT_ADDRESS"]! };
  });

export const listWithdrawals = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db, user } = await ctx(data.initData);
  const { data: w } = await db.from("withdrawals").select("id, amount, address, status, created_at").eq("user_id", user.tg_id).order("created_at", { ascending: false }).limit(30);
  return (w ?? []).map((x) => ({ ...x, amount: Number(x.amount) }));
});

export const requestWithdraw = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ amount: z.number().min(MIN_WITHDRAW).max(1e9), address: z.string().regex(/^(EQ|UQ|0Q|kQ)[A-Za-z0-9_-]{46}$/), feeId: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    if (Number(user.balance) < data.amount) throw new Error("Insufficient balance");
    const { WITHDRAW_ADS } = await import("./economy");
    const since = new Date(Date.now() - 15 * 60_000).toISOString();
    const { data: ads } = await db.from("ad_events").select("id").eq("user_id", user.tg_id).eq("purpose", "withdraw").gt("created_at", since).limit(WITHDRAW_ADS);
    if ((ads ?? []).length < WITHDRAW_ADS) throw new Error(`Watch ${WITHDRAW_ADS} ads first`);
    // 0.15 TON withdrawal fee must be confirmed on-chain with the unique memo.
    const { data: fee } = await db.from("payments").select("*").eq("id", data.feeId).eq("user_id", user.tg_id).is("server_id", null).eq("status", "pending").single();
    if (!fee) throw new Error("Pay the 0.15 TON fee first");
    const r = await fetch(`https://toncenter.com/api/v2/getTransactions?address=${process.env["TON_PAYMENT_ADDRESS"]}&limit=50`);
    const j: any = await r.json();
    const tx = (j.result ?? []).find((t: any) => (t.in_msg?.message ?? "").trim().toUpperCase() === fee.memo && Number(t.in_msg?.value ?? 0) >= Number(fee.amount_ton) * 1e9 * 0.99);
    if (!tx) throw new Error("FEE_PENDING");
    const hash = tx.transaction_id?.hash as string;
    const { data: used } = await db.from("payments").select("id").eq("tx_hash", hash).limit(1);
    if (used?.length) throw new Error("Fee already used");
    const { data: feeUpd } = await db.from("payments").update({ status: "confirmed", tx_hash: hash, confirmed_at: new Date().toISOString() }).eq("id", fee.id).eq("status", "pending").select("id");
    if (!feeUpd?.length) throw new Error("Fee already used");
    await db.from("ad_events").delete().in("id", ads!.map((a: { id: number }) => a.id));
    const { data: upd } = await db.from("users").update({ balance: Number(user.balance) - data.amount }).eq("tg_id", user.tg_id).eq("balance", user.balance).select("tg_id");
    if (!upd?.length) throw new Error("Please try again");
    const { data: w, error } = await db.from("withdrawals").insert({ user_id: user.tg_id, amount: data.amount, address: data.address }).select("id").single();
    if (error || !w) { await db.rpc("add_balance", { _uid: user.tg_id, _amount: data.amount }); throw new Error("Please try again"); }
    // Every withdrawal waits for an owner's approval; approval sends NOT automatically.
    const { notifyWithdrawal } = await import("./bot.server");
    await notifyWithdrawal(w.id, user, data.amount, data.address);
    return { ok: true, auto: false };
  });

/* ---------- Games ---------- */
export const startGame = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ game: z.enum(["rush", "spin", ...ARCADE_GAMES]) }).parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    if (user.games_today >= GAME_DAILY_CAP) throw new Error("Daily game limit reached");
    await consumeAd(db, user.tg_id, "game");
    const { data: s } = await db.from("game_sessions").insert({ user_id: user.tg_id, game: data.game }).select("id").single();
    await db.from("users").update({ games_today: user.games_today + 1 }).eq("tg_id", user.tg_id);
    if (data.game === "spin") {
      const total = SPIN_WEIGHTS.reduce((a, b) => a + b, 0);
      let r = Math.random() * total, i = 0;
      while (r >= SPIN_WEIGHTS[i]!) { r -= SPIN_WEIGHTS[i]!; i++; }
      const reward = SPIN_PRIZES[i]!;
      await db.from("game_sessions").update({ finished: true, reward }).eq("id", s!.id);
      await db.rpc("add_balance", { _uid: user.tg_id, _amount: reward });
      return { sessionId: s!.id, prizeIndex: i, reward };
    }
    return { sessionId: s!.id, prizeIndex: -1, reward: 0 };
  });

export const finishRush = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ sessionId: z.string().uuid(), score: z.number().int().min(0).max(1000) }).parse(d))
  .handler(async ({ data }) => {
    const { db, user } = await ctx(data.initData);
    const { data: s } = await db.from("game_sessions").select("*").eq("id", data.sessionId).eq("user_id", user.tg_id).eq("game", "rush").single();
    if (!s || s.finished) throw new Error("Round already finished");
    if (Date.now() - new Date(s.started_at).getTime() < (RUSH_SECONDS - 2) * 1000) throw new Error("Invalid round");
    const reward = rushReward(data.score);
    const { data: upd } = await db.from("game_sessions").update({ finished: true, reward }).eq("id", s.id).eq("finished", false).select("id");
    if (upd?.length && reward > 0) await db.rpc("add_balance", { _uid: user.tg_id, _amount: reward });
    return { reward };
  });

export const finishArcade = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ sessionId: z.string().uuid(), game: z.enum(ARCADE_GAMES), score: z.number().int().min(0).max(1000) }).parse(d))
  .handler(async ({ data }) => {
    const { ARCADE_MIN_MS_PER_POINT, arcadeReward } = await import("./economy");
    const { db, user } = await ctx(data.initData);
    const { data: s } = await db.from("game_sessions").select("*").eq("id", data.sessionId).eq("user_id", user.tg_id).eq("game", data.game).single();
    if (!s || s.finished) throw new Error("Round already finished");
    const elapsed = Date.now() - new Date(s.started_at).getTime();
    const score = Math.min(data.score, Math.floor(elapsed / ARCADE_MIN_MS_PER_POINT[data.game]));
    const reward = arcadeReward(score);
    const { data: upd } = await db.from("game_sessions").update({ finished: true, reward }).eq("id", s.id).eq("finished", false).select("id");
    if (upd?.length && reward > 0) await db.rpc("add_balance", { _uid: user.tg_id, _amount: reward });
    return { reward, score };
  });

export const getNotPrice = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { NOT_JETTON } = await import("./economy");
    const r = await fetch(`https://tonapi.io/v2/rates?tokens=${NOT_JETTON}&currencies=usd`);
    const j: any = await r.json();
    const v: any = Object.values(j.rates ?? {})[0];
    return { usd: Number(v?.prices?.USD ?? 0), change: String(v?.diff_24h?.USD ?? "") };
  } catch { return { usd: 0, change: "" }; }
});
