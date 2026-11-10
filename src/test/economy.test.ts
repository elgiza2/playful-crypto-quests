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
