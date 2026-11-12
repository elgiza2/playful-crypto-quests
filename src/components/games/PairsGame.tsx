import { useEffect, useRef, useState } from "react";
import { Anchor, Crown, Diamond, Feather, Flame, Gem, Leaf, Moon, Music, Rocket, Snowflake, Star, Sun, Zap, type LucideIcon } from "lucide-react";
import { haptic } from "@/lib/telegram";
import type { GameProps } from "./draw";

const ICONS: LucideIcon[] = [Gem, Rocket, Star, Moon, Zap, Flame, Crown, Diamond, Leaf, Music, Snowflake, Sun, Anchor, Feather];
export const PAIRS_START_SECONDS = 40;
export const PAIRS_BOARD_BONUS = 15;

type Card = { id: number; icon: number; hue: number; open: boolean; done: boolean };
function deal(): Card[] {
  const pick = [...ICONS.keys()].sort(() => Math.random() - 0.5).slice(0, 8);
  const cards = pick.flatMap((icon, i) => [0, 1].map((k) => ({ id: i * 2 + k, icon, hue: (icon * 37 + 180) % 360, open: false, done: false })));
  for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j]!, cards[i]!]; }
  return cards;
}

export function PairsGame({ onScore, onOver }: GameProps) {
  const [cards, setCards] = useState<Card[]>(deal);
  const [score, setScore] = useState(0);
  const [boards, setBoards] = useState(0);
  const [endAt, setEndAt] = useState(() => Date.now() + PAIRS_START_SECONDS * 1000);
  const [now, setNow] = useState(Date.now());
  const lock = useRef(false);
  const done = useRef(false);
  const scoreRef = useRef(0); scoreRef.current = score;
  const cardsRef = useRef(cards); cardsRef.current = cards;

  useEffect(() => {
    const id = setInterval(() => {
      const t = Date.now(); setNow(t);
      if (t >= endAt && !done.current) { done.current = true; haptic("error"); onOver(scoreRef.current); }
    }, 100);
    return () => clearInterval(id);
  }, [endAt, onOver]);

  const flip = (i: number) => {
    if (lock.current || done.current) return;
    const c = cards[i]!; if (c.open || c.done) return;
    haptic("light");
    const next = cards.map((x, k) => (k === i ? { ...x, open: true } : x));
    const open = next.filter((x) => x.open && !x.done);
    setCards(next);
    if (open.length < 2) return;
    lock.current = true;
    const [a, b] = open as [Card, Card];
    if (a.icon === b.icon) {
      setTimeout(() => {
        const s = scoreRef.current + 1; setScore(s); onScore(s); haptic("success");
        const upd = cardsRef.current.map((x) => (x.icon === a.icon ? { ...x, done: true } : x));
        setCards(upd);
        if (upd.every((x) => x.done)) setTimeout(() => { if (done.current) return; setCards(deal()); setBoards((n) => n + 1); setEndAt((e) => e + PAIRS_BOARD_BONUS * 1000); }, 450);
        lock.current = false;
      }, 220);
    } else {
      setTimeout(() => { setCards((cs) => cs.map((x) => (x.done ? x : { ...x, open: false }))); lock.current = false; }, 650);
    }
  };

  const left = Math.max(0, endAt - now);
  const pct = Math.min(100, (left / (PAIRS_START_SECONDS * 1000)) * 100);
  return (
    <div className="flex h-[min(520px,62vh)] flex-col justify-center gap-4 bg-background/40 p-4">
      <div className="px-1">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Board <span className="tabular font-semibold text-foreground">{boards + 1}</span></span>
          <span className={`tabular font-semibold ${left < 8000 ? "text-destructive" : "text-foreground"}`}>{(left / 1000).toFixed(1)}s</span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-foreground/10">
          <div className="h-full rounded-full bg-foreground transition-[width] duration-100 ease-linear" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-[380px] grid-cols-4 gap-2 [perspective:800px]">
        {cards.map((c, i) => {
          const Icon = ICONS[c.icon]!;
          const shown = c.open || c.done;
          return (
            <button key={`${boards}-${c.id}`} onClick={() => flip(i)} className="relative aspect-square touch-manipulation" aria-label={shown ? "Card" : "Hidden card"}>
              <div className={`absolute inset-0 transition-transform duration-300 [transform-style:preserve-3d] ${shown ? "[transform:rotateY(180deg)]" : ""}`}>
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-glass-border bg-foreground/[0.06] [backface-visibility:hidden]">
                  <div className="h-2 w-2 rounded-full bg-foreground/25" />
                </div>
                <div className={`absolute inset-0 flex items-center justify-center rounded-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] ${c.done ? "opacity-40" : ""}`}
                  style={{ background: `linear-gradient(135deg, hsl(${c.hue} 90% 68%), hsl(${c.hue + 40} 90% 55%))`, boxShadow: c.done ? undefined : `0 0 18px hsla(${c.hue},100%,65%,0.45)` }}>
                  <Icon className="h-7 w-7" color="#0f0f12" strokeWidth={2.2} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-center text-xs text-dim">Match pairs before time runs out · clear a board for +{PAIRS_BOARD_BONUS}s</p>
    </div>
  );
}
