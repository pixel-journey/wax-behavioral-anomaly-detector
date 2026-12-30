import { describe, expect, it } from "vitest";
import { anomalyScoreFromStats } from "./engines";
import type { IntervalStats } from "./types";

function stats(count: number, std: number, cv: number): IntervalStats {
  return { count, meanSeconds: 60, stdDevSeconds: std, coefficientOfVariation: cv };
}

describe("the variance bonus starts at 8 intervals, and the sample bonus at 30", () => {
  it("keeps seven exact gaps at 80 and caps eight at 98", () => {
    expect(anomalyScoreFromStats(stats(3, 0, 0), 100)).toBe(25);
    expect(anomalyScoreFromStats(stats(7, 0, 0), 5)).toBe(80);
    expect(anomalyScoreFromStats(stats(8, 0, 0), 5)).toBe(98);
    expect(anomalyScoreFromStats(stats(8, 2, 0), 5)).toBe(80);
    expect(anomalyScoreFromStats(stats(8, 5, 1), 29)).toBe(20);
    expect(anomalyScoreFromStats(stats(8, 5, 1), 30)).toBe(25);
  });
});
