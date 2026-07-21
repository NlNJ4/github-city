import { describe, it, expect } from "vitest";
import { normalizeGitHubRepository } from "../transformers/normalize-github-repository";
import type {
  GithubApiRepository,
  GithubApiRepositoryOwner,
} from "../types/github-api.types";

const owner: GithubApiRepositoryOwner = {
  login: "testuser",
  id: 789,
  node_id: "NODE789",
  avatar_url: "https://avatars.githubusercontent.com/u/789?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/testuser",
  html_url: "https://github.com/testuser",
  followers_url: "https://api.github.com/users/testuser/followers",
  following_url: "https://api.github.com/users/testuser/following{/other_user}",
  gists_url: "https://api.github.com/users/testuser/gists{/gist_id}",
  starred_url: "https://api.github.com/users/testuser/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/testuser/subscriptions",
  organizations_url: "https://api.github.com/users/testuser/orgs",
  repos_url: "https://api.github.com/users/testuser/repos",
  events_url: "https://api.github.com/users/testuser/events{/privacy}",
  received_events_url: "https://api.github.com/users/testuser/received_events",
  type: "User",
  site_admin: false,
};

const baseRepo: GithubApiRepository = {
  id: 1001,
  node_id: "REPO1001",
  name: "test-repo",
  full_name: "testuser/test-repo",
  owner,
  private: false,
  html_url: "https://github.com/testuser/test-repo",
  description: "A test repository",
  fork: false,
  url: "https://api.github.com/repos/testuser/test-repo",
  archive_url:
    "https://api.github.com/repos/testuser/test-repo/{archive_format}{/ref}",
  assignees_url:
    "https://api.github.com/repos/testuser/test-repo/assignees{/user}",
  blobs_url: "https://api.github.com/repos/testuser/test-repo/git/blobs{/sha}",
  branches_url:
    "https://api.github.com/repos/testuser/test-repo/branches{/branch}",
  collaborators_url:
    "https://api.github.com/repos/testuser/test-repo/collaborators{/collaborator}",
  comments_url:
    "https://api.github.com/repos/testuser/test-repo/comments{/number}",
  commits_url: "https://api.github.com/repos/testuser/test-repo/commits{/sha}",
  compare_url:
    "https://api.github.com/repos/testuser/test-repo/compare/{base}...{head}",
  contents_url:
    "https://api.github.com/repos/testuser/test-repo/contents/{+path}",
  contributors_url:
    "https://api.github.com/repos/testuser/test-repo/contributors",
  deployments_url:
    "https://api.github.com/repos/testuser/test-repo/deployments",
  downloads_url: "https://api.github.com/repos/testuser/test-repo/downloads",
  events_url: "https://api.github.com/repos/testuser/test-repo/events",
  forks_url: "https://api.github.com/repos/testuser/test-repo/forks",
  git_commits_url:
    "https://api.github.com/repos/testuser/test-repo/git/commits{/sha}",
  git_refs_url:
    "https://api.github.com/repos/testuser/test-repo/git/refs{/sha}",
  git_tags_url:
    "https://api.github.com/repos/testuser/test-repo/git/tags{/sha}",
  git_url: "git://github.com/testuser/test-repo.git",
  issue_comment_url:
    "https://api.github.com/repos/testuser/test-repo/issues/comments{/number}",
  issue_events_url:
    "https://api.github.com/repos/testuser/test-repo/issues/events{/number}",
  issues_url: "https://api.github.com/repos/testuser/test-repo/issues{/number}",
  keys_url: "https://api.github.com/repos/testuser/test-repo/keys{/key_id}",
  labels_url: "https://api.github.com/repos/testuser/test-repo/labels{/name}",
  languages_url: "https://api.github.com/repos/testuser/test-repo/languages",
  merges_url: "https://api.github.com/repos/testuser/test-repo/merges",
  milestones_url:
    "https://api.github.com/repos/testuser/test-repo/milestones{/number}",
  notifications_url:
    "https://api.github.com/repos/testuser/test-repo/notifications{?since,all,participating}",
  pulls_url: "https://api.github.com/repos/testuser/test-repo/pulls{/number}",
  releases_url: "https://api.github.com/repos/testuser/test-repo/releases{/id}",
  ssh_url: "git@github.com:testuser/test-repo.git",
  stargazers_url: "https://api.github.com/repos/testuser/test-repo/stargazers",
  statuses_url:
    "https://api.github.com/repos/testuser/test-repo/statuses/{sha}",
  subscribers_url:
    "https://api.github.com/repos/testuser/test-repo/subscribers",
  subscription_url:
    "https://api.github.com/repos/testuser/test-repo/subscription",
  tags_url: "https://api.github.com/repos/testuser/test-repo/tags",
  teams_url: "https://api.github.com/repos/testuser/test-repo/teams",
  trees_url: "https://api.github.com/repos/testuser/test-repo/git/trees{/sha}",
  clone_url: "https://github.com/testuser/test-repo.git",
  mirror_url: null,
  hooks_url: "https://api.github.com/repos/testuser/test-repo/hooks",
  svn_url: "https://github.com/testuser/test-repo",
  homepage: "https://test-repo.dev",
  language: "TypeScript",
  forks_count: 10,
  stargazers_count: 100,
  watchers_count: 100,
  size: 20480,
  default_branch: "main",
  open_issues_count: 5,
  is_template: false,
  topics: ["typescript", "testing"],
  has_issues: true,
  has_projects: true,
  has_wiki: true,
  has_pages: false,
  has_downloads: true,
  has_discussions: false,
  archived: false,
  disabled: false,
  visibility: "public",
  pushed_at: "2026-07-20T08:00:00Z",
  created_at: "2025-01-15T10:00:00Z",
  updated_at: "2026-07-20T08:00:00Z",
  permissions: { admin: true, push: true, pull: true },
  license: {
    key: "mit",
    name: "MIT License",
    spdx_id: "MIT",
    url: "https://api.github.com/licenses/mit",
    node_id: "MDc6TGljZW5zZW1pdA==",
  },
  forks: 10,
  open_issues: 5,
  watchers: 100,
};

describe("normalizeGitHubRepository", () => {
  it("maps all fields correctly", () => {
    const result = normalizeGitHubRepository(baseRepo);

    expect(result.id).toBe("1001");
    expect(result.name).toBe("test-repo");
    expect(result.fullName).toBe("testuser/test-repo");
    expect(result.description).toBe("A test repository");
    expect(result.repositoryUrl).toBe("https://github.com/testuser/test-repo");
    expect(result.homepageUrl).toBe("https://test-repo.dev");
    expect(result.defaultBranch).toBe("main");
    expect(result.isFork).toBe(false);
    expect(result.isArchived).toBe(false);
    expect(result.isTemplate).toBe(false);
    expect(result.isDisabled).toBe(false);
    expect(result.visibility).toBe("public");
    expect(result.starCount).toBe(100);
    expect(result.forkCount).toBe(10);
    expect(result.watcherCount).toBe(100);
    expect(result.openIssueCount).toBe(5);
    expect(result.sizeKb).toBe(20480);
    expect(result.primaryLanguage).toBe("TypeScript");
    expect(result.topics).toEqual(["typescript", "testing"]);
    expect(result.licenseName).toBe("MIT License");
  });

  it("includes languages when provided", () => {
    const languages = [
      { name: "TypeScript", bytes: 5000, percentage: 80 },
      { name: "JavaScript", bytes: 1250, percentage: 20 },
    ];

    const result = normalizeGitHubRepository(baseRepo, { languages });
    expect(result.languages).toHaveLength(2);
    expect(result.languages[0]?.name).toBe("TypeScript");
  });

  it("uses language field when no languages provided", () => {
    const result = normalizeGitHubRepository(baseRepo);
    expect(result.primaryLanguage).toBe("TypeScript");
  });

  it("falls back to first language when no primaryLanguage field", () => {
    const languages = [{ name: "Rust", bytes: 1000, percentage: 100 }];
    const result = normalizeGitHubRepository(
      { ...baseRepo, language: null },
      { languages },
    );
    expect(result.primaryLanguage).toBe("Rust");
  });

  it("handles null description", () => {
    const result = normalizeGitHubRepository({
      ...baseRepo,
      description: null,
    });
    expect(result.description).toBeNull();
  });

  it("handles null homepage", () => {
    const result = normalizeGitHubRepository({ ...baseRepo, homepage: null });
    expect(result.homepageUrl).toBeNull();
  });

  it("handles null license", () => {
    const result = normalizeGitHubRepository({ ...baseRepo, license: null });
    expect(result.licenseName).toBeNull();
  });

  it("handles null pushed_at", () => {
    const result = normalizeGitHubRepository({ ...baseRepo, pushed_at: null });
    expect(result.pushedAt).toBeNull();
  });

  it("handles fork flag", () => {
    const result = normalizeGitHubRepository({ ...baseRepo, fork: true });
    expect(result.isFork).toBe(true);
  });

  it("handles archived flag", () => {
    const result = normalizeGitHubRepository({ ...baseRepo, archived: true });
    expect(result.isArchived).toBe(true);
  });
});
