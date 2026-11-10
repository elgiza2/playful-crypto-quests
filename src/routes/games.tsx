import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { AppShell, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { finishArcade, recordAd, startGame } from "@/lib/api.functions";
import { ARCADE_MAX_POINTS, ARCADE_REWARD_PER_POINT, GAME_DAILY_CAP, arcadeReward, fmt } from "@/lib/economy";
import { haptic, showAd, useTelegramBack } from "@/lib/telegram";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Games — NotRig" },
      { name: "description", content: "Play Stack and Dash to earn NOT." },
      { property: "og:title", content: "Games — NotRig" },
      { property: "og:description", content: "Arcade games that pay in Notcoin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="Games"><Games /></AppShell>,
});

type GameId = "stack" | "dash";
const GAMES: Record<GameId, { title: string; tag: string; how: string }> = {
  stack: { title: "Stack", tag: "Precision", how: "Tap to drop each glass slab. Line them up perfectly to keep the tower wide." },
  dash: { title: "Dash", tag: "Reflex", how: "Tap to lift the light orb through the gaps. Don't touch the pillars." },
};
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
      <div className="mt-6 space-y-4">
        {(Object.keys(GAMES) as GameId[]).map((g) => (
          <button key={g} onClick={() => setMode(g)} className="group relative block w-full overflow-hidden rounded-3xl border border-glass-border text-left transition-transform active:scale-[0.98]">
            <Preview game={g} />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-background via-background/70 to-transparent p-5 pt-16">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{GAMES[g].tag}</p>
                <p className="font-serif-display text-4xl leading-none">{GAMES[g].title}</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background"><Play className="h-4 w-4" fill="currentColor" />Play</span>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-5 text-xs text-dim">A short ad plays before every round. Up to {fmt(arcadeReward(ARCADE_MAX_POINTS), 1)} NOT per round.</p>
    </div>
  );
}

/* ---------- Animated card previews (attract mode) ---------- */
function Preview({ game }: { game: GameId }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    let raf = 0;
    const loop = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      bg(ctx, W, H, t / 1000);
      if (game === "stack") {
        for (let i = 0; i < 9; i++) {
          const w = 150 - i * 6, y = H - 26 - i * 20, x = W / 2 - w / 2 + (i === 8 ? Math.sin(t / 500) * 70 : 0);
          slab(ctx, x, y, w, 18, 200 + i * 14);
        }
      } else {
        const sp = t / 12;
        for (let i = 0; i < 4; i++) {
          const x = ((i * 130 - sp) % 520 + 520) % 520 - 40, gy = 70 + Math.sin(i * 2.1) * 30;
          pillar(ctx, x, 0, 34, gy, i); pillar(ctx, x, gy + 90, 34, H - gy - 90, i);
        }
        orb(ctx, W * 0.3, H / 2 + Math.sin(t / 300) * 30, 11);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [game]);
  return <canvas ref={ref} className="block h-52 w-full" />;
}

/* ---------- Shared drawing ---------- */
function bg(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#1b1b22"); g.addColorStop(1, "#111114");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const x = (i * 97.3) % W, y = (i * 53.7 + t * (4 + (i % 3) * 3)) % H;
    ctx.fillStyle = `rgba(255,255,255,${0.08 + (i % 4) * 0.05})`;
    ctx.fillRect(x, H - y, 1.2, 1.2);
  }
}
function slab(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, hue: number, glow = 0) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, `hsla(${hue},90%,70%,0.95)`); g.addColorStop(1, `hsla(${hue + 40},90%,58%,0.95)`);
  ctx.save();
  if (glow) { ctx.shadowColor = `hsla(${hue},100%,70%,${glow})`; ctx.shadowBlur = 24; }
  ctx.fillStyle = g; roundRect(ctx, x, y, w, h, 4); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(x + 3, y + 2, Math.max(0, w - 6), 2);
}
function pillar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, i: number) {
  if (h <= 0) return;
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, "rgba(255,255,255,0.05)"); g.addColorStop(0.5, "rgba(255,255,255,0.16)"); g.addColorStop(1, "rgba(255,255,255,0.04)");
  ctx.fillStyle = g; roundRect(ctx, x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = `hsla(${190 + i * 40},90%,70%,0.6)`; ctx.lineWidth = 1.2; roundRect(ctx, x, y, w, h, 8); ctx.stroke();
}
function orb(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(150,220,255,0.9)"); g.addColorStop(1, "rgba(120,140,255,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, Math.PI * 2); ctx.fill();
}
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + rr, y); ctx.arcTo(x + w, y, x + w, y + h, rr); ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr); ctx.arcTo(x, y, x + w, y, rr); ctx.closePath();
}

/* ---------- Round flow ---------- */
function Arcade({ game, initData }: { game: GameId; initData: string }) {
  const act = useAction();
  const [phase, setPhase] = useState<"ready" | "playing" | "over">("ready");
  const [session, setSession] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<{ reward: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [best, setBest] = useState(0);
  useEffect(() => { setBest(Number(localStorage.getItem(BEST_KEY(game)) || 0)); }, [game]);

  const begin = async () => {
    setBusy(true);
    const r = await act(async () => {
      await showAd();
      await recordAd({ data: { initData, purpose: "game" } });
      return startGame({ data: { initData, game } });
    });
    setBusy(false);
    if (r) { setSession(r.sessionId); setScore(0); setResult(null); setPhase("playing"); }
  };
  const over = async (final: number) => {
    setPhase("over"); haptic("error");
    if (final > best) { setBest(final); localStorage.setItem(BEST_KEY(game), String(final)); }
    if (!session) return;
    const r = await act(() => finishArcade({ data: { initData, sessionId: session, game, score: final } }));
    if (r) setResult({ reward: r.reward });
  };

  return (
    <div>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{GAMES[game].tag}</p>
          <p className="font-serif-display text-4xl leading-none">{GAMES[game].title}</p>
        </div>
        <div className="text-right">
          <p className="tabular text-4xl font-semibold leading-none">{score}</p>
          <p className="tabular text-[11px] text-muted-foreground">Best {best}</p>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-glass-border">
        {phase === "playing" && session
          ? (game === "stack" ? <StackGame onScore={setScore} onOver={over} /> : <DashGame onScore={setScore} onOver={over} />)
          : <Preview game={game} />}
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
            <PillButton className="mt-5 flex items-center gap-2 px-6" onClick={begin} disabled={busy}>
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

function useCanvas(draw: (ctx: CanvasRenderingContext2D, W: number, H: number, dt: number, t: number) => boolean | void, onTap: () => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw); drawRef.current = draw;
  const tapRef = useRef(onTap); tapRef.current = onTap;
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    let raf = 0, last = performance.now(), stop = false;
    const loop = (t: number) => {
      const dt = Math.min((t - last) / 16.67, 3); last = t;
      if (drawRef.current(ctx, W, H, dt, t / 1000) === false) stop = true;
      if (!stop) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const tap = (e: PointerEvent) => { e.preventDefault(); tapRef.current(); };
    cv.addEventListener("pointerdown", tap);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener("pointerdown", tap); };
  }, []);
  return ref;
}

/* ---------- Stack ---------- */
type Slab = { x: number; w: number; hue: number };
function StackGame({ onScore, onOver }: { onScore: (n: number) => void; onOver: (n: number) => void }) {
  const st = useRef({ init: false, tower: [] as Slab[], cur: { x: 0, w: 0, hue: 200 }, dir: 1, speed: 2.2, cam: 0, falling: [] as { x: number; y: number; w: number; vy: number; hue: number }[], flash: 0, dead: false, score: 0, W: 0 });
  const SH = 22;
  const ref = useCanvas((ctx, W, H, dt, t) => {
    const s = st.current;
    if (!s.init) { s.init = true; s.W = W; const w = W * 0.55; s.tower = [{ x: W / 2 - w / 2, w, hue: 200 }]; s.cur = { x: 0, w, hue: 214 }; }
    if (!s.dead) {
      s.cur.x += s.dir * s.speed * dt;
      if (s.cur.x + s.cur.w > W + 10) s.dir = -1; if (s.cur.x < -10) s.dir = 1;
    }
    const target = Math.max(0, (s.tower.length - 9) * SH);
    s.cam += (target - s.cam) * 0.1 * dt;
    bg(ctx, W, H, t);
    const base = H - 30 + s.cam;
    s.tower.forEach((b, i) => slab(ctx, b.x, base - i * SH, b.w, SH - 2, b.hue, i === s.tower.length - 1 ? s.flash : 0));
    if (!s.dead) slab(ctx, s.cur.x, base - s.tower.length * SH, s.cur.w, SH - 2, s.cur.hue, 0.5);
    s.falling = s.falling.filter((f) => f.y < H + 50);
    for (const f of s.falling) { f.vy += 0.5 * dt; f.y += f.vy * dt; ctx.globalAlpha = 0.7; slab(ctx, f.x, f.y, f.w, SH - 2, f.hue); ctx.globalAlpha = 1; }
    s.flash = Math.max(0, s.flash - 0.03 * dt);
    return !(s.dead && s.falling.length === 0);
  }, () => {
    const s = st.current; if (s.dead) return;
    const top = s.tower[s.tower.length - 1]!;
    const y = (H0: number) => H0;
    void y;
    const diff = s.cur.x - top.x;
    if (Math.abs(diff) < 5) {
      s.cur.x = top.x; s.flash = 1; haptic("success");
    } else {
      const left = Math.max(s.cur.x, top.x), right = Math.min(s.cur.x + s.cur.w, top.x + top.w);
      const ow = right - left;
      const baseY = 0; void baseY;
      if (ow <= 0) {
        s.dead = true;
        s.falling.push({ x: s.cur.x, y: 0, w: s.cur.w, vy: 0, hue: s.cur.hue });
        // place fall from current row position
        const canvasH = (ref.current?.clientHeight ?? 520);
        s.falling[s.falling.length - 1]!.y = canvasH - 30 + s.cam - s.tower.length * SH;
        onOver(s.score); return;
      }
      const canvasH = (ref.current?.clientHeight ?? 520);
      const rowY = canvasH - 30 + s.cam - s.tower.length * SH;
      const cutX = diff > 0 ? right : s.cur.x, cutW = s.cur.w - ow;
      s.falling.push({ x: cutX, y: rowY, w: cutW, vy: 0, hue: s.cur.hue });
      s.cur.x = left; s.cur.w = ow; haptic("light");
    }
    s.tower.push({ ...s.cur });
    s.score++; onScore(s.score);
    s.speed = Math.min(6, 2.2 + s.score * 0.12);
    s.cur = { x: s.dir > 0 ? -s.cur.w + 10 : s.W - 10, w: s.cur.w, hue: (s.cur.hue + 12) % 360 };
  });
  return <canvas ref={ref} className="block h-[520px] w-full touch-none" />;
}

/* ---------- Dash ---------- */
function DashGame({ onScore, onOver }: { onScore: (n: number) => void; onOver: (n: number) => void }) {
  const st = useRef({ y: 0, vy: 0, started: false, pipes: [] as { x: number; gap: number; passed: boolean; i: number }[], n: 0, dead: false, score: 0, trail: [] as { x: number; y: number }[], deadT: 0 });
  const GAP = 150, PW = 46;
  const ref = useCanvas((ctx, W, H, dt, t) => {
    const s = st.current;
    if (!s.y) { s.y = H / 2; for (let i = 0; i < 3; i++) s.pipes.push({ x: W + 60 + i * 200, gap: 100 + Math.random() * (H - 200 - GAP), passed: false, i: s.n++ }); }
    const speed = 2.6 + Math.min(2, s.score * 0.06);
    if (s.started && !s.dead) {
      s.vy += 0.42 * dt; s.y += s.vy * dt;
      for (const p of s.pipes) {
        p.x -= speed * dt;
        if (!p.passed && p.x + PW < W * 0.3) { p.passed = true; s.score++; onScore(s.score); haptic("light"); }
      }
      if (s.pipes[0]!.x < -PW) { s.pipes.shift(); const lx = s.pipes[s.pipes.length - 1]!.x; s.pipes.push({ x: lx + 200, gap: 70 + Math.random() * (H - 140 - GAP), passed: false, i: s.n++ }); }
      const ox = W * 0.3, r = 10;
      const hit = s.y < r || s.y > H - r || s.pipes.some((p) => ox + r > p.x && ox - r < p.x + PW && (s.y - r < p.gap || s.y + r > p.gap + GAP));
      if (hit) { s.dead = true; onOver(s.score); }
    }
    if (s.dead) s.deadT += dt;
    bg(ctx, W, H, t);
    for (const p of s.pipes) { pillar(ctx, p.x, -10, PW, p.gap + 10, p.i); pillar(ctx, p.x, p.gap + GAP, PW, H - p.gap - GAP + 10, p.i); }
    s.trail.push({ x: W * 0.3, y: s.y }); if (s.trail.length > 18) s.trail.shift();
    s.trail.forEach((p, i) => { ctx.fillStyle = `rgba(150,210,255,${(i / s.trail.length) * 0.25})`; ctx.beginPath(); ctx.arc(p.x - (s.trail.length - i) * speed, p.y, 6 * (i / s.trail.length), 0, Math.PI * 2); ctx.fill(); });
    orb(ctx, W * 0.3, s.y + (s.started ? 0 : Math.sin(t * 4) * 6), s.dead ? 10 + s.deadT * 2 : 10);
    if (!s.started) { ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.font = "500 14px Geist, sans-serif"; ctx.textAlign = "center"; ctx.fillText("Tap to start", W / 2, H * 0.75); }
    return !(s.dead && s.deadT > 30);
  }, () => {
    const s = st.current; if (s.dead) return;
    s.started = true; s.vy = -7.2;
  });
  return <canvas ref={ref} className="block h-[520px] w-full touch-none" />;
}
