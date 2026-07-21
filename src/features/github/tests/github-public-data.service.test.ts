import { describe, it, expect, vi, beforeEach } from "vitest";
import { githubConfig } from "@/config/github";

vi.mock("server-only", () => ({}));

const mockFetchProfile = vi.fn();
const mockFetchRepos = vi.fn();
const mockFetchLangs = vi.fn();

vi.mock("../api/github-api-client", () => ({
  githubApiClient: {
    fetchProfile: (...args: unknown[]) => mockFetchProfile(...args),
    fetchRepositories: (...args: unknown[]) => mockFetchRepos(...args),
    fetchLanguages: (...args: unknown[]) => mockFetchLangs(...args),
    extractRateLimit: () => ({ limit: 60, remaining: 58, resetAt: null }),
  },
  isAuthenticatedClient: () => false,
}));

import { getGitHubPublicData } from "../services/github-public-data.service";

const mockProfileRaw = {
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
  name: "Test User",
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: "A test user.",
  twitter_username: null,
  public_repos: 10,
  public_gists: 2,
  followers: 100,
  following: 50,
  created_at: "2020-01-01T00:00:00Z",
  updated_at: "2026-07-20T00:00:00Z",
};

function makeRepo(
  id: number,
  name: string,
  overrides: Partial<Record<string, unknown>> = {},
) {
  return {
    id,
    node_id: `REPO${id}`,
    name,
    full_name: `testuser/${name}`,
    owner: {
      login: "testuser",
      id: 789,
      node_id: "NODE789",
      avatar_url: "https://avatars.githubusercontent.com/u/789?v=4",
      gravatar_id: "",
      url: "https://api.github.com/users/testuser",
      html_url: "https://github.com/testuser",
      followers_url: "https://api.github.com/users/testuser/followers",
      following_url:
        "https://api.github.com/users/testuser/following{/other_user}",
      gists_url: "https://api.github.com/users/testuser/gists{/gist_id}",
      starred_url:
        "https://api.github.com/users/testuser/starred{/owner}{/repo}",
      subscriptions_url: "https://api.github.com/users/testuser/subscriptions",
      organizations_url: "https://api.github.com/users/testuser/orgs",
      repos_url: "https://api.github.com/users/testuser/repos",
      events_url: "https://api.github.com/users/testuser/events{/privacy}",
      received_events_url:
        "https://api.github.com/users/testuser/received_events",
      type: "User",
      site_admin: false,
    },
    private: false,
    html_url: `https://github.com/testuser/${name}`,
    description: `Repository ${name}`,
    fork: false,
    url: `https://api.github.com/repos/testuser/${name}`,
    archive_url: `https://api.github.com/repos/testuser/${name}/{archive_format}{/ref}`,
    assignees_url: `https://api.github.com/repos/testuser/${name}/assignees{/user}`,
    blobs_url: `https://api.github.com/repos/testuser/${name}/git/blobs{/sha}`,
    branches_url: `https://api.github.com/repos/testuser/${name}/branches{/branch}`,
    collaborators_url: `https://api.github.com/repos/testuser/${name}/collaborators{/collaborator}`,
    comments_url: `https://api.github.com/repos/testuser/${name}/comments{/number}`,
    commits_url: `https://api.github.com/repos/testuser/${name}/commits{/sha}`,
    compare_url: `https://api.github.com/repos/testuser/${name}/compare/{base}...{head}`,
    contents_url: `https://api.github.com/repos/testuser/${name}/contents/{+path}`,
    contributors_url: `https://api.github.com/repos/testuser/${name}/contributors`,
    deployments_url: `https://api.github.com/repos/testuser/${name}/deployments`,
    downloads_url: `https://api.github.com/repos/testuser/${name}/downloads`,
    events_url: `https://api.github.com/repos/testuser/${name}/events`,
    forks_url: `https://api.github.com/repos/testuser/${name}/forks`,
    git_commits_url: `https://api.github.com/repos/testuser/${name}/git/commits{/sha}`,
    git_refs_url: `https://api.github.com/repos/testuser/${name}/git/refs{/sha}`,
    git_tags_url: `https://api.github.com/repos/testuser/${name}/git/tags{/sha}`,
    git_url: `git://github.com/testuser/${name}.git`,
    issue_comment_url: `https://api.github.com/repos/testuser/${name}/issues/comments{/number}`,
    issue_events_url: `https://api.github.com/repos/testuser/${name}/issues/events{/number}`,
    issues_url: `https://api.github.com/repos/testuser/${name}/issues{/number}`,
    keys_url: `https://api.github.com/repos/testuser/${name}/keys{/key_id}`,
    labels_url: `https://api.github.com/repos/testuser/${name}/labels{/name}`,
    languages_url: `https://api.github.com/repos/testuser/${name}/languages`,
    merges_url: `https://api.github.com/repos/testuser/${name}/merges`,
    milestones_url: `https://api.github.com/repos/testuser/${name}/milestones{/number}`,
    notifications_url: `https://api.github.com/repos/testuser/${name}/notifications{?since,all,participating}`,
    pulls_url: `https://api.github.com/repos/testuser/${name}/pulls{/number}`,
    releases_url: `https://api.github.com/repos/testuser/${name}/releases{/id}`,
    ssh_url: `git@github.com:testuser/${name}.git`,
    stargazers_url: `https://api.github.com/repos/testuser/${name}/stargazers`,
    statuses_url: `https://api.github.com/repos/testuser/${name}/statuses/{sha}`,
    subscribers_url: `https://api.github.com/repos/testuser/${name}/subscribers`,
    subscription_url: `https://api.github.com/repos/testuser/${name}/subscription`,
    tags_url: `https://api.github.com/repos/testuser/${name}/tags`,
    teams_url: `https://api.github.com/repos/testuser/${name}/teams`,
    trees_url: `https://api.github.com/repos/testuser/${name}/git/trees{/sha}`,
    clone_url: `https://github.com/testuser/${name}.git`,
    mirror_url: null,
    hooks_url: `https://api.github.com/repos/testuser/${name}/hooks`,
    svn_url: `https://github.com/testuser/${name}`,
    homepage: null,
    language: null,
    forks_count: 0,
    stargazers_count: 0,
    watchers_count: 0,
    size: 100,
    default_branch: "main",
    open_issues_count: 0,
    is_template: false,
    topics: [],
    has_issues: false,
    has_projects: false,
    has_wiki: false,
    has_pages: false,
    has_downloads: true,
    has_discussions: false,
    archived: false,
    disabled: false,
    visibility: "public",
    pushed_at: "2026-01-01T00:00:00Z",
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    permissions: { admin: true, push: true, pull: true },
    license: null,
    forks: 0,
    open_issues: 0,
    watchers: 0,
    ...overrides,
  };
}

const mockLanguagesResponse = {
  TypeScript: 150000,
  JavaScript: 30000,
};

describe("getGitHubPublicData", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns normalized profile and repositories for valid user", async () => {
    mockFetchProfile.mockResolvedValue({
      data: mockProfileRaw,
      headers: new Headers(),
      status: 200,
    });

    mockFetchRepos.mockResolvedValue({
      data: [
        makeRepo(1, "repo-a", {
          pushed_at: "2026-06-01T00:00:00Z",
          stargazers_count: 50,
        }),
      ],
      headers: new Headers({
        "x-ratelimit-limit": "60",
        "x-ratelimit-remaining": "58",
      }),
      status: 200,
    });

    mockFetchLangs.mockResolvedValue({
      data: mockLanguagesResponse,
      headers: new Headers(),
      status: 200,
    });

    const result = await getGitHubPublicData("testuser");

    expect(result.data.profile.username).toBe("testuser");
    expect(result.data.repositories).toHaveLength(1);
    expect(result.data.repositories[0]?.name).toBe("repo-a");
    expect(result.data.source).toBe("github-rest");
    expect(result.data.fetchedAt).toBeTruthy();
    expect(result.meta.repositoryCount).toBe(1);
    expect(result.meta.repositoryLimit).toBe(githubConfig.maxRepositories);
  });

  it("filters out disabled repositories", async () => {
    mockFetchProfile.mockResolvedValue({
      data: mockProfileRaw,
      headers: new Headers(),
      status: 200,
    });

    mockFetchRepos.mockResolvedValue({
      data: [
        makeRepo(1, "good-repo", { pushed_at: "2026-06-01T00:00:00Z" }),
        makeRepo(2, "disabled-repo", { disabled: true }),
      ],
      headers: new Headers({
        "x-ratelimit-limit": "60",
        "x-ratelimit-remaining": "58",
      }),
      status: 200,
    });

    mockFetchLangs.mockResolvedValue({
      data: {},
      headers: new Headers(),
      status: 200,
    });

    const result = await getGitHubPublicData("testuser");
    expect(result.data.repositories).toHaveLength(1);
    expect(result.data.repositories[0]?.name).toBe("good-repo");
  });

  it("caps repositories at maxRepositories", async () => {
    const manyRepos = Array.from(
      { length: githubConfig.maxRepositories + 10 },
      (_, i) =>
        makeRepo(i + 1, `repo-${i}`, {
          pushed_at: `2026-06-${(i % 28) + 1}T00:00:00Z`,
        }),
    );

    mockFetchProfile.mockResolvedValue({
      data: mockProfileRaw,
      headers: new Headers(),
      status: 200,
    });

    mockFetchRepos.mockResolvedValue({
      data: manyRepos,
      headers: new Headers({
        "x-ratelimit-limit": "60",
        "x-ratelimit-remaining": "58",
      }),
      status: 200,
    });

    mockFetchLangs.mockResolvedValue({
      data: {},
      headers: new Headers(),
      status: 200,
    });

    const result = await getGitHubPublicData("testuser");
    expect(result.data.repositories.length).toBeLessThanOrEqual(
      githubConfig.maxRepositories,
    );
    expect(result.meta.isRepositoryListTruncated).toBe(true);
  });

  it("sorts repositories by pushedAt descending, then stars, then name", async () => {
    mockFetchProfile.mockResolvedValue({
      data: mockProfileRaw,
      headers: new Headers(),
      status: 200,
    });

    mockFetchRepos.mockResolvedValue({
      data: [
        makeRepo(1, "old-repo", {
          pushed_at: "2025-01-01T00:00:00Z",
          stargazers_count: 10,
        }),
        makeRepo(2, "new-repo", {
          pushed_at: "2026-07-01T00:00:00Z",
          stargazers_count: 5,
        }),
        makeRepo(3, "starred-repo", {
          pushed_at: "2026-07-01T00:00:00Z",
          stargazers_count: 100,
        }),
        makeRepo(4, "a-old-repo", { pushed_at: null }),
      ],
      headers: new Headers({
        "x-ratelimit-limit": "60",
        "x-ratelimit-remaining": "58",
      }),
      status: 200,
    });

    mockFetchLangs.mockResolvedValue({
      data: {},
      headers: new Headers(),
      status: 200,
    });

    const result = await getGitHubPublicData("testuser");
    expect(result.data.repositories[0]?.name).toBe("starred-repo");
    expect(result.data.repositories[1]?.name).toBe("new-repo");
    expect(result.data.repositories[2]?.name).toBe("old-repo");
    expect(result.data.repositories[3]?.name).toBe("a-old-repo");
  });

  it("handles empty repository list", async () => {
    mockFetchProfile.mockResolvedValue({
      data: mockProfileRaw,
      headers: new Headers(),
      status: 200,
    });

    mockFetchRepos.mockResolvedValue({
      data: [],
      headers: new Headers({
        "x-ratelimit-limit": "60",
        "x-ratelimit-remaining": "58",
      }),
      status: 200,
    });

    const result = await getGitHubPublicData("testuser");
    expect(result.data.repositories).toHaveLength(0);
    expect(result.data.profile.username).toBe("testuser");
  });
});
