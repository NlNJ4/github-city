import { describe, it, expect } from "vitest";
import {
  GitHubApiError,
  ErrorCode,
  mapGitHubHttpStatus,
  parseRateLimitHeaders,
} from "../api/github-api-errors";

describe("GitHubApiError", () => {
  it("creates error with correct properties", () => {
    const error = new GitHubApiError({
      code: ErrorCode.USER_NOT_FOUND,
      message: "User not found.",
      httpStatus: 404,
    });

    expect(error.code).toBe("USER_NOT_FOUND");
    expect(error.message).toBe("User not found.");
    expect(error.httpStatus).toBe(404);
    expect(error.retryable).toBe(false);
  });

  it("creates retryable error", () => {
    const error = new GitHubApiError({
      code: ErrorCode.RATE_LIMITED,
      message: "Rate limited.",
      retryable: true,
    });

    expect(error.retryable).toBe(true);
  });

  it("toClientResponse returns safe shape", () => {
    const error = new GitHubApiError({
      code: ErrorCode.USER_NOT_FOUND,
      message: "User not found.",
      retryable: false,
    });

    const response = error.toClientResponse();
    expect(response).toEqual({
      error: {
        code: "USER_NOT_FOUND",
        message: "User not found.",
        retryable: false,
      },
    });
  });

  it("toClientResponse does not leak httpStatus or cause", () => {
    const error = new GitHubApiError({
      code: ErrorCode.UNKNOWN_ERROR,
      message: "Error",
      httpStatus: 500,
      cause: new Error("internal details"),
    });

    const response = error.toClientResponse();
    expect(response.error).not.toHaveProperty("httpStatus");
    expect(response.error).not.toHaveProperty("cause");
  });

  it("toHttpStatus returns correct status for each error code", () => {
    expect(
      new GitHubApiError({
        code: ErrorCode.INVALID_USERNAME,
        message: "",
      }).toHttpStatus(),
    ).toBe(400);
    expect(
      new GitHubApiError({
        code: ErrorCode.USER_NOT_FOUND,
        message: "",
      }).toHttpStatus(),
    ).toBe(404);
    expect(
      new GitHubApiError({
        code: ErrorCode.RATE_LIMITED,
        message: "",
      }).toHttpStatus(),
    ).toBe(429);
    expect(
      new GitHubApiError({
        code: ErrorCode.REQUEST_TIMEOUT,
        message: "",
      }).toHttpStatus(),
    ).toBe(504);
    expect(
      new GitHubApiError({
        code: ErrorCode.UNKNOWN_ERROR,
        message: "",
      }).toHttpStatus(),
    ).toBe(500);
  });
});

describe("mapGitHubHttpStatus", () => {
  function makeHeaders(remaining?: string, reset?: string): Headers {
    const headers = new Headers();
    if (remaining !== undefined)
      headers.set("x-ratelimit-remaining", remaining);
    if (reset !== undefined) headers.set("x-ratelimit-reset", reset);
    return headers;
  }

  it("maps 404 to USER_NOT_FOUND", () => {
    const error = mapGitHubHttpStatus(404, makeHeaders(), null);
    expect(error?.code).toBe("USER_NOT_FOUND");
  });

  it("maps 403 with rate limit exhausted to RATE_LIMITED", () => {
    const error = mapGitHubHttpStatus(
      403,
      makeHeaders("0", "1800000000"),
      null,
    );
    expect(error?.code).toBe("RATE_LIMITED");
    expect(error?.retryable).toBe(true);
  });

  it("maps 403 without rate limit exhaustion to GITHUB_UNAVAILABLE", () => {
    const error = mapGitHubHttpStatus(403, makeHeaders("50"), null);
    expect(error?.code).toBe("GITHUB_UNAVAILABLE");
  });

  it("maps 401 to GITHUB_UNAVAILABLE", () => {
    const error = mapGitHubHttpStatus(401, makeHeaders(), null);
    expect(error?.code).toBe("GITHUB_UNAVAILABLE");
  });

  it("maps 500+ to GITHUB_UNAVAILABLE", () => {
    const error = mapGitHubHttpStatus(500, makeHeaders(), null);
    expect(error?.code).toBe("GITHUB_UNAVAILABLE");
    expect(error?.retryable).toBe(true);
  });

  it("returns null for successful status", () => {
    const error = mapGitHubHttpStatus(200, makeHeaders(), null);
    expect(error).toBeNull();
  });
});

describe("parseRateLimitHeaders", () => {
  it("parses valid rate limit headers", () => {
    const headers = new Headers({
      "x-ratelimit-limit": "60",
      "x-ratelimit-remaining": "42",
      "x-ratelimit-reset": "1800000000",
    });

    const result = parseRateLimitHeaders(headers);
    expect(result.limit).toBe(60);
    expect(result.remaining).toBe(42);
    expect(result.resetAt).toBe(new Date(1800000000 * 1000).toISOString());
  });

  it("returns nulls when headers are missing", () => {
    const result = parseRateLimitHeaders(new Headers());
    expect(result.limit).toBeNull();
    expect(result.remaining).toBeNull();
    expect(result.resetAt).toBeNull();
  });
});
