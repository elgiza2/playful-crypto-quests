import { useRef } from "react";
import { haptic } from "@/lib/telegram";
import { bg, label, orb, PLAY_H, roundRect, slab, useCanvas, type GameProps } from "./draw";

type Brick = { x: number; y: number; w: number; h: number; hue: number; alive: boolean };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; hue: number };
const COLS = 7, ROWS = 6, R = 7;

export function BreakerGame({ onScore, onOver }: GameProps) {
  const st = useRef({ init: false, W: 0, H: 0, px: 0, tx: 0, pw: 0, ball: { x: 0, y: 0, vx: 0, vy: 0 }, launched: false, bricks: [] as Brick[], sparks: [] as Spark[], level: 0, score: 0, dead: false, deadT: 0 });

  const build = () => {
    const s = st.current, gap = 6, side = 14, top = 56;
    const w = (s.W - side * 2 - gap * (COLS - 1)) / COLS, h = 16;
    s.bricks = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if (s.level % 2 === 1 && (r + c) % 4 === 3) continue; // patterned levels
      s.bricks.push({ x: side + c * (w + gap), y: top + r * (h + gap), w, h, hue: (190 + r * 26 + s.level * 40) % 360, alive: true });
    }
  };
  const speed = () => { const s = st.current; return Math.min(9.5, 5.2 + s.level * 0.7 + s.score * 0.03); };
  const paddleY = () => st.current.H - 42;

  const ref = useCanvas((ctx, W, H, dt, t) => {
    const s = st.current;
    if (!s.init) { s.init = true; s.W = W; s.H = H; s.pw = W * 0.26; s.px = s.tx = W / 2; build(); }
    s.px += (s.tx - s.px) * Math.min(1, 0.35 * dt);
    s.px = Math.max(s.pw / 2 + 6, Math.min(W - s.pw / 2 - 6, s.px));
    const b = s.ball, py = paddleY();
    if (!s.launched && !s.dead) { b.x = s.px; b.y = py - R - 2; }
    if (s.launched && !s.dead) {
      const steps = 4;
      for (let k = 0; k < steps && !s.dead; k++) {
        b.x += (b.vx * dt) / steps; b.y += (b.vy * dt) / steps;
        if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); }
        if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx); }
        if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy); }
        if (b.vy > 0 && b.y + R >= py && b.y + R <= py + 14 && b.x > s.px - s.pw / 2 - R && b.x < s.px + s.pw / 2 + R) {
          const off = Math.max(-1, Math.min(1, (b.x - s.px) / (s.pw / 2)));
          const a = off * (Math.PI / 3), sp = speed();
          b.vx = sp * Math.sin(a); b.vy = -sp * Math.cos(a); b.y = py - R; haptic("light");
        }
        for (const br of s.bricks) {
          if (!br.alive) continue;
          const cx = Math.max(br.x, Math.min(b.x, br.x + br.w)), cy = Math.max(br.y, Math.min(b.y, br.y + br.h));
          const dx = b.x - cx, dy = b.y - cy;
          if (dx * dx + dy * dy > R * R) continue;
          br.alive = false; s.score++; onScore(s.score); haptic("light");
          if (Math.abs(dx) > Math.abs(dy)) b.vx = Math.sign(dx || -b.vx) * Math.abs(b.vx); else b.vy = Math.sign(dy || -b.vy) * Math.abs(b.vy);
          for (let i = 0; i < 10; i++) s.sparks.push({ x: br.x + br.w / 2, y: br.y + br.h / 2, vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 5, life: 1, hue: br.hue });
          break;
        }
        if (b.y > H + R * 2) { s.dead = true; haptic("error"); onOver(s.score); }
      }
      if (!s.bricks.some((x) => x.alive)) { s.level++; build(); s.launched = false; haptic("success"); }
    }
    if (s.dead) s.deadT += dt;

    bg(ctx, W, H, t);
    for (const br of s.bricks) if (br.alive) slab(ctx, br.x, br.y, br.w, br.h, br.hue, 0, 5);
    s.sparks = s.sparks.filter((p) => p.life > 0);
    for (const p of s.sparks) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.15 * dt; p.life -= 0.035 * dt; ctx.fillStyle = `hsla(${p.hue},100%,75%,${Math.max(0, p.life)})`; ctx.fillRect(p.x, p.y, 2.5, 2.5); }
    const pg = ctx.createLinearGradient(s.px - s.pw / 2, 0, s.px + s.pw / 2, 0);
    pg.addColorStop(0, "rgba(255,255,255,0.55)"); pg.addColorStop(0.5, "rgba(255,255,255,0.95)"); pg.addColorStop(1, "rgba(255,255,255,0.55)");
    ctx.save(); ctx.shadowColor = "rgba(160,210,255,0.7)"; ctx.shadowBlur = 18; ctx.fillStyle = pg;
    roundRect(ctx, s.px - s.pw / 2, py, s.pw, 10, 5); ctx.fill(); ctx.restore();
    if (!s.dead) orb(ctx, b.x, b.y, R * 0.8);
    if (!s.launched && !s.dead) label(ctx, s.level ? `Level ${s.level + 1} — tap to launch` : "Drag to move · tap to launch", W / 2, H * 0.62);
    return !(s.dead && s.deadT > 30);
  }, (x) => {
    const s = st.current; s.tx = x;
    if (!s.launched && !s.dead) { s.launched = true; const sp = speed(), a = (Math.random() - 0.5) * 0.8; s.ball.vx = sp * Math.sin(a); s.ball.vy = -sp * Math.cos(a); }
  });

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => { const r = e.currentTarget.getBoundingClientRect(); st.current.tx = e.clientX - r.left; };
  return <canvas ref={ref} onPointerMove={move} className={`block w-full touch-none ${PLAY_H}`} />;
}
