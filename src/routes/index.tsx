import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Play } from "lucide-react";
import { AppShell, PillButton } from "@/components/AppShell";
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
  return <AppShell title="NotRig"><Mine /></AppShell>;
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

  const R = 118, C = 2 * Math.PI * R;

  return (
    <div>
      <p className="text-xs text-muted-foreground">Balance</p>
      <p className="tabular font-serif-display mt-1 text-6xl leading-none">{fmt(me.balance, 3)}<span className="ms-2 font-sans text-base tracking-normal text-muted-foreground">NOT</span></p>
      {price?.usd ? <p dir="ltr" className="tabular mt-2 text-xs text-dim">≈ ${fmt(me.balance * price.usd, 4)} · 1 NOT = ${price.usd.toFixed(6)}</p> : null}

      <div className="relative mx-auto my-8 h-64 w-64">
        <svg viewBox="0 0 256 256" className="absolute inset-0 -rotate-90">
          <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--color-primary)" /><stop offset="1" stopColor="var(--color-success)" /></linearGradient></defs>
          <circle cx="128" cy="128" r={R} fill="none" stroke="var(--color-border)" strokeWidth="1" />
          {Array.from({ length: 60 }, (_, i) => (
            <line key={i} x1="128" y1="18" x2="128" y2={i % 5 ? "22" : "26"} stroke="var(--color-border)" strokeWidth="1" transform={`rotate(${i * 6} 128 128)`} />
          ))}
          <circle cx="128" cy="128" r={R} fill="none" stroke="url(#ring)" strokeWidth="3" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - progress)} className="transition-all duration-1000" />
        </svg>
        <div className="absolute inset-10 flex flex-col items-center justify-center rounded-full border border-glass-border bg-glass backdrop-blur-xl">
          <img src={glassCoin} alt="" width={1024} height={1024} className={`h-16 w-16 ${running ? "animate-floaty" : "opacity-80"}`} />
          <p className="tabular mt-2 text-2xl font-semibold">{fmt(mined, 4)}</p>
          <p className="tabular text-[11px] text-muted-foreground">{running ? `${hh}:${mm}:${ss}` : finished ? "Ready to claim" : "Not mining"}</p>
        </div>
      </div>

      {finished ? (
        <PillButton tone="success" className="w-full py-4 text-base" onClick={claim} disabled={busy}>Claim {fmt(mined, 3)} NOT</PillButton>
      ) : running ? (
        <PillButton tone="ghost" className="w-full py-4 text-base" disabled>Mining · {hh}:{mm}:{ss}</PillButton>
      ) : (
        <PillButton className="flex w-full items-center justify-center gap-2 py-4 text-base" onClick={start} disabled={busy}>
          <Play className="h-4 w-4" /> Watch ad to start mining
        </PillButton>
      )}

      <div className="hairline mt-8" />
      <Row label="Speed" value={`${fmt(me.rate, 2)} NOT / hour`} />
      <Row label="Session length" value={`${SESSION_HOURS} hours`} />
      <Row label="Mined all time" value={`${fmt(me.totalMined, 1)} NOT`} />
      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-glass-border bg-glass p-4">
        <div>
          <p className="font-semibold">Quick ad, +{AD_REWARD} NOT</p>
          <p className="tabular text-xs text-muted-foreground">{Math.min(me.adsToday, AD_DAILY_CAP)} of {AD_DAILY_CAP} today</p>
        </div>
        <PillButton tone="warm" onClick={adReward} disabled={busy || me.adsToday >= AD_DAILY_CAP}>Watch</PillButton>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular font-medium">{value}</span>
    </div>
  );
}

