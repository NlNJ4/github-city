import type {
  GitHubRepository,
  GitHubLanguageStat,
} from "../types/github-domain.types";
import type { GithubApiRepository } from "../types/github-api.types";

export interface NormalizeRepositoryOptions {
  languages?: GitHubLanguageStat[];
}

export function normalizeGitHubRepository(
  raw: GithubApiRepository,
  options?: NormalizeRepositoryOptions,
): GitHubRepository {
  const languages = options?.languages ?? [];

  return {
    id: String(raw.id),
    name: raw.name,
    fullName: raw.full_name,
    description: raw.description,
    repositoryUrl: raw.html_url,
    homepageUrl: raw.homepage || null,
    defaultBranch: raw.default_branch,
    isFork: raw.fork,
    isArchived: raw.archived,
    isTemplate: raw.is_template,
    isDisabled: raw.disabled,
    visibility:
      raw.visibility === "private" || raw.visibility === "internal"
        ? "public"
        : "public",
    starCount: raw.stargazers_count,
    forkCount: raw.forks_count,
    watcherCount: raw.watchers_count,
    openIssueCount: raw.open_issues_count,
    sizeKb: raw.size,
    primaryLanguage: raw.language ?? languages[0]?.name ?? null,
    languages,
    topics: raw.topics ?? [],
    licenseName: raw.license?.name ?? null,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    pushedAt: raw.pushed_at,
  };
}
