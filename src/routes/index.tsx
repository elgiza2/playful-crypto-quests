import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Play, Zap, Clock, TrendingUp } from "lucide-react";
import { AppShell, GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { claimMining, getNotPrice, recordAd, startMining } from "@/lib/api.functions";
import { AD_DAILY_CAP, AD_REWARD, NOT_ICON, SESSION_HOURS, fmt, miningAmount } from "@/lib/economy";
import { showAd } from "@/lib/telegram";
import glassCoin from "@/assets/glass-coin.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NotRig — Mine Notcoin in Telegram" },
      { name: "description", content: "Mine NOT for free, complete tasks, play and earn inside Telegram." },
      { property: "og:title", content: "NotRig — Mine Notcoin" },
      { property: "og:description", content: "Mine NOT inside Telegram." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MinePage,
});

function MinePage() {
  return <AppShell title="Welcome back"><Mine /></AppShell>;
}

function Mine() {
  const { data: me, initData } = useMe();
  const act = useAction();
  const [now, setNow] = useState(Date.now());
  const [busy, setBusy] = useState(false);
  const { data: price } = useQuery({ queryKey: ["price"], queryFn: () => getNotPrice(), staleTime: 300_000 });
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!me || !initData) return null;

  const started = me.miningStartedAt ? new Date(me.miningStartedAt).getTime() : 0;
  const endAt = started + SESSION_HOURS * 3600_000;
  const running = !!started && now < endAt;
  const finished = !!started && now >= endAt;
  const mined = miningAmount(me.miningStartedAt, me.rate, now);
  const progress = started ? Math.min(1, (now - started) / (SESSION_HOURS * 3600_000)) : 0;
  const left = Math.max(0, endAt - now);
  const hh = String(Math.floor(left / 3600_000)).padStart(2, "0");
  const mm = String(Math.floor((left % 3600_000) / 60_000)).padStart(2, "0");
  const ss = String(Math.floor((left % 60_000) / 1000)).padStart(2, "0");

  const start = async () => {
    setBusy(true);
    await act(async () => {
      await showAd();
      await recordAd({ data: { initData, purpose: "mining" } });
      return startMining({ data: { initData } });
    }, () => "Mining started");
    setBusy(false);
  };
  const claim = async () => {
    setBusy(true);
    await act(() => claimMining({ data: { initData } }), (r) => `+${fmt(r.amount, 3)} NOT`);
    setBusy(false);
  };
  const adReward = async () => {
    setBusy(true);
    await act(async () => { await showAd(); return recordAd({ data: { initData, purpose: "reward" } }); },
      (r) => (r.reward ? `+${r.reward} NOT` : "Thanks for watching"));
    setBusy(false);
  };

  const R = 112, C = 2 * Math.PI * R;

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-col items-center pb-6 pt-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Your balance</p>
        <p className="tabular text-gradient mt-1 text-5xl font-extrabold tracking-tight">{fmt(me.balance, 3)} <span className="text-lg text-muted-foreground">NOT</span></p>
        {price?.usd ? <p dir="ltr" className="tabular mt-1 text-xs text-muted-foreground">≈ ${fmt(me.balance * price.usd, 4)} · 1 NOT = ${price.usd.toFixed(6)}</p> : null}

        <div className="relative my-6 h-64 w-64">
          {running && <div className="absolute inset-6 rounded-full bg-primary/20 animate-pulse-ring" />}
          <svg viewBox="0 0 256 256" className="absolute inset-0 -rotate-90">
            <circle cx="128" cy="128" r={R} fill="none" stroke="var(--color-muted)" strokeWidth="10" />
            <circle cx="128" cy="128" r={R} fill="none" stroke="var(--color-primary)" strokeWidth="10" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - progress)} className="transition-all duration-1000" />
          </svg>
          <div className="glass absolute inset-8 flex flex-col items-center justify-center rounded-full">
            <img src={glassCoin} alt="" width={1024} height={1024} className={`-mt-6 mb-1 h-24 w-24 drop-shadow-2xl ${running ? "animate-floaty" : ""}`} />
            <p className="tabular text-2xl font-bold">{fmt(mined, 4)}</p>
            <p className="text-xs text-muted-foreground">{running ? `${hh}:${mm}:${ss}` : finished ? "Ready to claim" : "Idle"}</p>
          </div>
        </div>

        {finished ? (
          <PillButton tone="success" className="w-full py-4 text-base" onClick={claim} disabled={busy}>Claim {fmt(mined, 3)} NOT</PillButton>
        ) : running ? (
          <PillButton tone="ghost" className="w-full py-4 text-base" disabled>Mining in progress…</PillButton>
        ) : (
          <PillButton className="flex w-full items-center justify-center gap-2 py-4 text-base" onClick={start} disabled={busy}>
            <Play className="h-4 w-4" /> Watch ad & start mining
          </PillButton>
        )}
      </GlassCard>

      <div className="grid grid-cols-3 gap-3">
        <Stat icon={<Zap className="h-4 w-4 text-warning" />} label="Speed" value={`${fmt(me.rate, 2)}/h`} />
        <Stat icon={<Clock className="h-4 w-4 text-primary" />} label="Session" value={`${SESSION_HOURS}h`} />
        <Stat icon={<TrendingUp className="h-4 w-4 text-success" />} label="Mined" value={fmt(me.totalMined, 1)} />
      </div>

      <GlassCard className="flex items-center justify-between gap-3">
        <div>
          <p className="font-bold">Quick ad = +{AD_REWARD} NOT</p>
          <p className="text-xs text-muted-foreground">{Math.min(me.adsToday, AD_DAILY_CAP)}/{AD_DAILY_CAP} today</p>
        </div>
        <PillButton tone="warm" onClick={adReward} disabled={busy || me.adsToday >= AD_DAILY_CAP}>Watch</PillButton>
      </GlassCard>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <GlassCard className="p-3">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">{icon}{label}</div>
      <p className="tabular mt-1 text-sm font-bold">{value}</p>
    </GlassCard>
  );
}
