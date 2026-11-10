import { useEffect, useRef } from "react";

/**
 * Soft 2D glass-prism light: a white beam enters from the right, refracts and
 * fans out to the left as a blurred rainbow. Pure canvas, no assets.
 */
const N = 28;
function spectrum(t: number): [number, number, number] {
  // t: 0 = red … 1 = violet
  const stops: [number, [number, number, number]][] = [
    [0, [255, 40, 40]], [0.18, [255, 140, 0]], [0.32, [255, 230, 40]], [0.48, [60, 230, 90]],
    [0.64, [40, 200, 255]], [0.82, [60, 90, 255]], [1, [170, 70, 255]],
  ];
  for (let i = 1; i < stops.length; i++) {
    const [t1, c1] = stops[i]!; const [t0, c0] = stops[i - 1]!;
    if (t <= t1) { const k = (t - t0) / (t1 - t0); return [0, 1, 2].map((j) => c0[j]! + (c1[j]! - c0[j]!) * k) as [number, number, number]; }
  }
  return stops[stops.length - 1]![1];
}

export function PrismBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const off = document.createElement("canvas");
    const octx = off.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, W = 0, H = 0, dpr = 1;
    let px = 0.5, py = 0.5, tx = 0.5, ty = 0.5, last = -1e9;
    const onMove = (e: PointerEvent) => { tx = e.clientX / W; ty = e.clientY / H; last = performance.now(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = off.width = W * dpr; cv.height = off.height = H * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      const t = reduce ? 0 : time / 1000;
      if (time - last > 4000 && !reduce) { tx = 0.5 + 0.34 * Math.cos(t * 0.6); ty = 0.5 + 0.34 * Math.sin(t * 0.6); }
      px += (tx - px) * 0.08; py += (ty - py) * 0.08;
      const S = Math.min(W * 0.58, 260);
      const cx = W * 0.7, cy = 120;
      const R = S / Math.sqrt(3);
      const top = { x: cx, y: cy - R }, right = { x: cx + S / 2, y: cy + R / 2 }, left = { x: cx - S / 2, y: cy + R / 2 };
      const k = 0.12 + 0.76 * px;
      const entry = { x: top.x + (right.x - top.x) * k, y: top.y + (right.y - top.y) * k };
      const exitK = 0.55 + 0.2 * Math.cos(t * (Math.PI * 2) / 8);
      const exit = { x: top.x + (left.x - top.x) * exitK, y: top.y + (left.y - top.y) * exitK };
      const srcAng = -0.6 + 0.9 * py;
      const src = { x: W + 40, y: entry.y + Math.tan(srcAng) * (W + 40 - entry.x) };

      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.clearRect(0, 0, W, H);
      octx.globalCompositeOperation = "lighter";
      octx.lineCap = "round";
      // incoming beam
      octx.strokeStyle = "rgba(255,255,255,0.3)"; octx.lineWidth = 10;
      octx.beginPath(); octx.moveTo(src.x, src.y); octx.lineTo(entry.x, entry.y); octx.stroke();
      octx.strokeStyle = "rgba(255,255,255,0.9)"; octx.lineWidth = 3;
      octx.beginPath(); octx.moveTo(src.x, src.y); octx.lineTo(entry.x, entry.y); octx.stroke();
      for (let i = 0; i < 50; i++) {
        const f = ((i * 0.137 + t * 0.05) % 1);
        const x = src.x + (entry.x - src.x) * f, y = src.y + (entry.y - src.y) * f + Math.sin(i * 12.9) * 14 * (1 - f);
        octx.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 3 + i)})`;
        octx.beginPath(); octx.arc(x, y, 0.6 + (i % 3) * 0.4, 0, Math.PI * 2); octx.fill();
      }
      // inside the glass
      octx.strokeStyle = "rgba(255,255,255,0.55)"; octx.lineWidth = 4;
      octx.beginPath(); octx.moveTo(entry.x, entry.y); octx.lineTo(exit.x, exit.y); octx.stroke();
      // dispersed fan
      const base = Math.PI + 0.1 + 0.5 * py;
      const spread = 0.42, far = W * 1.6;
      for (let i = 0; i < N - 1; i++) {
        const a0 = base + (i / (N - 1) - 0.5) * spread, a1 = base + ((i + 1) / (N - 1) - 0.5) * spread;
        const [r, g, b] = spectrum(i / (N - 1));
        const grad = octx.createLinearGradient(exit.x, exit.y, exit.x + Math.cos(a0) * far * 0.6, exit.y - Math.sin(a0) * far * 0.6);
        grad.addColorStop(0, `rgba(${r},${g},${b},0.7)`); grad.addColorStop(0.4, `rgba(${r},${g},${b},0.35)`); grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        octx.fillStyle = grad;
        octx.beginPath(); octx.moveTo(exit.x, exit.y);
        octx.lineTo(exit.x + Math.cos(a0) * far, exit.y - Math.sin(a0) * far);
        octx.lineTo(exit.x + Math.cos(a1) * far, exit.y - Math.sin(a1) * far);
        octx.closePath(); octx.fill();
      }
      // glints
      for (const p of [entry, exit]) {
        const rg = octx.createRadialGradient(p.x, p.y, 0, p.x, p.y, S * 0.2);
        rg.addColorStop(0, "rgba(255,255,255,0.9)"); rg.addColorStop(1, "rgba(255,255,255,0)");
        octx.fillStyle = rg; octx.beginPath(); octx.arc(p.x, p.y, S * 0.2, 0, Math.PI * 2); octx.fill();
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const [blur, a] of [[34, 0.6], [12, 0.9], [3.2, 1]] as const) {
        ctx.filter = `blur(${blur * dpr}px)`; ctx.globalAlpha = a; ctx.drawImage(off, 0, 0);
      }
      ctx.filter = "none"; ctx.globalAlpha = 1;
      // glass prism body
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const body = ctx.createLinearGradient(left.x, top.y, right.x, right.y);
      body.addColorStop(0, "rgba(255,255,255,0.06)"); body.addColorStop(0.5, "rgba(255,255,255,0.02)"); body.addColorStop(1, "rgba(255,255,255,0.08)");
      ctx.fillStyle = body; ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 1; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(right.x, right.y); ctx.lineTo(left.x, left.y); ctx.closePath(); ctx.fill(); ctx.stroke();

      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onMove); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 animate-[fade_1.6s_.2s_ease_forwards] [--o:0.85] [animation-fill-mode:forwards] mix-blend-screen" />;
}
