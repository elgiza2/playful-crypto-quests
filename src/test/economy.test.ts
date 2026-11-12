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
