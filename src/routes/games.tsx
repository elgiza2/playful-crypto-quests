import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Play, Sparkles, Target } from "lucide-react";
import { AppShell, GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { finishRush, recordAd, startGame } from "@/lib/api.functions";
import { GAME_DAILY_CAP, NOT_ICON, RUSH_SECONDS, SPIN_PRIZES, fmt, rushReward } from "@/lib/economy";
import { haptic, showAd } from "@/lib/telegram";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "الألعاب — NotRig" },
      { name: "description", content: "العب Coin Rush وعجلة الحظ واجمع عملات NOT." },
      { property: "og:title", content: "الألعاب — NotRig" },
      { property: "og:description", content: "ألعاب سريعة بمكافآت NOT." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="الألعاب"><Games /></AppShell>,
});

function Games() {
  const { data: me, initData } = useMe();
  const [mode, setMode] = useState<null | "rush" | "spin">(null);
  if (!me || !initData) return null;
  if (mode === "rush") return <Rush initData={initData} onExit={() => setMode(null)} />;
  if (mode === "spin") return <Spin initData={initData} onExit={() => setMode(null)} />;
  return (
    <div className="space-y-4">
      <GlassCard className="text-center text-sm text-muted-foreground">
        قبل كل جولة شاهد إعلانًا قصيرًا · <b className="text-foreground">{me.gamesToday}/{GAME_DAILY_CAP}</b> اليوم
      </GlassCard>
      <GameCard tone="bg-gradient-primary" icon={<Target className="h-7 w-7" />} title="Coin Rush" desc={`اضغط على العملات خلال ${RUSH_SECONDS} ثانية · حتى 3.2 NOT`} onPlay={() => setMode("rush")} />
      <GameCard tone="bg-gradient-warm" icon={<Sparkles className="h-7 w-7" />} title="عجلة الحظ" desc="لفّة واحدة · حتى 5 NOT" onPlay={() => setMode("spin")} />
    </div>
  );
}

function GameCard({ tone, icon, title, desc, onPlay }: { tone: string; icon: React.ReactNode; title: string; desc: string; onPlay: () => void }) {
  return (
    <GlassCard className="flex items-center gap-4">
      <div className={`flex h-16 w-16 items-center justify-center rounded-3xl text-primary-foreground ${tone}`}>{icon}</div>
      <div className="flex-1">
        <p className="text-lg font-bold">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <PillButton onClick={onPlay} className="px-4"><Play className="h-4 w-4" /></PillButton>
    </GlassCard>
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

function Rush({ initData, onExit }: { initData: string; onExit: () => void }) {
  const start = useStartRound(initData);
  const act = useAction();
  const [session, setSession] = useState<string | null>(null);
  const [time, setTime] = useState(RUSH_SECONDS);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState<{ id: number; x: number; y: number }[]>([]);
  const [result, setResult] = useState<number | null>(null);
  const idRef = useRef(0);
  const scoreRef = useRef(0);

  useEffect(() => {
    if (!session) return;
    const t = setInterval(() => setTime((v) => v - 1), 1000);
    const s = setInterval(() => {
      setCoins((c) => [...c.slice(-6), { id: ++idRef.current, x: 8 + Math.random() * 76, y: 8 + Math.random() * 76 }]);
    }, 420);
    return () => { clearInterval(t); clearInterval(s); };
  }, [session]);

  useEffect(() => {
    if (session && time <= 0) {
      const sid = session; setSession(null); setCoins([]);
      act(() => finishRush({ data: { initData, sessionId: sid, score: scoreRef.current } }), (r) => (r.reward ? `+${r.reward} NOT` : undefined))
        .then((r) => setResult(r?.reward ?? 0));
    }
  }, [time, session]);

  const begin = async () => {
    const r = await start("rush");
    if (!r) return;
    scoreRef.current = 0; setScore(0); setTime(RUSH_SECONDS); setResult(null); setSession(r.sessionId);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <PillButton tone="ghost" className="py-2 text-xs" onClick={onExit}>رجوع</PillButton>
        <div className="glass tabular rounded-full px-4 py-1.5 text-sm font-bold">⏱ {Math.max(0, time)} · 🎯 {score}</div>
      </div>
      <div className="glass relative h-[420px] overflow-hidden rounded-3xl">
        {coins.map((c) => (
          <button key={c.id} aria-label="coin" className="animate-pop absolute h-14 w-14" style={{ left: `${c.x}%`, top: `${c.y}%` }}
            onPointerDown={() => { haptic("light"); scoreRef.current++; setScore(scoreRef.current); setCoins((cs) => cs.filter((x) => x.id !== c.id)); }}>
            <img src={NOT_ICON} alt="" className="h-full w-full rounded-full shadow-lg" draggable={false} />
          </button>
        ))}
        {!session && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            {result !== null && <p className="text-2xl font-bold">+{fmt(result)} NOT</p>}
            <p className="text-sm text-muted-foreground">{result !== null ? `نتيجتك ${score} · ${fmt(rushReward(score))} NOT` : "اضغط على أكبر عدد من العملات"}</p>
            <PillButton onClick={begin} className="flex items-center gap-2"><Play className="h-4 w-4" />{result !== null ? "جولة جديدة (إعلان)" : "ابدأ (إعلان)"}</PillButton>
          </div>
        )}
      </div>
    </div>
  );
}

function Spin({ initData, onExit }: { initData: string; onExit: () => void }) {
  const start = useStartRound(initData);
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState<number | null>(null);
  const seg = 360 / SPIN_PRIZES.length;
  const colors = ["var(--color-primary)", "var(--color-success)", "var(--color-warning)", "var(--color-chart-5)"];

  const go = async () => {
    setWon(null);
    const r = await start("spin");
    if (!r) return;
    setSpinning(true);
    const target = 360 * 6 + (360 - (r.prizeIndex * seg + seg / 2));
    setAngle((a) => a - (a % 360) + target);
    setTimeout(() => { setSpinning(false); setWon(r.reward); haptic("success"); }, 4200);
  };

  const gradient = SPIN_PRIZES.map((_, i) => `${colors[i % colors.length]} ${i * seg}deg ${(i + 1) * seg}deg`).join(",");

  return (
    <div className="space-y-4">
      <PillButton tone="ghost" className="py-2 text-xs" onClick={onExit}>رجوع</PillButton>
      <GlassCard className="flex flex-col items-center gap-5 py-8">
        <div className="relative h-72 w-72">
          <div className="absolute -top-2 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-[12px] border-t-[20px] border-x-transparent border-t-foreground" />
          <div className="h-full w-full rounded-full border-4 border-glass-border shadow-xl"
            style={{ background: `conic-gradient(${gradient})`, transform: `rotate(${angle}deg)`, transition: "transform 4s cubic-bezier(0.15,0.85,0.2,1)" }}>
            {SPIN_PRIZES.map((p, i) => (
              <div key={i} className="absolute inset-0 flex justify-center pt-5 text-sm font-bold text-primary-foreground" style={{ transform: `rotate(${i * seg + seg / 2}deg)` }}>{p}</div>
            ))}
          </div>
          <div className="glass absolute inset-[38%] flex items-center justify-center rounded-full">
            <img src={NOT_ICON} alt="" className="h-10 w-10 rounded-full" />
          </div>
        </div>
        {won !== null && <p className="animate-pop text-2xl font-bold">+{won} NOT 🎉</p>}
        <PillButton tone="warm" onClick={go} disabled={spinning} className="flex w-full items-center justify-center gap-2"><Play className="h-4 w-4" />لفّ العجلة (إعلان)</PillButton>
      </GlassCard>
    </div>
  );
}
