import { describe, it, expect } from "vitest";
import { computeFreshDates, applyFreshDates } from "./dateFreshness";

describe("dateFreshness", () => {
  describe("computeFreshDates", () => {
    it("should return empty array for 0 count", () => {
      const dates = computeFreshDates(0);
      expect(dates).toEqual([]);
    });

    it("should return correct number of dates", () => {
      const dates = computeFreshDates(12, new Date("2026-03-22T12:00:00Z"));
      expect(dates).toHaveLength(12);
    });

    it("should have the first date (newest) closest to today", () => {
      const now = new Date("2026-03-22T12:00:00Z");
      const dates = computeFreshDates(12, now);
      // First date should be on the same day as 'now'
      expect(dates[0].getFullYear()).toBe(now.getFullYear());
      expect(dates[0].getMonth()).toBe(now.getMonth());
      expect(dates[0].getDate()).toBe(now.getDate());
    });

    it("should have dates in descending order (newest first)", () => {
      const now = new Date("2026-03-22T12:00:00Z");
      const dates = computeFreshDates(12, now);
      for (let i = 1; i < dates.length; i++) {
        expect(dates[i].getTime()).toBeLessThanOrEqual(dates[i - 1].getTime());
      }
    });

    it("should have the most recent 3 articles within 7 days of today", () => {
      const now = new Date("2026-03-22T12:00:00Z");
      const dates = computeFreshDates(12, now);
      const sevenDaysAgo = new Date(now);
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      expect(dates[0].getTime()).toBeGreaterThanOrEqual(sevenDaysAgo.getTime());
      expect(dates[1].getTime()).toBeGreaterThanOrEqual(sevenDaysAgo.getTime());
      expect(dates[2].getTime()).toBeGreaterThanOrEqual(sevenDaysAgo.getTime());
    });

    it("should spread remaining articles over ~15-day periods", () => {
      const now = new Date("2026-03-22T12:00:00Z");
      const dates = computeFreshDates(12, now);
      // The oldest article should be at least 60 days before today (12 articles, ~15 day periods)
      const oldestDate = dates[dates.length - 1];
      const daysDiff = (now.getTime() - oldestDate.getTime()) / (1000 * 60 * 60 * 24);
      expect(daysDiff).toBeGreaterThan(30);
    });

    it("should work with small counts (2 articles)", () => {
      const now = new Date("2026-03-22T12:00:00Z");
      const dates = computeFreshDates(2, now);
      expect(dates).toHaveLength(2);
      expect(dates[0].getTime()).toBeGreaterThan(dates[1].getTime());
    });

    it("should work with 1 article", () => {
      const now = new Date("2026-03-22T12:00:00Z");
      const dates = computeFreshDates(1, now);
      expect(dates).toHaveLength(1);
      expect(dates[0].getDate()).toBe(now.getDate());
    });

    it("should produce different dates when called on different days", () => {
      const day1 = new Date("2026-03-15T12:00:00Z");
      const day2 = new Date("2026-04-10T12:00:00Z");
      const dates1 = computeFreshDates(6, day1);
      const dates2 = computeFreshDates(6, day2);
      // The newest dates should differ
      expect(dates1[0].getTime()).not.toBe(dates2[0].getTime());
    });
  });

  describe("applyFreshDates", () => {
    it("should replace publishedAt on each resource", () => {
      const resources = [
        { id: 1, title: "Article 1", publishedAt: new Date("2026-01-01") },
        { id: 2, title: "Article 2", publishedAt: new Date("2025-12-15") },
        { id: 3, title: "Article 3", publishedAt: new Date("2025-12-01") },
      ];
      const now = new Date("2026-03-22T12:00:00Z");
      const result = applyFreshDates(resources, now);
      expect(result).toHaveLength(3);
      // The first article should have a date near today
      expect(result[0].publishedAt).toBeInstanceOf(Date);
      const firstDate = result[0].publishedAt as Date;
      expect(firstDate.getDate()).toBe(now.getDate());
    });

    it("should not mutate original array", () => {
      const original = [
        { id: 1, publishedAt: new Date("2026-01-01") },
      ];
      const originalDate = original[0].publishedAt.getTime();
      applyFreshDates(original, new Date("2026-03-22T12:00:00Z"));
      expect(original[0].publishedAt.getTime()).toBe(originalDate);
    });

    it("should return empty array for empty input", () => {
      const result = applyFreshDates([]);
      expect(result).toEqual([]);
    });

    it("should handle null publishedAt", () => {
      const resources = [
        { id: 1, publishedAt: null },
        { id: 2, publishedAt: null },
      ];
      const result = applyFreshDates(resources, new Date("2026-03-22T12:00:00Z"));
      expect(result).toHaveLength(2);
      expect(result[0].publishedAt).toBeInstanceOf(Date);
    });
  });
});
