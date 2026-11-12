import { useRef } from "react";
import { haptic } from "@/lib/telegram";
import { bg, label, orb, PLAY_H, roundRect, useCanvas, useSwipe, type Dir, type GameProps } from "./draw";

type P = { x: number; y: number };
const VEC: Record<Dir, P> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
const COLS = 15;

export function SnakeGame({ onScore, onOver }: GameProps) {
  const st = useRef({ init: false, rows: 0, cell: 0, ox: 0, oy: 0, snake: [] as P[], dir: VEC.right, queue: [] as P[], food: { x: 0, y: 0 }, acc: 0, step: 140, started: false, dead: false, deadT: 0, score: 0, eatT: 0 });

  const placeFood = () => {
    const s = st.current;
    for (let i = 0; i < 500; i++) {
      const f = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * s.rows) };
      if (!s.snake.some((p) => p.x === f.x && p.y === f.y)) { s.food = f; return; }
    }
  };
  const tick = () => {
    const s = st.current;
    const next = s.queue.shift(); if (next) s.dir = next;
    const head = { x: s.snake[0]!.x + s.dir.x, y: s.snake[0]!.y + s.dir.y };
    const eats = head.x === s.food.x && head.y === s.food.y;
    const body = eats ? s.snake : s.snake.slice(0, -1);
    if (head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= s.rows || body.some((p) => p.x === head.x && p.y === head.y)) {
      s.dead = true; haptic("error"); onOver(s.score); return;
    }
    s.snake.unshift(head);
    if (eats) { s.score++; s.eatT = 1; onScore(s.score); haptic("light"); s.step = Math.max(78, 140 - s.score * 2.5); placeFood(); }
    else s.snake.pop();
  };

  const ref = useCanvas((ctx, W, H, dt, t) => {
    const s = st.current;
    if (!s.init) {
      s.init = true; s.cell = Math.floor(W / COLS); s.rows = Math.floor(H / s.cell);
      s.ox = (W - COLS * s.cell) / 2; s.oy = (H - s.rows * s.cell) / 2;
      const cy = Math.floor(s.rows / 2); s.snake = [{ x: 5, y: cy }, { x: 4, y: cy }, { x: 3, y: cy }]; placeFood();
    }
    if (s.started && !s.dead) { s.acc += dt * 16.67; while (s.acc >= s.step && !s.dead) { s.acc -= s.step; tick(); } }
    if (s.dead) s.deadT += dt;
    s.eatT = Math.max(0, s.eatT - 0.05 * dt);
    bg(ctx, W, H, t);
    const c = s.cell;
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    for (let x = 0; x < COLS; x++) for (let y = 0; y < s.rows; y++) ctx.fillRect(s.ox + x * c + c / 2 - 1, s.oy + y * c + c / 2 - 1, 2, 2);
    ctx.strokeStyle = "rgba(255,255,255,0.08)"; ctx.lineWidth = 1; roundRect(ctx, s.ox + 0.5, s.oy + 0.5, COLS * c - 1, s.rows * c - 1, 14); ctx.stroke();
    const fx = s.ox + s.food.x * c + c / 2, fy = s.oy + s.food.y * c + c / 2;
    orb(ctx, fx, fy, c * 0.22 + Math.sin(t * 5) * 1.2, 40);
    const fade = s.dead ? Math.max(0, 1 - s.deadT / 40) : 1;
    const n = s.snake.length;
    for (let i = n - 1; i >= 0; i--) {
      const p = s.snake[i]!, k = i / Math.max(1, n - 1), pad = 1.5 + k * 2.5;
      ctx.globalAlpha = fade;
      ctx.fillStyle = `hsla(${170 + k * 90},90%,${70 - k * 15}%,${1 - k * 0.45})`;
      if (i === 0) { ctx.shadowColor = "hsla(170,100%,70%,0.8)"; ctx.shadowBlur = 16 + s.eatT * 20; }
      roundRect(ctx, s.ox + p.x * c + pad, s.oy + p.y * c + pad, c - pad * 2, c - pad * 2, 6); ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
    if (!s.started) label(ctx, "Swipe to start", W / 2, H * 0.78);
    return !(s.dead && s.deadT > 45);
  });

  useSwipe(ref, (d) => {
    const s = st.current; if (s.dead) return;
    const v = VEC[d], last = s.queue[s.queue.length - 1] ?? s.dir;
    if (!s.started) {
      if (v.x === -s.dir.x && v.y === -s.dir.y) s.snake.reverse();
      s.dir = v; s.started = true; return;
    }
    if (v.x === -last.x && v.y === -last.y) return;
    if (v.x === last.x && v.y === last.y) return;
    if (s.queue.length < 2) s.queue.push(v);
  });
  return <canvas ref={ref} className={`block w-full touch-none ${PLAY_H}`} />;
}
