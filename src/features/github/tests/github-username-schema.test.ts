import { describe, it, expect } from "vitest";
import {
  githubUsernameSchema,
  normalizeUsername,
} from "../schemas/github-username.schema";

describe("githubUsernameSchema", () => {
  it("accepts a normal username", () => {
    const result = githubUsernameSchema.safeParse("khathathorn");
    expect(result.success).toBe(true);
  });

  it("accepts username with hyphen", () => {
    const result = githubUsernameSchema.safeParse("khat-hathorn");
    expect(result.success).toBe(true);
  });

  it("trims surrounding whitespace", () => {
    const result = githubUsernameSchema.safeParse("  khathathorn  ");
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe("khathathorn");
    }
  });

  it("rejects empty input", () => {
    const result = githubUsernameSchema.safeParse("");
    expect(result.success).toBe(false);
  });

  it("rejects whitespace-only input", () => {
    const result = githubUsernameSchema.safeParse("   ");
    expect(result.success).toBe(false);
  });

  it("rejects too-long input", () => {
    const result = githubUsernameSchema.safeParse("a".repeat(40));
    expect(result.success).toBe(false);
  });

  it("rejects input with consecutive hyphens", () => {
    const result = githubUsernameSchema.safeParse("khat--hathorn");
    expect(result.success).toBe(false);
  });

  it("rejects leading hyphen", () => {
    const result = githubUsernameSchema.safeParse("-khathathorn");
    expect(result.success).toBe(false);
  });

  it("rejects trailing hyphen", () => {
    const result = githubUsernameSchema.safeParse("khathathorn-");
    expect(result.success).toBe(false);
  });

  it("rejects input with slash", () => {
    const result = githubUsernameSchema.safeParse("user/name");
    expect(result.success).toBe(false);
  });

  it("rejects input with special characters", () => {
    const result = githubUsernameSchema.safeParse("user!name");
    expect(result.success).toBe(false);
  });

  it("rejects input with spaces in the middle", () => {
    const result = githubUsernameSchema.safeParse("user name");
    expect(result.success).toBe(false);
  });

  it("handles full GitHub URL", () => {
    const result = githubUsernameSchema.safeParse(
      "https://github.com/khathathorn",
    );
    expect(result.success).toBe(true);
  });

  it("handles short www.github.com URL", () => {
    const result = githubUsernameSchema.safeParse("www.github.com/khathathorn");
    expect(result.success).toBe(true);
  });

  it("accepts a single-character username", () => {
    const result = githubUsernameSchema.safeParse("a");
    expect(result.success).toBe(true);
  });
});

describe("normalizeUsername", () => {
  it("returns trimmed input", () => {
    expect(normalizeUsername("  test  ")).toBe("test");
  });

  it("extracts username from full URL", () => {
    expect(normalizeUsername("https://github.com/khathathorn")).toBe(
      "khathathorn",
    );
  });

  it("extracts username from www.github.com URL", () => {
    expect(normalizeUsername("www.github.com/khathathorn")).toBe("khathathorn");
  });

  it("returns input unchanged for already clean username", () => {
    expect(normalizeUsername("khathathorn")).toBe("khathathorn");
  });
});
