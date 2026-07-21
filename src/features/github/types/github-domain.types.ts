export interface GitHubProfile {
  username: string;
  displayName: string | null;
  avatarUrl: string;
  profileUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blogUrl: string | null;
  publicRepositoryCount: number;
  followerCount: number;
  followingCount: number;
  createdAt: string;
}

export interface GitHubLanguageStat {
  name: string;
  bytes: number;
  percentage: number;
}

export interface GitHubRepository {
  id: string;
  name: string;
  fullName: string;
  description: string | null;
  repositoryUrl: string;
  homepageUrl: string | null;
  defaultBranch: string;
  isFork: boolean;
  isArchived: boolean;
  isTemplate: boolean;
  isDisabled: boolean;
  visibility: "public";
  starCount: number;
  forkCount: number;
  watcherCount: number;
  openIssueCount: number;
  sizeKb: number;
  primaryLanguage: string | null;
  languages: GitHubLanguageStat[];
  topics: string[];
  licenseName: string | null;
  createdAt: string;
  updatedAt: string;
  pushedAt: string | null;
}

export interface GitHubPublicData {
  profile: GitHubProfile;
  repositories: GitHubRepository[];
  fetchedAt: string;
  source: "github-rest";
}

export interface GitHubPublicDataMeta {
  repositoryCount: number;
  repositoryLimit: number;
  isRepositoryListTruncated: boolean;
  rateLimit: GitHubRateLimitInfo;
}

export interface GitHubRateLimitInfo {
  limit: number | null;
  remaining: number | null;
  resetAt: string | null;
}
