import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Suspense, lazy, useState } from "react";
const TonKit = lazy(() => import("@/components/ton/TonKit"));
import { AppShell, GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { listWithdrawals, recordAd, requestWithdraw } from "@/lib/api.functions";
import { showAd } from "@/lib/telegram";
import { MIN_WITHDRAW, NOT_ICON, WITHDRAW_ADS, fmt } from "@/lib/economy";

export const Route = createFileRoute("/wallet")({
  head: () => ({
    meta: [
      { title: "Withdraw — NotRig" },
      { name: "description", content: "Withdraw NOT to your TON wallet." },
      { property: "og:title", content: "Withdraw — NotRig" },
      { property: "og:description", content: "Withdraw NOT to your TON wallet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="Wallet"><Wallet /></AppShell>,
});

const STATUS: Record<string, string> = { pending: "Pending", paid: "Sent", rejected: "Declined" };

function Wallet() {
  const { data: me, initData } = useMe();
  const act = useAction();
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [adStep, setAdStep] = useState(0);
  const { data: list } = useQuery({ queryKey: ["wd", initData], queryFn: () => listWithdrawals({ data: { initData: initData! } }), enabled: !!initData });
  if (!me || !initData) return null;
  const pct = Math.min(1, me.balance / MIN_WITHDRAW);

  const submit = () =>
    act(async () => {
      for (let i = 1; i <= WITHDRAW_ADS; i++) {
        setAdStep(i);
        await showAd();
        await recordAd({ data: { initData, purpose: "withdraw" } });
      }
      setAdStep(0);
      return requestWithdraw({ data: { initData, amount: Number(amount), address: address.trim() } });
    }, () => "Sent to admin for approval")
      .then((r) => { setAdStep(0); if (r) { setAmount(""); } });

  return (
    <div className="space-y-4">
      <GlassCard className="text-center">
        <img src={NOT_ICON} alt="NOT" className="mx-auto h-14 w-14 rounded-full" />
        <p className="tabular mt-2 text-3xl font-bold">{fmt(me.balance, 3)} NOT</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-gradient-primary transition-all" style={{ width: `${pct * 100}%` }} />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Minimum withdrawal {MIN_WITHDRAW} NOT</p>
      </GlassCard>

      <GlassCard className="space-y-3">
        <p className="font-bold">Request withdrawal</p>
        <Suspense fallback={null}><TonKit onAddress={(a) => setAddress(a)} /></Suspense>
        <input dir="ltr" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="UQ… TON wallet address"
          className="w-full rounded-2xl border border-glass-border bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        <div className="flex gap-2">
          <input dir="ltr" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={`${MIN_WITHDRAW}`}
            className="tabular flex-1 rounded-2xl border border-glass-border bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
          <PillButton tone="ghost" className="text-xs" onClick={() => setAmount(String(Math.floor(me.balance)))}>Max</PillButton>
        </div>
        <PillButton className="w-full" onClick={submit} disabled={Number(amount) < MIN_WITHDRAW || Number(amount) > me.balance || address.length < 48 || adStep > 0}>{adStep ? `Ad ${adStep} of ${WITHDRAW_ADS}…` : `Watch ${WITHDRAW_ADS} ads & withdraw`}</PillButton>
        <p className="text-center text-xs text-dim">Every withdrawal is reviewed by an admin, then sent automatically.</p>
      </GlassCard>

      {(list ?? []).length > 0 && (
        <GlassCard className="divide-y divide-border p-0">
          {list!.map((w) => (
            <div key={w.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="tabular text-sm font-bold">{fmt(w.amount)} NOT</p>
                <p className="text-[11px] text-muted-foreground">{new Date(w.created_at).toLocaleDateString("en-US")}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${w.status === "paid" ? "bg-success/15 text-success" : w.status === "rejected" ? "bg-destructive/15 text-destructive" : "bg-warning/20 text-foreground"}`}>{STATUS[w.status]}</span>
            </div>
          ))}
        </GlassCard>
      )}
    </div>
  );
}
