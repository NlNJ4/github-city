export const ErrorCode = {
  INVALID_USERNAME: "INVALID_USERNAME",
  USER_NOT_FOUND: "USER_NOT_FOUND",
  RATE_LIMITED: "RATE_LIMITED",
  GITHUB_UNAVAILABLE: "GITHUB_UNAVAILABLE",
  REQUEST_TIMEOUT: "REQUEST_TIMEOUT",
  GITHUB_RESPONSE_INVALID: "GITHUB_RESPONSE_INVALID",
  NETWORK_ERROR: "NETWORK_ERROR",
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

export class GitHubApiError extends Error {
  public readonly code: ErrorCode;
  public readonly httpStatus: number | null;
  public readonly retryable: boolean;
  public readonly cause: unknown;

  constructor({
    code,
    message,
    httpStatus = null,
    retryable = false,
    cause = undefined,
  }: {
    code: ErrorCode;
    message: string;
    httpStatus?: number | null;
    retryable?: boolean;
    cause?: unknown;
  }) {
    super(message);
    this.name = "GitHubApiError";
    this.code = code;
    this.httpStatus = httpStatus;
    this.retryable = retryable;
    this.cause = cause;
  }

  toClientResponse() {
    return {
      error: {
        code: this.code,
        message: this.message,
        retryable: this.retryable,
      },
    };
  }

  toHttpStatus(): number {
    switch (this.code) {
      case ErrorCode.INVALID_USERNAME:
        return 400;
      case ErrorCode.USER_NOT_FOUND:
        return 404;
      case ErrorCode.RATE_LIMITED:
        return 429;
      case ErrorCode.REQUEST_TIMEOUT:
        return 504;
      case ErrorCode.GITHUB_UNAVAILABLE:
        return 502;
      case ErrorCode.GITHUB_RESPONSE_INVALID:
        return 502;
      case ErrorCode.NETWORK_ERROR:
        return 502;
      default:
        return 500;
    }
  }
}

export function mapGitHubHttpStatus(
  status: number,
  headers: Headers,
  body: { message?: string } | null,
): GitHubApiError | null {
  if (status === 404) {
    return new GitHubApiError({
      code: ErrorCode.USER_NOT_FOUND,
      message: "We could not find that GitHub user.",
    });
  }

  if (status === 403) {
    const remaining = headers.get("x-ratelimit-remaining");
    if (remaining === "0") {
      const resetAt = headers.get("x-ratelimit-reset");
      const resetDate = resetAt
        ? new Date(Number(resetAt) * 1000).toISOString()
        : null;
      return new GitHubApiError({
        code: ErrorCode.RATE_LIMITED,
        message: resetDate
          ? `GitHub API rate limit reached. Resets at ${resetDate}.`
          : "GitHub API rate limit reached. Please try again later.",
        httpStatus: 429,
        retryable: true,
      });
    }
    return new GitHubApiError({
      code: ErrorCode.GITHUB_UNAVAILABLE,
      message: "GitHub rejected the request. Please try again.",
      httpStatus: status,
      retryable: true,
    });
  }

  if (status === 401) {
    return new GitHubApiError({
      code: ErrorCode.GITHUB_UNAVAILABLE,
      message: "GitHub authentication failed. The server token may be invalid.",
      httpStatus: status,
    });
  }

  if (status === 422) {
    return new GitHubApiError({
      code: ErrorCode.GITHUB_RESPONSE_INVALID,
      message: body?.message ?? "GitHub returned an invalid request response.",
      httpStatus: status,
    });
  }

  if (status >= 500) {
    return new GitHubApiError({
      code: ErrorCode.GITHUB_UNAVAILABLE,
      message: "GitHub is temporarily unavailable. Please try again later.",
      httpStatus: status,
      retryable: true,
    });
  }

  return null;
}

export function parseRateLimitHeaders(headers: Headers) {
  const limit = headers.get("x-ratelimit-limit");
  const remaining = headers.get("x-ratelimit-remaining");
  const reset = headers.get("x-ratelimit-reset");

  return {
    limit: limit ? Number(limit) : null,
    remaining: remaining ? Number(remaining) : null,
    resetAt: reset ? new Date(Number(reset) * 1000).toISOString() : null,
  };
}
