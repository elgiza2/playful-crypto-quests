import type { ComponentType } from "react";
import type { ArcadeGame } from "@/lib/economy";
import type { GameProps } from "./draw";
import { StackGame } from "./StackGame";
import { DashGame } from "./DashGame";
import { SnakeGame } from "./SnakeGame";
import { BreakerGame } from "./BreakerGame";
import { MergeGame } from "./MergeGame";
import { PairsGame } from "./PairsGame";

export type GameId = ArcadeGame;
export const GAMES: Record<GameId, { title: string; tag: string; how: string; Comp: ComponentType<GameProps> }> = {
  stack: { title: "Stack", tag: "Precision", how: "Tap to drop each glass slab. Line them up perfectly to keep the tower wide.", Comp: StackGame },
  dash: { title: "Dash", tag: "Reflex", how: "Tap to lift the light orb through the gaps. Don't touch the pillars.", Comp: DashGame },
  snake: { title: "Glow", tag: "Classic", how: "Swipe to steer. Eat the light, grow longer, and never hit the walls or yourself.", Comp: SnakeGame },
  breaker: { title: "Breaker", tag: "Arcade", how: "Drag to move the paddle and tap to launch. Break every brick to reach the next level.", Comp: BreakerGame },
  merge: { title: "Merge", tag: "Puzzle", how: "Swipe to slide the tiles. Equal numbers merge into one. Keep going until no moves are left.", Comp: MergeGame },
  pairs: { title: "Pairs", tag: "Memory", how: "Flip two cards at a time and match the pairs before the timer runs out.", Comp: PairsGame },
};
export const GAME_ORDER: GameId[] = ["stack", "dash", "snake", "breaker", "merge", "pairs"];
