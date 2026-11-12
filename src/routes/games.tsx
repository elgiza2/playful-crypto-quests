import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Flag, Play, RotateCcw } from "lucide-react";
import { AppShell, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { finishArcade, recordAd, startGame } from "@/lib/api.functions";
import { ARCADE_MAX_POINTS, ARCADE_REWARD_PER_POINT, GAME_DAILY_CAP, arcadeReward, fmt } from "@/lib/economy";
import { haptic, lockSwipes, showAd, useTelegramBack } from "@/lib/telegram";
import { GAME_ORDER, GAMES, type GameId } from "@/components/games/registry";
import { drawPreview } from "@/components/games/previews";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Games — NotRig" },
      { name: "description", content: "Six arcade games — Stack, Dash, Glow, Breaker, Merge and Pairs — that pay in NOT." },
      { property: "og:title", content: "Games — NotRig" },
      { property: "og:description", content: "Play six clean arcade games and earn Notcoin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="Games"><Games /></AppShell>,
});

const BEST_KEY = (g: GameId) => `notrig-best-${g}`;

function Games() {
  const { data: me, initData } = useMe();
  const [mode, setMode] = useState<GameId | null>(null);
  const exit = useCallback(() => setMode(null), []);
  useTelegramBack(mode ? exit : null);
  if (!me || !initData) return null;
  if (mode) return <Arcade key={mode} game={mode} initData={initData} />;
  const left = Math.max(0, GAME_DAILY_CAP - me.gamesToday);
  return (
    <div>
      <h1 className="font-serif-display text-5xl leading-none">Arcade</h1>
      <p className="mt-2 text-sm text-muted-foreground">{fmt(ARCADE_REWARD_PER_POINT, 2)} NOT per point · {left} rounds left today</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {GAME_ORDER.map((g) => (
          <button key={g} onClick={() => { haptic("light"); setMode(g); }} className="group relative block overflow-hidden rounded-3xl border border-glass-border text-left transition-transform active:scale-[0.97]">
            <Preview game={g} className="h-40" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-background via-background/70 to-transparent p-3 pt-10">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{GAMES[g].tag}</p>
                <p className="font-serif-display text-2xl leading-none">{GAMES[g].title}</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background"><Play className="h-3.5 w-3.5" fill="currentColor" /></span>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-5 text-xs text-dim">A short ad plays before every round. Up to {fmt(arcadeReward(ARCADE_MAX_POINTS), 1)} NOT per round.</p>
    </div>
  );
}

/* Animated card preview; pauses when off-screen. */
function Preview({ game, className = "" }: { game: GameId; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    let raf = 0, visible = true;
    const loop = (t: number) => { if (visible) drawPreview(game, ctx, W, H, t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [game]);
  return <canvas ref={ref} className={`block w-full ${className}`} />;
}

/* ---------- Round flow ---------- */
function Arcade({ game, initData }: { game: GameId; initData: string }) {
  const act = useAction();
  const [phase, setPhase] = useState<"ready" | "playing" | "over">("ready");
  const [session, setSession] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<{ reward: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [best, setBest] = useState(0);
  const ended = useRef(false);
  const scoreRef = useRef(0);
  useEffect(() => { setBest(Number(localStorage.getItem(BEST_KEY(game)) || 0)); }, [game]);
  useEffect(() => { lockSwipes(phase === "playing"); return () => lockSwipes(false); }, [phase]);

  const begin = async () => {
    setBusy(true);
    const r = await act(async () => {
      await showAd();
      await recordAd({ data: { initData, purpose: "game" } });
      return startGame({ data: { initData, game } });
    });
    setBusy(false);
    if (r) { ended.current = false; scoreRef.current = 0; setSession(r.sessionId); setScore(0); setResult(null); setRound((n) => n + 1); setPhase("playing"); }
  };
  const onScore = useCallback((n: number) => { scoreRef.current = n; setScore(n); }, []);
  const over = useCallback(async (final: number) => {
    if (ended.current) return;
    ended.current = true;
    setScore(final);
    setTimeout(() => setPhase("over"), 650);
    setBest((b) => { if (final > b) { localStorage.setItem(BEST_KEY(game), String(final)); return final; } return b; });
    if (!session) return;
    const r = await act(() => finishArcade({ data: { initData, sessionId: session, game, score: final } }));
    setResult({ reward: r ? r.reward : 0 });
  }, [act, game, initData, session]);

  const Comp = GAMES[game].Comp;
  return (
    <div>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{GAMES[game].tag}</p>
          <p className="font-serif-display text-4xl leading-none">{GAMES[game].title}</p>
        </div>
        <div className="flex items-end gap-3">
          {phase === "playing" && (
            <button onClick={() => over(scoreRef.current)} className="mb-0.5 flex items-center gap-1 rounded-full border border-glass-border px-3 py-1.5 text-xs text-muted-foreground active:scale-95">
              <Flag className="h-3.5 w-3.5" />End
            </button>
          )}
          <div className="text-right">
            <p className="tabular text-4xl font-semibold leading-none">{score}</p>
            <p className="tabular text-[11px] text-muted-foreground">Best {best}</p>
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-glass-border">
        {phase === "playing" && session
          ? <Comp key={round} onScore={onScore} onOver={over} />
          : <Preview game={game} className="h-[min(520px,62vh)]" />}
        {phase !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/60 p-6 text-center backdrop-blur-sm">
            {phase === "over" ? (
              <>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Round over</p>
                <p className="font-serif-display mt-1 text-6xl">{score}</p>
                <p className="tabular mt-1 text-sm text-muted-foreground">{result ? `+${fmt(result.reward, 2)} NOT added` : "Saving…"}</p>
              </>
            ) : (
              <p className="max-w-[260px] text-sm text-muted-foreground">{GAMES[game].how}</p>
            )}
            <PillButton className="mt-5 flex items-center gap-2 px-6" onClick={begin} disabled={busy || (phase === "over" && !result)}>
              {phase === "over" ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4" fill="currentColor" />}
              {phase === "over" ? "Play again" : "Watch ad & play"}
            </PillButton>
          </div>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-dim">{fmt(ARCADE_REWARD_PER_POINT, 2)} NOT per point, up to {ARCADE_MAX_POINTS} points per round</p>
    </div>
  );
}
