import { describe, expect, it } from "vitest";
import { miningAmount, rushReward, SESSION_HOURS } from "@/lib/economy";

describe("economy rules", () => {
  it("mining session lasts 3 hours and stops counting after it", () => {
    const start = new Date(0).toISOString();
    expect(miningAmount(start, 0.5, (SESSION_HOURS + 10) * 3600_000)).toBe(1.5);
    expect(SESSION_HOURS).toBe(3);
  });
  it("mining pays pro-rata mid-session", () => {
    expect(miningAmount(new Date(0).toISOString(), 0.5, 2 * 3600_000)).toBe(1);
  });
  it("Coin Rush reward is capped at 80 points", () => {
    expect(rushReward(500)).toBe(3.2);
    expect(rushReward(10)).toBe(0.4);
  });
});

import { AD_DAILY_CAP, MIN_WITHDRAW, NFT_MAX_PRICE, NFT_MIN_PRICE, nftRate } from "@/lib/economy";
describe("rules set on 2026-11-12", () => {
  it("withdrawals start at 2000 NOT", () => expect(MIN_WITHDRAW).toBe(2000));
  it("NFTs are priced from 5 to 100 TON", () => { expect(NFT_MIN_PRICE).toBe(5); expect(NFT_MAX_PRICE).toBe(100); });
  it("the 5 TON NFT mines 1000 NOT per hour", () => expect(nftRate(5)).toBe(1000));
  it("rewarded ads per day are 5x the original 30", () => expect(AD_DAILY_CAP).toBe(150));
});

import { ARCADE_GAMES, ARCADE_MIN_MS_PER_POINT, arcadeReward } from "@/lib/economy";
describe("arcade games", () => {
  it("has six games, each with an anti-cheat time per point", () => {
    expect(ARCADE_GAMES).toHaveLength(6);
    for (const g of ARCADE_GAMES) expect(ARCADE_MIN_MS_PER_POINT[g]).toBeGreaterThan(0);
  });
  it("pays 0.08 NOT per point capped at 40 points", () => {
    expect(arcadeReward(10)).toBe(0.8);
    expect(arcadeReward(999)).toBe(3.2);
  });
});

import { assertAdminRole } from "@/lib/admin.functions";
describe("admin permissions", () => {
  it("keeps Telegram webhook registration owner-only", () => {
    expect(() => assertAdminRole("owner", "owner")).not.toThrow();
    expect(() => assertAdminRole("tasks", "owner")).toThrow("forbidden");
    expect(() => assertAdminRole(null, "owner")).toThrow("forbidden");
  });
});
