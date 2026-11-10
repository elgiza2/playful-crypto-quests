import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Cpu, Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell, GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { checkPayment, createPayment, listServers } from "@/lib/api.functions";
import { TON_ICON, fmt } from "@/lib/economy";
import { openLink } from "@/lib/telegram";

export const Route = createFileRoute("/servers")({
  head: () => ({
    meta: [
      { title: "السيرفرات — NotRig" },
      { name: "description", content: "فعّل سيرفرات تعدين أقوى بالدفع بـ TON." },
      { property: "og:title", content: "السيرفرات — NotRig" },
      { property: "og:description", content: "زد سرعة تعدين NOT بسيرفرات مدفوعة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="السيرفرات"><Servers /></AppShell>,
});

const TONES = ["bg-gradient-success", "bg-gradient-primary", "bg-gradient-warm", "bg-gradient-primary", "bg-gradient-warm"];

function Servers() {
  const { initData } = useMe();
  const act = useAction();
  const [pay, setPay] = useState<{ id: string; memo: string; amount: number; address: string; name: string } | null>(null);
  const [checking, setChecking] = useState(false);
  const { data } = useQuery({ queryKey: ["servers", initData], queryFn: () => listServers({ data: { initData: initData! } }), enabled: !!initData });
  if (!initData || !data) return null;

  const buy = async (s: (typeof data.servers)[number]) => {
    const r = await act(() => createPayment({ data: { initData, serverId: s.id } }));
    if (r) setPay({ ...r, name: s.name });
  };
  const check = async () => {
    if (!pay) return;
    setChecking(true);
    const r = await act(() => checkPayment({ data: { initData, paymentId: pay.id } }), (r) => (r.confirmed ? "تم تفعيل السيرفر 🚀" : undefined));
    if (r?.confirmed) setPay(null); else if (r) toast("لم يصل الدفع بعد، انتظر دقيقة وحاول مجددًا");
    setChecking(false);
  };

  if (pay) {
    const deep = `ton://transfer/${pay.address}?amount=${Math.round(pay.amount * 1e9)}&text=${pay.memo}`;
    return (
      <GlassCard className="space-y-4">
        <p className="text-lg font-bold">تفعيل {pay.name}</p>
        <Row label="المبلغ" value={`${pay.amount} TON`} />
        <Row label="العنوان" value={pay.address} copy />
        <Row label="التعليق (مهم)" value={pay.memo} copy />
        <p className="text-xs text-muted-foreground">أرسل المبلغ بنفس التعليق بالضبط، ثم اضغط تحقق.</p>
        <div className="grid grid-cols-2 gap-2">
          <PillButton onClick={() => openLink(deep)}>ادفع بالمحفظة</PillButton>
          <PillButton tone="success" onClick={check} disabled={checking} className="flex items-center justify-center gap-1">
            {checking && <Loader2 className="h-4 w-4 animate-spin" />}تحقق
          </PillButton>
        </div>
        <PillButton tone="ghost" className="w-full" onClick={() => setPay(null)}>رجوع</PillButton>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-3">
      {data.servers.map((s, i) => {
        const owned = data.owned.find((o) => o.serverId === s.id);
        return (
          <GlassCard key={s.id} className="flex items-center gap-3">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-primary-foreground ${TONES[i % TONES.length]}`}><Cpu className="h-7 w-7" /></div>
            <div className="flex-1">
              <p className="font-bold">{s.name}</p>
              <p className="text-xs text-muted-foreground">+{fmt(s.rate)} NOT/ساعة · {s.days} يوم</p>
              {owned && <p className="text-[11px] font-semibold text-success">يعمل حتى {new Date(owned.expiresAt).toLocaleDateString("ar-EG")}</p>}
            </div>
            <PillButton tone={owned ? "ghost" : "primary"} className="flex items-center gap-1.5 px-3 py-2 text-xs" onClick={() => buy(s)}>
              <img src={TON_ICON} alt="" className="h-4 w-4 rounded-full" />{s.price}
            </PillButton>
          </GlassCard>
        );
      })}
    </div>
  );
}

function Row({ label, value, copy }: { label: string; value: string; copy?: boolean }) {
  return (
    <div className="rounded-2xl bg-muted p-3">
      <p className="text-[11px] text-muted-foreground">{label}</p>
      <div className="flex items-center justify-between gap-2">
        <p className="break-all font-mono text-sm font-bold" dir="ltr">{value}</p>
        {copy && <button aria-label="copy" onClick={() => { navigator.clipboard.writeText(value); toast.success("تم النسخ"); }}><Copy className="h-4 w-4 text-primary" /></button>}
      </div>
    </div>
  );
}
