import { z } from "zod";

const GITHUB_USERNAME_PATTERN =
  /^[a-zA-Z0-9](?:[a-zA-Z0-9]|(?:(?<=[a-zA-Z0-9])-(?=[a-zA-Z0-9])))*$/;
const MAX_USERNAME_LENGTH = 39;

function isGitHubUrl(value: string): boolean {
  const githubUrlPattern = /^(https?:\/\/)?(www\.)?github\.com\/[\w.-]+\/?$/i;
  return githubUrlPattern.test(value.trim());
}

function extractUsernameFromUrl(value: string): string | null {
  try {
    const url = new URL(value.startsWith("http") ? value : `https://${value}`);
    if (url.hostname === "github.com" || url.hostname === "www.github.com") {
      const pathParts = url.pathname.replace(/\/$/, "").split("/");
      if (pathParts[0] === "" && pathParts.length >= 2) {
        return pathParts[1] ?? null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

const baseCheck = z
  .string()
  .trim()
  .min(1, "Enter a GitHub username")
  .max(
    MAX_USERNAME_LENGTH,
    `GitHub usernames are at most ${MAX_USERNAME_LENGTH} characters`,
  );

export const githubUsernameSchema = baseCheck.superRefine((val, ctx) => {
  const trimmed = val.trim();

  if (isGitHubUrl(trimmed)) {
    const extracted = extractUsernameFromUrl(trimmed);
    if (
      extracted &&
      extracted.length <= MAX_USERNAME_LENGTH &&
      GITHUB_USERNAME_PATTERN.test(extracted)
    ) {
      return;
    }
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Enter a username, not a URL",
    });
    return;
  }

  if (trimmed.includes("/")) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Enter a username without a leading slash",
    });
    return;
  }

  if (!GITHUB_USERNAME_PATTERN.test(trimmed)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message:
        "Usernames can only contain letters, numbers, and single hyphens (not at start or end)",
    });
  }
});

export function normalizeUsername(input: string): string {
  const trimmed = input.trim();
  if (isGitHubUrl(trimmed)) {
    return extractUsernameFromUrl(trimmed) ?? trimmed;
  }
  return trimmed;
}

export type GitHubUsernameInput = z.infer<typeof githubUsernameSchema>;
