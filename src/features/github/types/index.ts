export interface GithubFixture {
  id: string;
  label: string;
  description: string;
  data: GithubFixtureData;
}

export interface GithubFixtureData {
  profile: GithubProfileData;
  repositories: GithubRepositoryData[];
  contributions: GithubContributionData;
}

export interface GithubProfileData {
  id: number;
  login: string;
  name: string | null;
  avatarUrl: string;
  createdAt: string;
}

export interface GithubRepositoryData {
  id: number;
  name: string;
  owner: string;
  isPrivate: boolean;
  isFork: boolean;
  isArchived: boolean;
  primaryLanguage: string | null;
  languages: Array<{ name: string; color: string | null; size: number }>;
  stars: number;
  forks: number;
  createdAt: string;
  pushedAt: string | null;
  releases: Array<{
    id: string;
    name: string;
    tagName: string;
    createdAt: string;
  }>;
  pullRequestCount: number;
  issueCount: number;
}

export interface GithubContributionData {
  totalCommitContributions: number;
  totalIssueContributions: number;
  totalPullRequestContributions: number;
  totalPullRequestReviewContributions: number;
  weeks: Array<{
    contributionDays: Array<{
      date: string;
      contributionCount: number;
      contributionLevel: number;
    }>;
  }>;
}
