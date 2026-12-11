import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Bot, Pencil, Trash2, Plus, X } from "lucide-react";
import { GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useInitData } from "@/hooks/use-app";
import { adminDeleteTask, adminListTasks, adminRegisterTelegramWebhook, adminSaveTask, adminSetAdmin, adminSetWithdrawal, adminStats, adminWhoAmI } from "@/lib/admin.functions";
import { fmt } from "@/lib/economy";

export const Route = createFileRoute("/101")({
  head: () => ({
    meta: [
      { title: "Admin — NotRig" },
      { name: "description", content: "NotRig admin panel." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin — NotRig" },
      { property: "og:description", content: "NotRig admin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const initData = useInitData();
  const { data: who, isLoading } = useQuery({ queryKey: ["who", initData], queryFn: () => adminWhoAmI({ data: { initData: initData! } }), enabled: !!initData });
  const [tab, setTab] = useState<"stats" | "tasks" | "admins">("stats");

  if (initData === null || isLoading) return <Wrap><div className="glass h-32 animate-pulse rounded-3xl" /></Wrap>;
  if (!initData || !who?.role) return <Wrap><GlassCard className="text-center font-bold">Not authorized</GlassCard></Wrap>;
  const owner = who.role === "owner";

  return (
    <Wrap>
      <h1 className="mb-4 text-2xl font-bold">Admin Panel</h1>
      {owner && (
        <div className="glass mb-4 grid grid-cols-3 rounded-2xl p-1">
          {(["stats", "tasks", "admins"] as const).map((k) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-xl py-2 text-sm font-bold ${tab === k ? "bg-card shadow-sm" : "text-muted-foreground"}`}>
              {k === "stats" ? "Stats" : k === "tasks" ? "Tasks" : "Managers"}
            </button>
          ))}
        </div>
      )}
      {owner && tab === "stats" && <Stats initData={initData} />}
      {owner && tab === "admins" && <Admins initData={initData} />}
      {(!owner || tab === "tasks") && <TasksAdmin initData={initData} />}
    </Wrap>
  );
}

function Wrap({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto min-h-dvh max-w-md px-4 py-6">{children}</div>;
}

function Stats({ initData }: { initData: string }) {
  const act = useAction();
  const registerWebhook = useServerFn(adminRegisterTelegramWebhook);
  const [webhookStatus, setWebhookStatus] = useState("");
  const [registeringWebhook, setRegisteringWebhook] = useState(false);
  const { data } = useQuery({ queryKey: ["stats", initData], queryFn: () => adminStats({ data: { initData } }), refetchInterval: 30_000 });
  if (!data) return <div className="glass h-32 animate-pulse rounded-3xl" />;
  const cards = [
    ["Users", data.users], ["Active 24h", data.active], ["New 24h", data.newUsers],
    ["Bot subscribers", data.botUsers], ["Pending payouts", data.pendingW], ["TON revenue", fmt(data.revenue)],
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {cards.map(([l, v]) => (
          <GlassCard key={l as string} className="p-3"><p className="text-[11px] text-muted-foreground">{l}</p><p className="tabular text-lg font-bold">{v}</p></GlassCard>
        ))}
      </div>
      <GlassCard className="space-y-3">
        <div className="flex items-center gap-3">
          <Bot className="h-5 w-5 text-primary" />
          <div>
            <p className="font-bold">Telegram bot</p>
            <p className="text-xs text-muted-foreground">Connect the new bot to this app.</p>
          </div>
        </div>
        <PillButton
          className="w-full"
          disabled={registeringWebhook}
          onClick={async () => {
            setRegisteringWebhook(true);
            setWebhookStatus("");
            try {
              await registerWebhook({ data: { initData } });
              setWebhookStatus("Bot connected. Telegram confirmed the webhook.");
            } catch {
              setWebhookStatus("Could not connect the bot. Check its token and try again.");
            } finally {
              setRegisteringWebhook(false);
            }
          }}
        >
          {registeringWebhook ? "Connecting…" : "Register bot"}
        </PillButton>
        {webhookStatus && <p role="status" className="text-xs text-muted-foreground">{webhookStatus}</p>}
      </GlassCard>
      <GlassCard className="p-0">
        <p className="px-4 pt-3 font-bold">Withdrawals</p>
        <div className="divide-y divide-border">
          {data.withdrawals.map((w) => (
            <div key={w.id} className="space-y-2 px-4 py-3">
              <div className="flex justify-between text-sm"><b className="tabular">{fmt(w.amount)} NOT</b><span className="text-xs text-muted-foreground">{w.user_id} · {w.status}</span></div>
              <p dir="ltr" className="break-all font-mono text-[11px]">{w.address}</p>
              {w.status === "pending" && (
                <div className="flex gap-2">
                  <PillButton tone="success" className="flex-1 py-2 text-xs" onClick={() => act(() => adminSetWithdrawal({ data: { initData, id: w.id, status: "paid" } }), (r) => r.msg)}>Approve & send</PillButton>
                  <PillButton tone="ghost" className="flex-1 py-2 text-xs" onClick={() => act(() => adminSetWithdrawal({ data: { initData, id: w.id, status: "rejected" } }), () => "Declined")}>Decline & refund</PillButton>
                </div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
      <GlassCard className="p-0">
        <p className="px-4 pt-3 font-bold">Confirmed payments</p>
        {data.payments.length === 0 && <p className="px-4 py-3 text-sm text-muted-foreground">No confirmed payments yet.</p>}
        <div className="divide-y divide-border">
          {data.payments.map((p) => (
            <div key={p.id} className="flex justify-between px-4 py-2.5 text-sm">
              <span>{p.server} · {p.user}</span>
              <span className={p.status === "confirmed" ? "font-bold text-success" : "text-muted-foreground"}>{p.amount} TON</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function Admins({ initData }: { initData: string }) {
  const act = useAction();
  const [u, setU] = useState("");
  const { data } = useQuery({ queryKey: ["stats", initData], queryFn: () => adminStats({ data: { initData } }) });
  return (
    <div className="space-y-3">
      <GlassCard className="space-y-2">
        <p className="font-bold">Add task manager</p>
        <p className="text-xs text-muted-foreground">Can add, edit and delete tasks only. No access to any other data.</p>
        <div className="flex gap-2">
          <input dir="ltr" value={u} onChange={(e) => setU(e.target.value)} placeholder="@username" className="flex-1 rounded-2xl border border-glass-border bg-secondary px-4 py-2.5 text-sm outline-none" />
          <PillButton onClick={() => act(() => adminSetAdmin({ data: { initData, username: u } }), () => "Added").then(() => setU(""))}>Add</PillButton>
        </div>
      </GlassCard>
      <GlassCard className="divide-y divide-border p-0">
        {(data?.admins ?? []).map((a) => (
          <div key={a.username} className="flex items-center justify-between px-4 py-3">
            <span dir="ltr" className="font-semibold">@{a.username}</span>
            <button aria-label="remove" onClick={() => act(() => adminSetAdmin({ data: { initData, username: a.username, remove: true } }), () => "Deleted")}><Trash2 className="h-4 w-4 text-destructive" /></button>
          </div>
        ))}
      </GlassCard>
    </div>
  );
}

type TaskForm = { title: string; description: string; kind: "link" | "channel" | "referral" | "ads" | "games"; url: string; chat_id: string; target: number; reward: number; icon: string; image: string; active: boolean; sort: number };
const EMPTY: TaskForm = { title: "", description: "", kind: "link", url: "", chat_id: "", target: 1, reward: 10, icon: "link", image: "", active: true, sort: 50 };
const ICON_FOR: Record<string, string> = { link: "link", channel: "megaphone", referral: "users", ads: "play", games: "gamepad" };

function TasksAdmin({ initData }: { initData: string }) {
  const act = useAction();
  const { data } = useQuery({ queryKey: ["admintasks", initData], queryFn: () => adminListTasks({ data: { initData } }) });
  const [edit, setEdit] = useState<{ id?: string; f: TaskForm } | null>(null);

  if (edit) {
    const f = edit.f;
    const set = (p: Partial<TaskForm>) => setEdit({ ...edit, f: { ...f, ...p } });
    const inp = "w-full rounded-2xl border border-glass-border bg-secondary px-4 py-2.5 text-sm outline-none";
    return (
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between"><p className="font-bold">{edit.id ? "Edit task" : "New task"}</p><button aria-label="close" onClick={() => setEdit(null)}><X className="h-5 w-5" /></button></div>
        <input className={inp} placeholder="Task name" value={f.title} onChange={(e) => set({ title: e.target.value })} />
        <div className="flex items-center gap-3">
          {f.image ? <img src={f.image} alt="" className="h-14 w-14 rounded-xl object-cover" /> : <div className="h-14 w-14 rounded-xl bg-muted" />}
          <label className="flex-1 cursor-pointer rounded-xl border border-glass-border px-3 py-2.5 text-center text-sm font-semibold">
            Upload picture
            <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const file = e.target.files?.[0]; if (file) set({ image: await shrinkImage(file) }); }} />
          </label>
          {f.image && <button className="text-xs text-muted-foreground" onClick={() => set({ image: "" })}>Remove</button>}
        </div>
        <input dir="ltr" className={inp} placeholder="…or picture link (https://…)" value={f.image.startsWith("data:") ? "" : f.image} onChange={(e) => set({ image: e.target.value })} />
        <input className={inp} placeholder="Description (optional)" value={f.description} onChange={(e) => set({ description: e.target.value })} />
        <select className={inp} value={f.kind} onChange={(e) => set({ kind: e.target.value as TaskForm["kind"], icon: ICON_FOR[e.target.value] ?? "star" })}>
          <option value="link">Link</option><option value="channel">Channel join (auto-verified)</option>
          <option value="referral">Referral count</option><option value="ads">Daily ads</option><option value="games">Daily games</option>
        </select>
        {(f.kind === "link" || f.kind === "channel") && <input dir="ltr" className={inp} placeholder="https://t.me/..." value={f.url} onChange={(e) => set({ url: e.target.value })} />}
        {f.kind === "channel" && <input dir="ltr" className={inp} placeholder="@channel or -100..." value={f.chat_id} onChange={(e) => set({ chat_id: e.target.value })} />}
        {(f.kind === "referral" || f.kind === "ads" || f.kind === "games") && (
          <label className="block text-xs text-muted-foreground">Target<input type="number" className={inp} value={f.target} onChange={(e) => set({ target: Number(e.target.value) })} /></label>
        )}
        <label className="block text-xs text-muted-foreground">Reward (NOT)<input type="number" className={inp} value={f.reward} onChange={(e) => set({ reward: Number(e.target.value) })} /></label>
        <label className="block text-xs text-muted-foreground">Sort order<input type="number" className={inp} value={f.sort} onChange={(e) => set({ sort: Number(e.target.value) })} /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.active} onChange={(e) => set({ active: e.target.checked })} />Active</label>
        <PillButton className="w-full" onClick={() => act(() => adminSaveTask({ data: { initData, id: edit.id, task: { ...f, url: f.url || null, chat_id: f.chat_id || null, description: f.description || null, image: f.image || null } } }), () => "Saved").then((r) => r && setEdit(null))}>Save</PillButton>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-2.5">
      <PillButton tone="success" className="flex w-full items-center justify-center gap-2" onClick={() => setEdit({ f: EMPTY })}><Plus className="h-4 w-4" />New task</PillButton>
      {(data ?? []).map((t) => (
        <GlassCard key={t.id} className="flex items-center gap-3 p-3">
          <div className="min-w-0 flex-1">
            <p className={`truncate text-sm font-bold ${t.active ? "" : "opacity-50"}`}>{t.title}</p>
            <p className="text-xs text-muted-foreground">{t.kind} · {t.target} · +{fmt(t.reward)} NOT</p>
          </div>
          <button aria-label="edit" onClick={() => setEdit({ id: t.id, f: { title: t.title, description: t.description ?? "", kind: t.kind as TaskForm["kind"], url: t.url ?? "", chat_id: t.chat_id ?? "", target: t.target, reward: t.reward, icon: t.icon, image: t.image ?? "", active: t.active, sort: t.sort } })}><Pencil className="h-4 w-4 text-primary" /></button>
          <button aria-label="delete" onClick={() => confirm("Delete this task?") && act(() => adminDeleteTask({ data: { initData, id: t.id } }), () => "Deleted")}><Trash2 className="h-4 w-4 text-destructive" /></button>
        </GlassCard>
      ))}
    </div>
  );
}

/** Resize an uploaded picture to a small square so it can be stored with the task. */
function shrinkImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const size = 128, c = document.createElement("canvas");
      c.width = c.height = size;
      const ctx = c.getContext("2d")!;
      const s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL("image/webp", 0.85));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
