import type { GitHubProfile } from "../types/github-domain.types";
import type { GithubApiProfile } from "../types/github-api.types";

export function normalizeGitHubProfile(raw: GithubApiProfile): GitHubProfile {
  return {
    username: raw.login,
    displayName: raw.name,
    avatarUrl: raw.avatar_url,
    profileUrl: raw.html_url,
    bio: raw.bio,
    company: raw.company,
    location: raw.location,
    blogUrl: raw.blog || null,
    publicRepositoryCount: raw.public_repos,
    followerCount: raw.followers,
    followingCount: raw.following,
    createdAt: raw.created_at,
  };
}
