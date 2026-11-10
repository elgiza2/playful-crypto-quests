import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { OWNER_USERNAMES } from "./economy";

const Auth = z.object({ initData: z.string().min(10).max(4096) });

/** Owners: hard-coded list + admins.role='owner'. Task managers: admins.role='tasks'. */
async function adminCtx(initData: string, need: "owner" | "tasks") {
  const { verifyInitData } = await import("./tg.server");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { user } = await verifyInitData(initData);
  const uname = (user.username ?? "").toLowerCase();
  let role: "owner" | "tasks" | null = OWNER_USERNAMES.includes(uname) ? "owner" : null;
  if (!role && uname) {
    const { data } = await supabaseAdmin.from("admins").select("role").eq("username", uname).maybeSingle();
    role = (data?.role as "owner" | "tasks") ?? null;
  }
  if (!role || (need === "owner" && role !== "owner")) throw new Error("forbidden");
  return { db: supabaseAdmin, role };
}

export const adminWhoAmI = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  try { return { role: (await adminCtx(data.initData, "tasks")).role }; } catch { return { role: null }; }
});

export const adminStats = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db } = await adminCtx(data.initData, "owner");
  const day = new Date(Date.now() - 86400_000).toISOString();
  const c = (q: any) => q.then((r: any) => r.count ?? 0);
  const [users, active, newUsers, botUsers, pendingW] = await Promise.all([
    c(db.from("users").select("*", { count: "exact", head: true })),
    c(db.from("users").select("*", { count: "exact", head: true }).gt("last_seen", day)),
    c(db.from("users").select("*", { count: "exact", head: true }).gt("created_at", day)),
    c(db.from("users").select("*", { count: "exact", head: true }).eq("started_bot", true).eq("blocked", false)),
    c(db.from("withdrawals").select("*", { count: "exact", head: true }).eq("status", "pending")),
  ]);
  const { data: pays } = await db.from("payments").select("id, amount_ton, status, memo, created_at, user_id, servers(name)").order("created_at", { ascending: false }).limit(50);
  const { data: wds } = await db.from("withdrawals").select("id, amount, address, status, created_at, user_id").order("created_at", { ascending: false }).limit(50);
  const revenue = (pays ?? []).filter((p) => p.status === "confirmed").reduce((s, p) => s + Number(p.amount_ton), 0);
  const { data: admins } = await db.from("admins").select("username, role").order("created_at");
  return {
    users, active, newUsers, botUsers, pendingW, revenue,
    payments: (pays ?? []).map((p: any) => ({ id: p.id, amount: Number(p.amount_ton), status: p.status, memo: p.memo, at: p.created_at, user: p.user_id, server: p.servers?.name ?? "" })),
    withdrawals: (wds ?? []).map((w) => ({ ...w, amount: Number(w.amount) })),
    admins: admins ?? [],
  };
});

export const adminSetWithdrawal = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ id: z.string().uuid(), status: z.enum(["paid", "rejected"]) }).parse(d))
  .handler(async ({ data }) => {
    const { db } = await adminCtx(data.initData, "owner");
    const { data: w } = await db.from("withdrawals").select("*").eq("id", data.id).eq("status", "pending").single();
    if (!w) throw new Error("not pending");
    await db.from("withdrawals").update({ status: data.status }).eq("id", w.id);
    if (data.status === "rejected") await db.rpc("add_balance", { _uid: w.user_id, _amount: w.amount });
    const { tg } = await import("./tg.server");
    await tg("sendMessage", { chat_id: w.user_id, parse_mode: "HTML", text: data.status === "paid" ? `<b>✅ ${w.amount} NOT has been sent to your wallet</b>` : `<b>↩️ Your withdrawal was declined and ${w.amount} NOT returned to your balance</b>` }).catch(() => {});
    return { ok: true };
  });

export const adminSetAdmin = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ username: z.string().regex(/^@?[A-Za-z0-9_]{3,32}$/), remove: z.boolean().optional() }).parse(d))
  .handler(async ({ data }) => {
    const { db } = await adminCtx(data.initData, "owner");
    const u = data.username.replace("@", "").toLowerCase();
    if (data.remove) await db.from("admins").delete().eq("username", u);
    else await db.from("admins").upsert({ username: u, role: "tasks" });
    return { ok: true };
  });

const TaskInput = z.object({
  title: z.string().min(1).max(120), description: z.string().max(300).nullable().optional(),
  kind: z.enum(["link", "channel", "referral", "ads", "games"]), url: z.string().max(500).nullable().optional(),
  chat_id: z.string().max(100).nullable().optional(), target: z.number().int().min(1).max(100000),
  reward: z.number().min(0).max(1000000), icon: z.string().max(30).default("star"), active: z.boolean().default(true), sort: z.number().int().default(0),
});

export const adminListTasks = createServerFn({ method: "POST" }).inputValidator((d: unknown) => Auth.parse(d)).handler(async ({ data }) => {
  const { db } = await adminCtx(data.initData, "tasks");
  const { data: t } = await db.from("tasks").select("*").order("sort");
  return (t ?? []).map((x) => ({ ...x, reward: Number(x.reward) }));
});

export const adminSaveTask = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ id: z.string().uuid().optional(), task: TaskInput }).parse(d))
  .handler(async ({ data }) => {
    const { db } = await adminCtx(data.initData, "tasks");
    const t = { ...data.task, description: data.task.description ?? null, url: data.task.url ?? null, chat_id: data.task.chat_id ?? null };
    if (data.id) await db.from("tasks").update(t).eq("id", data.id);
    else await db.from("tasks").insert(t);
    return { ok: true };
  });

export const adminDeleteTask = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Auth.extend({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    const { db } = await adminCtx(data.initData, "tasks");
    await db.from("tasks").delete().eq("id", data.id);
    return { ok: true };
  });
