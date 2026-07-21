import { describe, it, expect } from "vitest";
import { normalizeGitHubProfile } from "../transformers/normalize-github-profile";
import type { GithubApiProfile } from "../types/github-api.types";

const baseProfile: GithubApiProfile = {
  login: "testuser",
  id: 789,
  node_id: "NODE123",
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
  company: "Test Corp",
  blog: "https://testuser.dev",
  location: "Test City",
  email: null,
  hireable: null,
  bio: "A test user.",
  twitter_username: null,
  public_repos: 15,
  public_gists: 3,
  followers: 100,
  following: 50,
  created_at: "2020-01-01T00:00:00Z",
  updated_at: "2026-07-20T00:00:00Z",
};

describe("normalizeGitHubProfile", () => {
  it("maps all fields correctly", () => {
    const result = normalizeGitHubProfile(baseProfile);

    expect(result.username).toBe("testuser");
    expect(result.displayName).toBe("Test User");
    expect(result.avatarUrl).toBe(baseProfile.avatar_url);
    expect(result.profileUrl).toBe("https://github.com/testuser");
    expect(result.bio).toBe("A test user.");
    expect(result.company).toBe("Test Corp");
    expect(result.location).toBe("Test City");
    expect(result.blogUrl).toBe("https://testuser.dev");
    expect(result.publicRepositoryCount).toBe(15);
    expect(result.followerCount).toBe(100);
    expect(result.followingCount).toBe(50);
    expect(result.createdAt).toBe("2020-01-01T00:00:00Z");
  });

  it("handles null display name", () => {
    const result = normalizeGitHubProfile({ ...baseProfile, name: null });
    expect(result.displayName).toBeNull();
  });

  it("handles null bio", () => {
    const result = normalizeGitHubProfile({ ...baseProfile, bio: null });
    expect(result.bio).toBeNull();
  });

  it("handles empty blog string", () => {
    const result = normalizeGitHubProfile({ ...baseProfile, blog: "" });
    expect(result.blogUrl).toBeNull();
  });

  it("handles null company", () => {
    const result = normalizeGitHubProfile({ ...baseProfile, company: null });
    expect(result.company).toBeNull();
  });

  it("handles null location", () => {
    const result = normalizeGitHubProfile({ ...baseProfile, location: null });
    expect(result.location).toBeNull();
  });

  it("handles zero counts", () => {
    const result = normalizeGitHubProfile({
      ...baseProfile,
      public_repos: 0,
      followers: 0,
      following: 0,
    });
    expect(result.publicRepositoryCount).toBe(0);
    expect(result.followerCount).toBe(0);
    expect(result.followingCount).toBe(0);
  });
});
