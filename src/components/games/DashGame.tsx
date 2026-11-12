import { useRef } from "react";
import { haptic } from "@/lib/telegram";
import { bg, label, orb, pillar, PLAY_H, useCanvas, type GameProps } from "./draw";

const GAP = 150, PW = 46;

export function DashGame({ onScore, onOver }: GameProps) {
  const st = useRef({ y: 0, vy: 0, started: false, pipes: [] as { x: number; gap: number; passed: boolean; i: number }[], n: 0, dead: false, score: 0, trail: [] as { x: number; y: number }[], deadT: 0 });
  const ref = useCanvas((ctx, W, H, dt, t) => {
    const s = st.current;
    if (!s.y) { s.y = H / 2; for (let i = 0; i < 3; i++) s.pipes.push({ x: W + 60 + i * 200, gap: 70 + Math.random() * (H - 140 - GAP), passed: false, i: s.n++ }); }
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
    if (!s.started) label(ctx, "Tap to start", W / 2, H * 0.75);
    return !(s.dead && s.deadT > 30);
  }, () => {
    const s = st.current; if (s.dead) return;
    s.started = true; s.vy = -7.2;
  });
  return <canvas ref={ref} className={`block w-full touch-none ${PLAY_H}`} />;
}
