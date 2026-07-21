import "server-only";

import {
  githubUsernameSchema,
  normalizeUsername,
} from "../schemas/github-username.schema";
import { getGitHubPublicData } from "../services/github-public-data.service";
import { GitHubApiError, ErrorCode } from "./github-api-errors";

export interface FetchPublicDataOptions {
  username: string;
}

export async function fetchGitHubPublicData({
  username,
}: FetchPublicDataOptions) {
  const parsed = githubUsernameSchema.safeParse(username);

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    throw new GitHubApiError({
      code: ErrorCode.INVALID_USERNAME,
      message: firstIssue?.message ?? "Invalid GitHub username.",
      httpStatus: 400,
    });
  }

  const canonicalUsername = normalizeUsername(parsed.data);

  const result = await getGitHubPublicData(canonicalUsername);

  return {
    data: result.data,
    meta: {
      ...result.meta,
      rateLimit: {
        limit: result.meta.rateLimit.limit ?? 0,
        remaining: result.meta.rateLimit.remaining ?? 0,
        resetAt: result.meta.rateLimit.resetAt,
      },
    },
  };
}
