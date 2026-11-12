// Shared canvas helpers for the arcade games (browser-only, used after mount).
import { useEffect, useRef } from "react";

export type Ctx = CanvasRenderingContext2D;

export function bg(ctx: Ctx, W: number, H: number, t: number) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#1b1b22"); g.addColorStop(1, "#111114");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const x = (i * 97.3) % W, y = (i * 53.7 + t * (4 + (i % 3) * 3)) % H;
    ctx.fillStyle = `rgba(255,255,255,${0.08 + (i % 4) * 0.05})`;
    ctx.fillRect(x, H - y, 1.2, 1.2);
  }
}

export function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + rr, y); ctx.arcTo(x + w, y, x + w, y + h, rr); ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr); ctx.arcTo(x, y, x + w, y, rr); ctx.closePath();
}

export function slab(ctx: Ctx, x: number, y: number, w: number, h: number, hue: number, glow = 0, r = 4) {
  if (w <= 0) return;
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, `hsla(${hue},90%,70%,0.95)`); g.addColorStop(1, `hsla(${hue + 40},90%,58%,0.95)`);
  ctx.save();
  if (glow) { ctx.shadowColor = `hsla(${hue},100%,70%,${glow})`; ctx.shadowBlur = 24; }
  ctx.fillStyle = g; roundRect(ctx, x, y, w, h, r); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(x + 3, y + 2, Math.max(0, w - 6), 2);
}

export function pillar(ctx: Ctx, x: number, y: number, w: number, h: number, i: number) {
  if (h <= 0) return;
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, "rgba(255,255,255,0.05)"); g.addColorStop(0.5, "rgba(255,255,255,0.16)"); g.addColorStop(1, "rgba(255,255,255,0.04)");
  ctx.fillStyle = g; roundRect(ctx, x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = `hsla(${190 + i * 40},90%,70%,0.6)`; ctx.lineWidth = 1.2; roundRect(ctx, x, y, w, h, 8); ctx.stroke();
}

export function orb(ctx: Ctx, x: number, y: number, r: number, hue = 200) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, `hsla(${hue},100%,78%,0.9)`); g.addColorStop(1, `hsla(${hue + 30},100%,70%,0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, Math.PI * 2); ctx.fill();
}

export function label(ctx: Ctx, text: string, x: number, y: number, size = 14, alpha = 0.7) {
  ctx.fillStyle = `rgba(255,255,255,${alpha})`; ctx.font = `500 ${size}px Geist, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, x, y);
}

/** Runs a frame loop on a canvas sized to its CSS box. Return false from draw to stop. */
export function useCanvas(draw: (ctx: Ctx, W: number, H: number, dt: number, t: number) => boolean | void, onTap?: (x: number, y: number) => void) {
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
    const tap = (e: PointerEvent) => { e.preventDefault(); const r = cv.getBoundingClientRect(); tapRef.current?.(e.clientX - r.left, e.clientY - r.top); };
    cv.addEventListener("pointerdown", tap);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener("pointerdown", tap); };
  }, []);
  return ref;
}

export type Dir = "up" | "down" | "left" | "right";

/** Swipe + arrow-key input on an element. Fires once per gesture as soon as the finger travels far enough. */
export function useSwipe(ref: React.RefObject<HTMLElement | null>, onDir: (d: Dir) => void) {
  const cb = useRef(onDir); cb.current = onDir;
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let sx = 0, sy = 0, active = false;
    const down = (e: PointerEvent) => { sx = e.clientX; sy = e.clientY; active = true; };
    const move = (e: PointerEvent) => {
      if (!active) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
      active = false;
      cb.current(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
    };
    const up = () => { active = false; };
    const key = (e: KeyboardEvent) => {
      const m: Record<string, Dir> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right" };
      const d = m[e.key]; if (d) { e.preventDefault(); cb.current(d); }
    };
    el.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("keydown", key);
    return () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("keydown", key); };
  }, [ref]);
}

export type GameProps = { onScore: (n: number) => void; onOver: (n: number) => void };
export const PLAY_H = "h-[min(520px,62vh)]";
