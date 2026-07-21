import { describe, it, expect } from "vitest";
import { normalizeLanguageBreakdown } from "../transformers/normalize-language-breakdown";

describe("normalizeLanguageBreakdown", () => {
  it("returns empty array for empty input", () => {
    expect(normalizeLanguageBreakdown({})).toEqual([]);
  });

  it("returns 100% for a single language", () => {
    const result = normalizeLanguageBreakdown({ TypeScript: 100000 });
    expect(result).toHaveLength(1);
    expect(result[0]?.name).toBe("TypeScript");
    expect(result[0]?.percentage).toBe(100);
  });

  it("calculates percentages correctly for multiple languages", () => {
    const result = normalizeLanguageBreakdown({
      TypeScript: 150000,
      JavaScript: 30000,
      CSS: 12000,
    });

    expect(result).toHaveLength(3);
    expect(result[0]?.name).toBe("TypeScript");
    expect(result[0]?.percentage).toBeCloseTo(78.1, 0);
    expect(result[1]?.name).toBe("JavaScript");
    expect(result[2]?.name).toBe("CSS");
  });

  it("sorts by bytes descending", () => {
    const result = normalizeLanguageBreakdown({
      A: 100,
      B: 500,
      C: 250,
    });

    expect(result[0]?.name).toBe("B");
    expect(result[1]?.name).toBe("C");
    expect(result[2]?.name).toBe("A");
  });

  it("handles zero total bytes gracefully", () => {
    const result = normalizeLanguageBreakdown({
      TypeScript: 0,
      JavaScript: 0,
    });

    expect(result).toHaveLength(2);
    expect(result[0]?.percentage).toBe(0);
    expect(result[1]?.percentage).toBe(0);
  });

  it("percentages sum to 100 with rounding adjustment on largest language", () => {
    const result = normalizeLanguageBreakdown({
      A: 3,
      B: 7,
    });

    const total = result.reduce((sum, s) => sum + s.percentage, 0);
    expect(total).toBe(100);
    expect(result[0]?.name).toBe("B");
    expect(result[0]?.percentage).toBe(70);
    expect(result[1]?.name).toBe("A");
    expect(result[1]?.percentage).toBe(30);
  });

  it("ensures percentages sum to approximately 100", () => {
    const result = normalizeLanguageBreakdown({
      A: 1,
      B: 1,
      C: 1,
    });

    const total = result.reduce((sum, s) => sum + s.percentage, 0);
    expect(total).toBeCloseTo(100, 5);
  });

  it("preserves original language names", () => {
    const result = normalizeLanguageBreakdown({
      "C++": 50000,
      "C#": 30000,
    });

    expect(result[0]?.name).toBe("C++");
    expect(result[1]?.name).toBe("C#");
  });
});
