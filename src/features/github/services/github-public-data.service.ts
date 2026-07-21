import { githubConfig } from "@/config/github";

import {
  githubApiClient,
  isAuthenticatedClient,
} from "../api/github-api-client";
import {
  GitHubApiError,
  ErrorCode,
  parseRateLimitHeaders,
} from "../api/github-api-errors";
import {
  githubProfileSchema,
  githubRepositorySchema,
} from "../schemas/github-api-profile.schema";
import { normalizeGitHubProfile } from "../transformers/normalize-github-profile";
import { normalizeGitHubRepository } from "../transformers/normalize-github-repository";
import { normalizeLanguageBreakdown } from "../transformers/normalize-language-breakdown";
import type {
  GitHubPublicData,
  GitHubPublicDataMeta,
  GitHubProfile,
  GitHubRepository,
} from "../types/github-domain.types";
import type { GithubApiRepository } from "../types/github-api.types";

function warnIfUnauthenticated(): void {
  if (!isAuthenticatedClient()) {
    console.warn(
      "[github] No GITHUB_TOKEN set. Using unauthenticated requests — strict rate limits apply (60/hr).",
    );
  }
}

async function fetchProfile(username: string): Promise<GitHubProfile> {
  const response = await githubApiClient.fetchProfile(username);
  const parsed = githubProfileSchema.parse(response.data);
  return normalizeGitHubProfile(parsed);
}

async function fetchAllRepositories(username: string): Promise<{
  repos: GithubApiRepository[];
  headers: Headers;
}> {
  const allRepos: GithubApiRepository[] = [];
  let page = 1;
  let lastHeaders: Headers = new Headers();

  while (allRepos.length < githubConfig.maxRepositories) {
    const response = await githubApiClient.fetchRepositories(username, page);
    const schema = githubRepositorySchema;
    const parsed = response.data.map((repo) => schema.parse(repo));
    lastHeaders = response.headers;

    if (parsed.length === 0) {
      break;
    }

    allRepos.push(...parsed);
    page++;

    if (parsed.length < githubConfig.perPage) {
      break;
    }
  }

  return { repos: allRepos, headers: lastHeaders };
}

function selectRepositories(
  repos: GithubApiRepository[],
): GithubApiRepository[] {
  return repos
    .filter((repo) => !repo.disabled)
    .sort((a, b) => {
      const pushedCompare = comparePushedAtDesc(a.pushed_at, b.pushed_at);
      if (pushedCompare !== 0) return pushedCompare;
      const starsCompare = b.stargazers_count - a.stargazers_count;
      if (starsCompare !== 0) return starsCompare;
      return a.name.localeCompare(b.name);
    })
    .slice(0, githubConfig.maxRepositories);
}

function comparePushedAtDesc(a: string | null, b: string | null): number {
  if (a === b) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return new Date(b).getTime() - new Date(a).getTime();
}

async function fetchLanguagesWithConcurrency(
  repos: GithubApiRepository[],
): Promise<Map<string, Record<string, number>>> {
  const results = new Map<string, Record<string, number>>();
  const queue = [...repos];
  const concurrency = githubConfig.languageConcurrency;
  let stopped = false;

  async function worker(): Promise<void> {
    while (queue.length > 0 && !stopped) {
      const repo = queue.shift()!;
      try {
        const response = await githubApiClient.fetchLanguages(
          repo.owner.login,
          repo.name,
        );
        results.set(repo.full_name, response.data);
      } catch (error) {
        if (
          error instanceof GitHubApiError &&
          error.code === ErrorCode.RATE_LIMITED
        ) {
          stopped = true;
          return;
        }
        results.set(repo.full_name, {});
      }
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, repos.length) },
    () => worker(),
  );
  await Promise.all(workers);

  return results;
}

export interface GitHubPublicDataResult {
  data: GitHubPublicData;
  meta: GitHubPublicDataMeta;
}

export async function getGitHubPublicData(
  username: string,
): Promise<GitHubPublicDataResult> {
  warnIfUnauthenticated();

  const profile = await fetchProfile(username);

  const { repos: allRepos, headers: repoHeaders } =
    await fetchAllRepositories(username);

  const rateLimit = parseRateLimitHeaders(repoHeaders);

  const selectedRepos = selectRepositories(allRepos);
  const isTruncated =
    selectedRepos.length < allRepos.length &&
    allRepos.length > githubConfig.maxRepositories;

  const languageMap = await fetchLanguagesWithConcurrency(selectedRepos);

  const repositories: GitHubRepository[] = selectedRepos.map((repo) => {
    const langData = languageMap.get(repo.full_name) ?? {};
    const languages = normalizeLanguageBreakdown(langData);
    return normalizeGitHubRepository(repo, { languages });
  });

  return {
    data: {
      profile,
      repositories,
      fetchedAt: new Date().toISOString(),
      source: "github-rest",
    },
    meta: {
      repositoryCount: repositories.length,
      repositoryLimit: githubConfig.maxRepositories,
      isRepositoryListTruncated: isTruncated,
      rateLimit: {
        limit: rateLimit.limit,
        remaining: rateLimit.remaining,
        resetAt: rateLimit.resetAt,
      },
    },
  };
}
