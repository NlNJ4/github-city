import { describe, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("server-only", () => ({}));

const mockFetchPublicData = vi.fn();
vi.mock("../api/fetch-github-public-data", () => ({
  fetchGitHubPublicData: (...args: unknown[]) => mockFetchPublicData(...args),
}));

import { GET } from "@/app/api/github/public-profile/route";

function makeRequest(url: string): NextRequest {
  return new NextRequest(url);
}

describe("GET /api/github/public-profile", () => {
  it("returns 400 when username is missing", async () => {
    const request = makeRequest(
      "http://localhost:3000/api/github/public-profile",
    );
    const response = await GET(request);
    expect(response.status).toBe(400);

    const body = await response.json();
    expect(body.error.code).toBe("INVALID_USERNAME");
  });

  it("returns 200 with data for valid username", async () => {
    const mockData = {
      data: {
        profile: {
          username: "testuser",
          displayName: "Test User",
          avatarUrl: "https://avatars.githubusercontent.com/u/789?v=4",
          profileUrl: "https://github.com/testuser",
          bio: "A test user.",
          company: null,
          location: null,
          blogUrl: null,
          publicRepositoryCount: 10,
          followerCount: 100,
          followingCount: 50,
          createdAt: "2020-01-01T00:00:00Z",
        },
        repositories: [
          {
            id: "1",
            name: "test-repo",
            fullName: "testuser/test-repo",
            description: "A repo",
            repositoryUrl: "https://github.com/testuser/test-repo",
            homepageUrl: null,
            defaultBranch: "main",
            isFork: false,
            isArchived: false,
            isTemplate: false,
            isDisabled: false,
            visibility: "public" as const,
            starCount: 50,
            forkCount: 5,
            watcherCount: 50,
            openIssueCount: 2,
            sizeKb: 100,
            primaryLanguage: "TypeScript",
            languages: [{ name: "TypeScript", bytes: 1000, percentage: 100 }],
            topics: [],
            licenseName: null,
            createdAt: "2025-01-01T00:00:00Z",
            updatedAt: "2026-01-01T00:00:00Z",
            pushedAt: "2026-01-01T00:00:00Z",
          },
        ],
        fetchedAt: "2026-07-21T00:00:00.000Z",
        source: "github-rest" as const,
      },
      meta: {
        repositoryCount: 1,
        repositoryLimit: 30,
        isRepositoryListTruncated: false,
        rateLimit: { limit: 60, remaining: 58, resetAt: null },
      },
    };

    mockFetchPublicData.mockResolvedValue(mockData);

    const request = makeRequest(
      "http://localhost:3000/api/github/public-profile?username=testuser",
    );
    const response = await GET(request);
    expect(response.status).toBe(200);

    const body = await response.json();
    expect(body.data.profile.username).toBe("testuser");
    expect(body.data.repositories).toHaveLength(1);
    expect(body.meta.repositoryCount).toBe(1);
    expect(body.meta.rateLimit.remaining).toBe(58);
  });

  it("returns error response when user is not found", async () => {
    const { GitHubApiError, ErrorCode } =
      await import("../api/github-api-errors");

    mockFetchPublicData.mockRejectedValue(
      new GitHubApiError({
        code: ErrorCode.USER_NOT_FOUND,
        message: "We could not find that GitHub user.",
        httpStatus: 404,
      }),
    );

    const request = makeRequest(
      "http://localhost:3000/api/github/public-profile?username=nonexistent",
    );
    const response = await GET(request);
    expect(response.status).toBe(404);

    const body = await response.json();
    expect(body.error.code).toBe("USER_NOT_FOUND");
    expect(body.error.retryable).toBe(false);
  });

  it("does not expose internal details in error response", async () => {
    const { GitHubApiError } = await import("../api/github-api-errors");

    mockFetchPublicData.mockRejectedValue(
      new GitHubApiError({
        code: "UNKNOWN_ERROR",
        message: "An unexpected error occurred.",
      }),
    );

    const request = makeRequest(
      "http://localhost:3000/api/github/public-profile?username=testuser",
    );
    const response = await GET(request);

    const body = await response.json();
    expect(body.error).not.toHaveProperty("httpStatus");
    expect(body.error).not.toHaveProperty("cause");
    expect(body.error).not.toHaveProperty("stack");
  });
});
