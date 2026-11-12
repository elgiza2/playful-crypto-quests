import { useRef } from "react";
import { haptic } from "@/lib/telegram";
import { bg, PLAY_H, slab, useCanvas, type GameProps } from "./draw";

type Slab = { x: number; w: number; hue: number };
const SH = 22;

export function StackGame({ onScore, onOver }: GameProps) {
  const st = useRef({ init: false, H: 0, W: 0, tower: [] as Slab[], cur: { x: 0, w: 0, hue: 200 }, dir: 1, speed: 2.2, cam: 0, falling: [] as { x: number; y: number; w: number; vy: number; hue: number }[], flash: 0, dead: false, score: 0 });
  const rowY = () => { const s = st.current; return s.H - 30 + s.cam - s.tower.length * SH; };
  const ref = useCanvas((ctx, W, H, dt, t) => {
    const s = st.current;
    if (!s.init) { s.init = true; s.W = W; s.H = H; const w = W * 0.55; s.tower = [{ x: W / 2 - w / 2, w, hue: 200 }]; s.cur = { x: 0, w, hue: 214 }; }
    if (!s.dead) {
      s.cur.x += s.dir * s.speed * dt;
      if (s.cur.x + s.cur.w > W + 10) s.dir = -1;
      if (s.cur.x < -10) s.dir = 1;
    }
    const target = Math.max(0, (s.tower.length - Math.floor(H / SH / 2)) * SH);
    s.cam += (target - s.cam) * 0.1 * dt;
    bg(ctx, W, H, t);
    const base = H - 30 + s.cam;
    s.tower.forEach((b, i) => { const y = base - i * SH; if (y < H + SH) slab(ctx, b.x, y, b.w, SH - 2, b.hue, i === s.tower.length - 1 ? s.flash : 0); });
    if (!s.dead) slab(ctx, s.cur.x, base - s.tower.length * SH, s.cur.w, SH - 2, s.cur.hue, 0.5);
    s.falling = s.falling.filter((f) => f.y < H + 50);
    for (const f of s.falling) { f.vy += 0.5 * dt; f.y += f.vy * dt; ctx.globalAlpha = 0.7; slab(ctx, f.x, f.y, f.w, SH - 2, f.hue); ctx.globalAlpha = 1; }
    s.flash = Math.max(0, s.flash - 0.03 * dt);
    return !(s.dead && s.falling.length === 0);
  }, () => {
    const s = st.current; if (s.dead) return;
    const top = s.tower[s.tower.length - 1]!;
    const diff = s.cur.x - top.x;
    if (Math.abs(diff) < 5) {
      s.cur.x = top.x; s.flash = 1; haptic("success");
    } else {
      const left = Math.max(s.cur.x, top.x), right = Math.min(s.cur.x + s.cur.w, top.x + top.w);
      const ow = right - left;
      if (ow <= 0) {
        s.dead = true;
        s.falling.push({ x: s.cur.x, y: rowY(), w: s.cur.w, vy: 0, hue: s.cur.hue });
        onOver(s.score); return;
      }
      s.falling.push({ x: diff > 0 ? right : s.cur.x, y: rowY(), w: s.cur.w - ow, vy: 0, hue: s.cur.hue });
      s.cur.x = left; s.cur.w = ow; haptic("light");
    }
    s.tower.push({ ...s.cur });
    s.score++; onScore(s.score);
    s.speed = Math.min(6, 2.2 + s.score * 0.12);
    s.cur = { x: s.dir > 0 ? -s.cur.w + 10 : s.W - 10, w: s.cur.w, hue: (s.cur.hue + 12) % 360 };
  });
  return <canvas ref={ref} className={`block w-full touch-none ${PLAY_H}`} />;
}
