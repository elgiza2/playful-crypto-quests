import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import { GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useInitData } from "@/hooks/use-app";
import { adminDeleteTask, adminListTasks, adminSaveTask, adminSetAdmin, adminSetWithdrawal, adminStats, adminWhoAmI } from "@/lib/admin.functions";
import { fmt } from "@/lib/economy";

export const Route = createFileRoute("/101")({
  head: () => ({
    meta: [
      { title: "لوحة التحكم — NotRig" },
      { name: "description", content: "لوحة إدارة NotRig." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "لوحة التحكم — NotRig" },
      { property: "og:description", content: "إدارة NotRig." },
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
  if (!initData || !who?.role) return <Wrap><GlassCard className="text-center font-bold">غير مصرح</GlassCard></Wrap>;
  const owner = who.role === "owner";

  return (
    <Wrap>
      <h1 className="mb-4 text-2xl font-bold">لوحة التحكم</h1>
      {owner && (
        <div className="glass mb-4 grid grid-cols-3 rounded-2xl p-1">
          {(["stats", "tasks", "admins"] as const).map((k) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-xl py-2 text-sm font-bold ${tab === k ? "bg-card shadow-sm" : "text-muted-foreground"}`}>
              {k === "stats" ? "الإحصائيات" : k === "tasks" ? "المهام" : "المشرفين"}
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
  return <div dir="rtl" className="mx-auto min-h-dvh max-w-md px-4 py-6">{children}</div>;
}

function Stats({ initData }: { initData: string }) {
  const act = useAction();
  const { data } = useQuery({ queryKey: ["stats", initData], queryFn: () => adminStats({ data: { initData } }), refetchInterval: 30_000 });
  if (!data) return <div className="glass h-32 animate-pulse rounded-3xl" />;
  const cards = [
    ["المستخدمين", data.users], ["نشط 24س", data.active], ["جدد 24س", data.newUsers],
    ["مشتركين البوت", data.botUsers], ["سحب معلق", data.pendingW], ["إيراد TON", fmt(data.revenue)],
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {cards.map(([l, v]) => (
          <GlassCard key={l as string} className="p-3"><p className="text-[11px] text-muted-foreground">{l}</p><p className="tabular text-lg font-bold">{v}</p></GlassCard>
        ))}
      </div>
      <GlassCard className="p-0">
        <p className="px-4 pt-3 font-bold">طلبات السحب</p>
        <div className="divide-y divide-border">
          {data.withdrawals.map((w) => (
            <div key={w.id} className="space-y-2 px-4 py-3">
              <div className="flex justify-between text-sm"><b className="tabular">{fmt(w.amount)} NOT</b><span className="text-xs text-muted-foreground">{w.user_id} · {w.status}</span></div>
              <p dir="ltr" className="break-all font-mono text-[11px]">{w.address}</p>
              {w.status === "pending" && (
                <div className="flex gap-2">
                  <PillButton tone="success" className="flex-1 py-2 text-xs" onClick={() => act(() => adminSetWithdrawal({ data: { initData, id: w.id, status: "paid" } }), () => "تم")}>تم الدفع</PillButton>
                  <PillButton tone="ghost" className="flex-1 py-2 text-xs" onClick={() => act(() => adminSetWithdrawal({ data: { initData, id: w.id, status: "rejected" } }), () => "تم الرفض")}>رفض وإرجاع</PillButton>
                </div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
      <GlassCard className="p-0">
        <p className="px-4 pt-3 font-bold">المدفوعات</p>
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
        <p className="font-bold">إضافة مشرف مهام</p>
        <p className="text-xs text-muted-foreground">يستطيع إضافة وتعديل وحذف المهام فقط، ولا يرى أي بيانات أخرى.</p>
        <div className="flex gap-2">
          <input dir="ltr" value={u} onChange={(e) => setU(e.target.value)} placeholder="@username" className="flex-1 rounded-2xl border border-glass-border bg-secondary px-4 py-2.5 text-sm outline-none" />
          <PillButton onClick={() => act(() => adminSetAdmin({ data: { initData, username: u } }), () => "تمت الإضافة").then(() => setU(""))}>إضافة</PillButton>
        </div>
      </GlassCard>
      <GlassCard className="divide-y divide-border p-0">
        {(data?.admins ?? []).map((a) => (
          <div key={a.username} className="flex items-center justify-between px-4 py-3">
            <span dir="ltr" className="font-semibold">@{a.username}</span>
            <button aria-label="remove" onClick={() => act(() => adminSetAdmin({ data: { initData, username: a.username, remove: true } }), () => "تم الحذف")}><Trash2 className="h-4 w-4 text-destructive" /></button>
          </div>
        ))}
      </GlassCard>
    </div>
  );
}

type TaskForm = { title: string; description: string; kind: "link" | "channel" | "referral" | "ads" | "games"; url: string; chat_id: string; target: number; reward: number; icon: string; active: boolean; sort: number };
const EMPTY: TaskForm = { title: "", description: "", kind: "link", url: "", chat_id: "", target: 1, reward: 10, icon: "link", active: true, sort: 50 };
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
        <div className="flex items-center justify-between"><p className="font-bold">{edit.id ? "تعديل مهمة" : "مهمة جديدة"}</p><button aria-label="close" onClick={() => setEdit(null)}><X className="h-5 w-5" /></button></div>
        <input className={inp} placeholder="العنوان" value={f.title} onChange={(e) => set({ title: e.target.value })} />
        <input className={inp} placeholder="وصف (اختياري)" value={f.description} onChange={(e) => set({ description: e.target.value })} />
        <select className={inp} value={f.kind} onChange={(e) => set({ kind: e.target.value as TaskForm["kind"], icon: ICON_FOR[e.target.value] ?? "star" })}>
          <option value="link">رابط</option><option value="channel">اشتراك قناة (تحقق تلقائي)</option>
          <option value="referral">عدد دعوات</option><option value="ads">إعلانات يومية</option><option value="games">ألعاب يومية</option>
        </select>
        {(f.kind === "link" || f.kind === "channel") && <input dir="ltr" className={inp} placeholder="https://t.me/..." value={f.url} onChange={(e) => set({ url: e.target.value })} />}
        {f.kind === "channel" && <input dir="ltr" className={inp} placeholder="@channel أو -100..." value={f.chat_id} onChange={(e) => set({ chat_id: e.target.value })} />}
        {(f.kind === "referral" || f.kind === "ads" || f.kind === "games") && (
          <label className="block text-xs text-muted-foreground">الهدف<input type="number" className={inp} value={f.target} onChange={(e) => set({ target: Number(e.target.value) })} /></label>
        )}
        <label className="block text-xs text-muted-foreground">المكافأة (NOT)<input type="number" className={inp} value={f.reward} onChange={(e) => set({ reward: Number(e.target.value) })} /></label>
        <label className="block text-xs text-muted-foreground">الترتيب<input type="number" className={inp} value={f.sort} onChange={(e) => set({ sort: Number(e.target.value) })} /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.active} onChange={(e) => set({ active: e.target.checked })} />مفعّلة</label>
        <PillButton className="w-full" onClick={() => act(() => adminSaveTask({ data: { initData, id: edit.id, task: { ...f, url: f.url || null, chat_id: f.chat_id || null, description: f.description || null } } }), () => "تم الحفظ").then((r) => r && setEdit(null))}>حفظ</PillButton>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-2.5">
      <PillButton tone="success" className="flex w-full items-center justify-center gap-2" onClick={() => setEdit({ f: EMPTY })}><Plus className="h-4 w-4" />مهمة جديدة</PillButton>
      {(data ?? []).map((t) => (
        <GlassCard key={t.id} className="flex items-center gap-3 p-3">
          <div className="min-w-0 flex-1">
            <p className={`truncate text-sm font-bold ${t.active ? "" : "opacity-50"}`}>{t.title}</p>
            <p className="text-xs text-muted-foreground">{t.kind} · {t.target} · +{fmt(t.reward)} NOT</p>
          </div>
          <button aria-label="edit" onClick={() => setEdit({ id: t.id, f: { title: t.title, description: t.description ?? "", kind: t.kind as TaskForm["kind"], url: t.url ?? "", chat_id: t.chat_id ?? "", target: t.target, reward: t.reward, icon: t.icon, active: t.active, sort: t.sort } })}><Pencil className="h-4 w-4 text-primary" /></button>
          <button aria-label="delete" onClick={() => confirm("حذف المهمة؟") && act(() => adminDeleteTask({ data: { initData, id: t.id } }), () => "تم الحذف")}><Trash2 className="h-4 w-4 text-destructive" /></button>
        </GlassCard>
      ))}
    </div>
  );
}
