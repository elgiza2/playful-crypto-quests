// Single source of truth for reward rules (shared by server + UI).
export const APP_NAME = "NotRig";
export const BOT_USERNAME_FALLBACK = "NotRigBot";
export const COIN = "NOT";
export const NOT_JETTON = "EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT";
export const NOT_ICON = "/images/not-coin.png";
export const TON_ICON = "/images/ton.png";

export const BASE_RATE_PER_HOUR = 0.5; // NOT / hour without servers
export const SESSION_HOURS = 3; // mining session length
export const AD_REWARD = 1; // NOT per rewarded ad
export const AD_DAILY_CAP = 30;
export const REF_BONUS = 25; // NOT to inviter per new friend
export const REF_PERCENT = 0.1; // share of friend's mining claims
export const MIN_WITHDRAW = 1000;
export const GAME_DAILY_CAP = 40;
export const RUSH_SECONDS = 20;
export const RUSH_MAX_SCORE = 80;
export const RUSH_REWARD_PER_POINT = 0.04; // max 3.2 NOT
export const SPIN_PRIZES = [0.3, 0.5, 0.8, 1, 1.5, 2, 3, 5];
export const SPIN_WEIGHTS = [26, 22, 18, 14, 9, 6, 3, 2];
export const OWNER_USERNAMES = ["eigiza", "torker"];

export function miningAmount(startedAt: string | null, ratePerHour: number, now = Date.now()) {
  if (!startedAt) return 0;
  const ms = Math.min(now - new Date(startedAt).getTime(), SESSION_HOURS * 3600_000);
  return Math.max(0, (ms / 3600_000) * ratePerHour);
}

export function rushReward(score: number) {
  const s = Math.max(0, Math.min(RUSH_MAX_SCORE, Math.floor(score)));
  return Math.round(s * RUSH_REWARD_PER_POINT * 100) / 100;
}

export const fmt = (n: number, d = 2) =>
  Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });

/** Arcade games (Stack, Dash): reward per point, capped; minimum real time per point (anti-cheat). */
export const ARCADE_REWARD_PER_POINT = 0.08;
export const ARCADE_MAX_POINTS = 40; // max 3.2 NOT per round
export const ARCADE_MIN_MS_PER_POINT = { stack: 450, dash: 800 } as const;
export function arcadeReward(score: number) {
  const s = Math.max(0, Math.min(ARCADE_MAX_POINTS, Math.floor(score)));
  return Math.round(s * ARCADE_REWARD_PER_POINT * 100) / 100;
}

/** Ads a user must watch right before each withdrawal request. */
export const WITHDRAW_ADS = 5;
