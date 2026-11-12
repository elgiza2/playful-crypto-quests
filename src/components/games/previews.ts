// Attract-mode drawings for the game cards.
import { bg, orb, pillar, roundRect, slab, type Ctx } from "./draw";
import type { GameId } from "./registry";

export function drawPreview(game: GameId, ctx: Ctx, W: number, H: number, ms: number) {
  const t = ms / 1000;
  bg(ctx, W, H, t);
  const cx = W / 2, cy = H / 2;
  if (game === "stack") {
    const sh = Math.max(10, H / 12);
    for (let i = 0; i < 8; i++) {
      const w = W * 0.5 - i * (W * 0.025), y = H - sh * 1.4 - i * sh, x = cx - w / 2 + (i === 7 ? Math.sin(t * 2) * W * 0.18 : 0);
      slab(ctx, x, y, w, sh - 2, 200 + i * 14, i === 7 ? 0.4 : 0);
    }
  } else if (game === "dash") {
    const sp = ms / 14, gapH = H * 0.42;
    for (let i = 0; i < 4; i++) {
      const x = ((i * W * 0.42 - sp) % (W * 1.68) + W * 1.68) % (W * 1.68) - 30, gy = H * 0.22 + (Math.sin(i * 2.1) * 0.5 + 0.5) * H * 0.3;
      pillar(ctx, x, -8, 26, gy + 8, i); pillar(ctx, x, gy + gapH, 26, H - gy - gapH + 8, i);
    }
    orb(ctx, W * 0.3, cy + Math.sin(t * 3.3) * H * 0.14, 8);
  } else if (game === "snake") {
    const c = Math.max(10, Math.floor(W / 14)), n = 11;
    for (let i = n - 1; i >= 0; i--) {
      const s = t * 4 - i * 0.55, x = cx + Math.cos(s * 0.5) * W * 0.28, y = cy + Math.sin(s) * H * 0.22, k = i / n;
      ctx.fillStyle = `hsla(${170 + k * 90},90%,${70 - k * 15}%,${1 - k * 0.5})`;
      if (i === 0) { ctx.shadowColor = "hsla(170,100%,70%,0.8)"; ctx.shadowBlur = 16; }
      roundRect(ctx, x - c / 2 + 1, y - c / 2 + 1, c - 2, c - 2, 5); ctx.fill(); ctx.shadowBlur = 0;
    }
    orb(ctx, cx + W * 0.3, cy - H * 0.2, 4 + Math.sin(t * 5), 40);
  } else if (game === "breaker") {
    const cols = 6, gap = 5, side = 12, w = (W - side * 2 - gap * (cols - 1)) / cols, h = Math.max(8, H / 18);
    for (let r = 0; r < 4; r++) for (let c = 0; c < cols; c++) if ((r * 7 + c * 3 + Math.floor(t / 1.5)) % 9 !== 0) slab(ctx, side + c * (w + gap), 18 + r * (h + gap), w, h, 190 + r * 26, 0, 4);
    const bx = cx + Math.sin(t * 1.7) * W * 0.36, by = H * 0.55 + Math.abs(Math.sin(t * 2.4)) * -H * 0.25 + H * 0.12;
    const px = cx + Math.sin(t * 1.7 - 0.2) * W * 0.3, pw = W * 0.26;
    ctx.save(); ctx.shadowColor = "rgba(160,210,255,0.7)"; ctx.shadowBlur = 14; ctx.fillStyle = "rgba(255,255,255,0.9)";
    roundRect(ctx, px - pw / 2, H - 20, pw, 7, 4); ctx.fill(); ctx.restore();
    orb(ctx, bx, by, 5);
  } else if (game === "merge") {
    const size = Math.min(W, H) * 0.78, g = 5, ts = (size - g * 5) / 4, ox = cx - size / 2, oy = cy - size / 2;
    const vals = [2, 4, 8, 0, 16, 2, 32, 4, 0, 64, 128, 8, 4, 0, 256, 2];
    ctx.fillStyle = "rgba(255,255,255,0.05)"; roundRect(ctx, ox, oy, size, size, 14); ctx.fill();
    vals.forEach((v, i) => {
      const x = ox + g + (i % 4) * (ts + g), y = oy + g + Math.floor(i / 4) * (ts + g);
      const pulse = i === 10 ? 1 + Math.max(0, Math.sin(t * 3)) * 0.08 : 1;
      const s2 = ts * pulse, dx = x - (s2 - ts) / 2, dy = y - (s2 - ts) / 2;
      if (!v) { ctx.fillStyle = "rgba(255,255,255,0.05)"; roundRect(ctx, x, y, ts, ts, 7); ctx.fill(); return; }
      const k = Math.log2(v), hue = (170 + k * 24) % 360;
      ctx.fillStyle = k <= 2 ? `rgba(255,255,255,${k === 1 ? 0.1 : 0.18})` : `hsl(${hue} 90% 64%)`;
      roundRect(ctx, dx, dy, s2, s2, 7); ctx.fill();
      ctx.fillStyle = k <= 2 ? "rgba(255,255,255,0.9)" : "#0f0f12"; ctx.font = `600 ${Math.floor(ts * (v >= 100 ? 0.32 : 0.42))}px Geist, sans-serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(v), dx + s2 / 2, dy + s2 / 2 + 1);
    });
  } else {
    const cols = 4, rows = 3, g = 7, cw = Math.min((W - 40 - g * (cols - 1)) / cols, (H - 30 - g * (rows - 1)) / rows);
    const ox = cx - (cols * cw + (cols - 1) * g) / 2, oy = cy - (rows * cw + (rows - 1) * g) / 2;
    for (let i = 0; i < cols * rows; i++) {
      const x = ox + (i % cols) * (cw + g), y = oy + Math.floor(i / cols) * (cw + g);
      const phase = (t * 0.8 + i * 0.37) % 4, open = phase < 1.4;
      const sx = Math.abs(Math.cos(Math.min(1, Math.max(0, phase < 0.3 ? phase / 0.3 : phase > 1.1 && phase < 1.4 ? (1.4 - phase) / 0.3 : 1)) * Math.PI / 2 + (open ? Math.PI / 2 : 0)));
      const w = cw * (open ? 1 - sx : 1);
      if (open) { const hue = (i * 61 + 180) % 360; ctx.fillStyle = `hsl(${hue} 90% 64%)`; }
      else ctx.fillStyle = "rgba(255,255,255,0.08)";
      roundRect(ctx, x + (cw - w) / 2, y, Math.max(2, w), cw, 9); ctx.fill();
      if (!open) { ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.beginPath(); ctx.arc(x + cw / 2, y + cw / 2, 2.5, 0, Math.PI * 2); ctx.fill(); }
    }
  }
}
