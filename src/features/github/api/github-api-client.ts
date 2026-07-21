import { githubConfig } from "@/config/github";

import {
  GitHubApiError,
  ErrorCode,
  mapGitHubHttpStatus,
  parseRateLimitHeaders,
} from "./github-api-errors";

interface GitHubRequestOptions {
  path: string;
  params?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
}

interface GitHubResponse<T> {
  data: T;
  headers: Headers;
  status: number;
}

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

if (typeof window !== "undefined") {
  throw new Error("github-api-client must not be imported on the client side");
}

export function isAuthenticatedClient(): boolean {
  return !!GITHUB_TOKEN;
}

function buildUrl(
  path: string,
  params?: Record<string, string | number | undefined>,
): string {
  const url = new URL(path, githubConfig.baseUrl);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": `${githubConfig.userAgent} (Node.js ${process.version})`,
  };

  if (GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${GITHUB_TOKEN}`;
  }

  return headers;
}

function getEffectiveTimeout(): number {
  return githubConfig.requestTimeoutMs;
}

async function request<T>({
  path,
  params,
  signal,
}: GitHubRequestOptions): Promise<GitHubResponse<T>> {
  const url = buildUrl(path, params);
  const timeoutMs = getEffectiveTimeout();
  const controller = new AbortController();

  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const combinedSignal = signal
    ? combineAbortSignals(signal, controller.signal)
    : controller.signal;

  try {
    const response = await fetch(url, {
      headers: buildHeaders(),
      signal: combinedSignal,
    });

    clearTimeout(timeoutId);

    let body: T | null = null;
    const contentType = response.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      try {
        body = (await response.json()) as T;
      } catch {
        if (!response.ok) {
          body = null;
        } else {
          throw new GitHubApiError({
            code: ErrorCode.GITHUB_RESPONSE_INVALID,
            message: "GitHub returned malformed JSON.",
            httpStatus: response.status,
          });
        }
      }
    }

    if (!response.ok) {
      const errorBody = body as { message?: string } | null;
      const mapped = mapGitHubHttpStatus(
        response.status,
        response.headers,
        errorBody,
      );
      if (mapped) throw mapped;

      throw new GitHubApiError({
        code: ErrorCode.UNKNOWN_ERROR,
        message: `GitHub responded with status ${response.status}.`,
        httpStatus: response.status,
      });
    }

    return {
      data: body as T,
      headers: response.headers,
      status: response.status,
    };
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof GitHubApiError) throw error;

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new GitHubApiError({
        code: ErrorCode.REQUEST_TIMEOUT,
        message: "The request to GitHub timed out. Please try again.",
        retryable: true,
        cause: error,
      });
    }

    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new GitHubApiError({
        code: ErrorCode.NETWORK_ERROR,
        message: "Could not reach GitHub. Check your network connection.",
        retryable: true,
        cause: error,
      });
    }

    throw new GitHubApiError({
      code: ErrorCode.UNKNOWN_ERROR,
      message: "An unexpected error occurred while fetching data from GitHub.",
      cause: error,
    });
  }
}

function combineAbortSignals(...signals: AbortSignal[]): AbortSignal {
  const controller = new AbortController();
  for (const signal of signals) {
    if (signal.aborted) {
      controller.abort(signal.reason);
      return controller.signal;
    }
    signal.addEventListener("abort", () => controller.abort(signal.reason), {
      once: true,
    });
  }
  return controller.signal;
}

export interface RateLimitInfo {
  limit: number | null;
  remaining: number | null;
  resetAt: string | null;
}

export const githubApiClient = {
  async get<T>(options: GitHubRequestOptions): Promise<GitHubResponse<T>> {
    return request<T>(options);
  },

  async fetchProfile(username: string) {
    return request<Record<string, unknown>>({
      path: `/users/${encodeURIComponent(username)}`,
    });
  },

  async fetchRepositories(username: string, page = 1) {
    return request<Record<string, unknown>[]>({
      path: `/users/${encodeURIComponent(username)}/repos`,
      params: {
        sort: githubConfig.sort,
        direction: githubConfig.direction,
        per_page: githubConfig.perPage,
        page,
        type: "owner",
      },
    });
  },

  async fetchLanguages(owner: string, repo: string, signal?: AbortSignal) {
    return request<Record<string, number>>({
      path: `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/languages`,
      signal,
    });
  },

  extractRateLimit(headers: Headers): RateLimitInfo {
    return parseRateLimitHeaders(headers);
  },
};
