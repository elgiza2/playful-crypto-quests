import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight, Sparkles, Target } from "lucide-react";
import { ServerArt } from "@/components/ServerArt";
import { AppShell, GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { finishRush, recordAd, startGame } from "@/lib/api.functions";
import { GAME_DAILY_CAP, NOT_ICON, RUSH_SECONDS, SPIN_PRIZES, fmt, rushReward } from "@/lib/economy";
import { haptic, showAd, useTelegramBack } from "@/lib/telegram";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Games — NotRig" },
      { name: "description", content: "Play Coin Rush and Lucky Spin to collect NOT." },
      { property: "og:title", content: "Games — NotRig" },
      { property: "og:description", content: "Quick games with NOT rewards." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="Games"><Games /></AppShell>,
});

function Games() {
  const { data: me, initData } = useMe();
  const [mode, setMode] = useState<null | "rush" | "spin">(null);
  const exit = useCallback(() => setMode(null), []);
  useTelegramBack(mode ? exit : null);
  if (!me || !initData) return null;
  if (mode === "rush") return <Rush initData={initData} />;
  if (mode === "spin") return <Spin initData={initData} />;
  const left = Math.max(0, GAME_DAILY_CAP - me.gamesToday);
  return (
    <div>
      <h1 className="font-serif-display text-5xl leading-none">Play &amp; earn</h1>
      <p className="mt-2 text-sm text-muted-foreground">Two quick games. {left} rounds left today.</p>
      <div className="mt-6 space-y-3">
        <GameTile n="01" title="Coin Rush" desc={`Tap falling coins for ${RUSH_SECONDS} seconds`} prize="Up to 3.2 NOT" art={<ServerArt tier={4} size={64} />} onPlay={() => setMode("rush")} />
        <GameTile n="02" title="Lucky Spin" desc="One spin, an instant prize" prize="Up to 5 NOT" art={<ServerArt tier={3} size={64} />} onPlay={() => setMode("spin")} />
      </div>
      <p className="mt-5 text-xs text-dim">A short ad plays before every round.</p>
    </div>
  );
}

function GameTile({ n, title, desc, prize, art, onPlay }: { n: string; title: string; desc: string; prize: string; art: React.ReactNode; onPlay: () => void }) {
  return (
    <button onClick={onPlay} className="glass flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-transform active:scale-[0.98]">
      <div className="shrink-0">{art}</div>
      <div className="min-w-0 flex-1">
        <p className="tabular text-[11px] text-dim">{n}</p>
        <p className="font-serif-display text-2xl leading-tight">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="tabular whitespace-nowrap text-[11px] text-muted-foreground">{prize}</span>
        <span className="rounded-lg bg-gradient-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">Play</span>
      </div>
    </button>
  );
}

function useStartRound(initData: string) {
  const act = useAction();
  return (game: "rush" | "spin") =>
    act(async () => {
      await showAd();
      await recordAd({ data: { initData, purpose: "game" } });
      return startGame({ data: { initData, game } });
    });
}

type Coin = { id: number; x: number; y: number; born: number };

function Rush({ initData }: { initData: string }) {
  const start = useStartRound(initData);
  const act = useAction();
  const [session, setSession] = useState<string | null>(null);
  const [time, setTime] = useState(RUSH_SECONDS);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [pops, setPops] = useState<{ id: number; x: number; y: number }[]>([]);
  const [result, setResult] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const idRef = useRef(0);
  const scoreRef = useRef(0);

  useEffect(() => {
    if (!session) return;
    const t = setInterval(() => setTime((v) => v - 1), 1000);
    const s = setInterval(() => {
      const now = Date.now();
      setCoins((c) => [...c.filter((x) => now - x.born < 1400), { id: ++idRef.current, x: 6 + Math.random() * 74, y: 6 + Math.random() * 74, born: now }]);
    }, 380);
    return () => { clearInterval(t); clearInterval(s); };
  }, [session]);

  useEffect(() => {
    if (session && time <= 0) {
      const sid = session; setSession(null); setCoins([]);
      act(() => finishRush({ data: { initData, sessionId: sid, score: scoreRef.current } }), () => "ok").then((r) => setResult(r?.reward ?? 0));
    }
  }, [time, session]);

  const begin = async () => {
    setBusy(true);
    const r = await start("rush");
    setBusy(false);
    if (!r) return;
    scoreRef.current = 0; setScore(0); setTime(RUSH_SECONDS); setResult(null); setSession(r.sessionId);
  };

  const tap = (c: Coin) => {
    haptic("light");
    scoreRef.current++; setScore(scoreRef.current);
    setCoins((cs) => cs.filter((x) => x.id !== c.id));
    setPops((p) => [...p.slice(-6), { id: c.id, x: c.x, y: c.y }]);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <GlassCard className="p-3 text-center"><p className="text-[11px] uppercase tracking-widest text-muted-foreground">Score</p><p className="tabular text-2xl font-extrabold">{score}</p></GlassCard>
        <GlassCard className="p-3 text-center"><p className="text-[11px] uppercase tracking-widest text-muted-foreground">Reward</p><p className="tabular text-2xl font-extrabold">{fmt(rushReward(score))}</p></GlassCard>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-gradient-primary transition-all duration-1000 ease-linear" style={{ width: `${session ? (time / RUSH_SECONDS) * 100 : 0}%` }} />
      </div>
      <div className="glass relative h-[440px] touch-none select-none overflow-hidden rounded-[28px]">
        {coins.map((c) => (
          <button key={c.id} aria-label="coin" className="animate-pop absolute h-16 w-16" style={{ left: `${c.x}%`, top: `${c.y}%` }} onPointerDown={() => tap(c)}>
            <img src={NOT_ICON} alt="" draggable={false} className="h-full w-full rounded-full ring-2 ring-glass-border shadow-xl" />
          </button>
        ))}
        {pops.map((p) => (
          <span key={`p${p.id}`} className="pointer-events-none absolute animate-float-up text-lg font-extrabold text-success" style={{ left: `${p.x + 4}%`, top: `${p.y - 4}%` }}>+1</span>
        ))}
        {!session && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
            {result !== null ? (
              <>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">You earned</p>
                <p className="text-gradient text-5xl font-extrabold">+{fmt(result)}</p>
                <p className="text-sm text-muted-foreground">NOT · score {score}</p>
              </>
            ) : (
              <>
                <div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-gradient-primary text-primary-foreground shadow-lg"><Target className="h-9 w-9" /></div>
                <p className="text-xl font-extrabold">Coin Rush</p>
                <p className="text-sm text-muted-foreground">Tap as many coins as you can in {RUSH_SECONDS} seconds.</p>
              </>
            )}
            <PillButton onClick={begin} disabled={busy} className="w-full max-w-xs py-4">{result !== null ? "Play again" : "Play"}</PillButton>
          </div>
        )}
      </div>
    </div>
  );
}

function Spin({ initData }: { initData: string }) {
  const start = useStartRound(initData);
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState<number | null>(null);
  const n = SPIN_PRIZES.length;
  const seg = 360 / n;

  const go = async () => {
    setWon(null); setSpinning(true);
    const r = await start("spin");
    if (!r) { setSpinning(false); return; }
    const target = 360 * 7 + (360 - (r.prizeIndex * seg + seg / 2));
    setAngle((a) => a - (a % 360) + target);
    setTimeout(() => { setSpinning(false); setWon(r.reward); haptic("success"); }, 4600);
  };

  const gradient = SPIN_PRIZES.map((_, i) => `${i % 2 ? "oklch(1 0 0 / 0.06)" : "oklch(1 0 0 / 0.14)"} ${i * seg}deg ${(i + 1) * seg}deg`).join(",");

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-col items-center gap-6 py-8">
        <div className="relative h-72 w-72">
          <div className="absolute -top-3 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-[11px] border-t-[18px] border-x-transparent border-t-primary drop-shadow-lg" />
          <div className="absolute inset-0 rounded-full bg-gradient-pink opacity-40 blur-2xl" />
          <div className="relative h-full w-full rounded-full ring-1 ring-glass-border"
            style={{ background: `conic-gradient(${gradient})`, transform: `rotate(${angle}deg)`, transition: "transform 4.4s cubic-bezier(0.12,0.9,0.18,1)" }}>
            {SPIN_PRIZES.map((p, i) => (
              <div key={i} className="absolute inset-0 flex justify-center pt-6" style={{ transform: `rotate(${i * seg + seg / 2}deg)` }}>
                <span className="tabular text-base font-extrabold">{p}</span>
              </div>
            ))}
            {SPIN_PRIZES.map((_, i) => (
              <div key={`l${i}`} className="absolute left-1/2 top-0 h-1/2 w-px origin-bottom bg-glass-border" style={{ transform: `rotate(${i * seg}deg)` }} />
            ))}
          </div>
          <div className="glass absolute inset-[36%] flex items-center justify-center rounded-full">
            <img src={NOT_ICON} alt="" className="h-12 w-12 rounded-full" />
          </div>
        </div>
        <div className="h-12 text-center">
          {won !== null ? (
            <p className="animate-pop text-gradient text-4xl font-extrabold">+{won} NOT</p>
          ) : (
            <p className="text-sm text-muted-foreground">{spinning ? "Spinning…" : "Win up to 5 NOT"}</p>
          )}
        </div>
        <PillButton tone="pink" onClick={go} disabled={spinning} className="w-full py-4">{won !== null ? "Spin again" : "Spin"}</PillButton>
      </GlassCard>
    </div>
  );
}
