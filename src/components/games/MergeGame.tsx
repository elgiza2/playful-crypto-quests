import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/telegram";
import { useSwipe, type Dir, type GameProps } from "./draw";

type Tile = { id: number; v: number; r: number; c: number; kill?: boolean; pop?: boolean; born?: boolean; merged?: boolean };
/** Points paid = classic 2048 score / this. */
export const MERGE_SCORE_PER_POINT = 32;
let uid = 1;

function spawn(tiles: Tile[]): Tile[] {
  const free: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!tiles.some((t) => !t.kill && t.r === r && t.c === c)) free.push([r, c]);
  if (!free.length) return tiles;
  const [r, c] = free[Math.floor(Math.random() * free.length)]!;
  return [...tiles, { id: uid++, v: Math.random() < 0.9 ? 2 : 4, r, c, born: true }];
}

function slide(prev: Tile[], dir: Dir) {
  const tiles = prev.filter((t) => !t.kill).map((t) => ({ ...t, pop: false, born: false, merged: false }));
  let gained = 0, moved = false;
  for (let i = 0; i < 4; i++) {
    const cell = (p: number): [number, number] =>
      dir === "left" ? [i, p] : dir === "right" ? [i, 3 - p] : dir === "up" ? [p, i] : [3 - p, i];
    const line: Tile[] = [];
    for (let p = 0; p < 4; p++) { const [r, c] = cell(p); const t = tiles.find((x) => x.r === r && x.c === c); if (t) line.push(t); }
    let pos = 0; let last: Tile | null = null;
    for (const t of line) {
      if (last && last.v === t.v && !last.merged) {
        t.r = last.r; t.c = last.c; t.kill = true; last.v *= 2; last.pop = true; last.merged = true; gained += last.v; moved = true;
      } else {
        const [r, c] = cell(pos++);
        if (t.r !== r || t.c !== c) moved = true;
        t.r = r; t.c = c; last = t;
      }
    }
  }
  return { tiles, gained, moved };
}

function canMove(tiles: Tile[]) {
  const live = tiles.filter((t) => !t.kill);
  if (live.length < 16) return true;
  const at = (r: number, c: number) => live.find((t) => t.r === r && t.c === c)?.v;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const v = at(r, c); if (v === at(r, c + 1) || v === at(r + 1, c)) return true; }
  return false;
}

function tileStyle(v: number): React.CSSProperties {
  const k = Math.log2(v);
  if (k <= 2) return { background: k === 1 ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.92)" };
  const hue = (170 + k * 24) % 360;
  return {
    background: `linear-gradient(135deg, hsl(${hue} 90% 68%), hsl(${hue + 40} 90% 56%))`,
    color: "#0f0f12",
    boxShadow: k >= 7 ? `0 0 ${8 + k * 2}px hsla(${hue},100%,65%,0.55)` : undefined,
  };
}

export function MergeGame({ onScore, onOver }: GameProps) {
  const [tiles, setTiles] = useState<Tile[]>(() => spawn(spawn([])));
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const state = useRef({ tiles, score, over }); state.current = { tiles, score, over };

  useSwipe(box, (d) => {
    const s = state.current; if (s.over) return;
    const res = slide(s.tiles, d);
    if (!res.moved) return;
    const next = spawn(res.tiles);
    const ns = s.score + res.gained;
    setTiles(next); setScore(ns);
    if (res.gained) { haptic(res.gained >= 128 ? "medium" : "light"); onScore(Math.floor(ns / MERGE_SCORE_PER_POINT)); }
    if (!canMove(next)) { setOver(true); setTimeout(() => onOver(Math.floor(ns / MERGE_SCORE_PER_POINT)), 700); }
  });
  useEffect(() => { if (!tiles.some((t) => t.kill)) return; const id = setTimeout(() => setTiles((ts) => ts.filter((t) => !t.kill)), 130); return () => clearTimeout(id); }, [tiles]);
  const bestTile = Math.max(...tiles.map((t) => t.v));

  return (
    <div className="flex h-[min(520px,62vh)] flex-col justify-center gap-4 bg-background/40 p-4">
      <div className="flex items-center justify-between px-1 text-sm">
        <span className="text-muted-foreground">Score <span className="tabular font-semibold text-foreground">{score}</span></span>
        <span className="text-muted-foreground">Top tile <span className="tabular font-semibold text-foreground">{bestTile}</span></span>
      </div>
      <div ref={box} className="relative mx-auto aspect-square w-full max-w-[380px] touch-none select-none rounded-3xl border border-glass-border bg-foreground/[0.04] p-2">
        <div className="relative h-full w-full">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} className="absolute rounded-2xl bg-foreground/[0.05]" style={{ width: "calc((100% - 24px) / 4)", height: "calc((100% - 24px) / 4)", left: `calc(${i % 4} * (100% + 8px) / 4)`, top: `calc(${Math.floor(i / 4)} * (100% + 8px) / 4)` }} />
          ))}
          {tiles.map((t) => (
            <div key={t.id} className="absolute transition-[left,top] duration-100 ease-out" style={{ width: "calc((100% - 24px) / 4)", height: "calc((100% - 24px) / 4)", left: `calc(${t.c} * (100% + 8px) / 4)`, top: `calc(${t.r} * (100% + 8px) / 4)`, zIndex: t.kill ? 1 : 2 }}>
              <div key={`${t.v}-${t.pop}`} className={`tabular flex h-full w-full items-center justify-center rounded-2xl font-semibold ${t.born || t.pop ? "animate-pop" : ""} ${t.v >= 1024 ? "text-xl" : t.v >= 128 ? "text-2xl" : "text-3xl"}`} style={tileStyle(t.v)}>
                {t.v}
              </div>
            </div>
          ))}
        </div>
        {over && <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-background/50 text-lg font-semibold backdrop-blur-[2px]">No more moves</div>}
      </div>
      <p className="text-center text-xs text-dim">Swipe to slide · merge equal tiles · {MERGE_SCORE_PER_POINT} score = 1 point</p>
    </div>
  );
}
