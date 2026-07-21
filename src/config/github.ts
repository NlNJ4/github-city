export const githubConfig = {
  /** Base URL for the GitHub REST API */
  baseUrl: "https://api.github.com",

  /** GitHub API version header value */
  apiVersion: "2022-11-28",

  /** User-Agent header sent with every request */
  userAgent: "github-city/0.1.0",

  /** Maximum repositories to fetch and process */
  maxRepositories: 30,

  /** Maximum concurrent language fetch requests */
  languageConcurrency: 5,

  /** Request timeout in milliseconds */
  requestTimeoutMs: 10_000,

  /** Cache TTL for successful responses (seconds) */
  cacheTtlSeconds: 600,

  /** Repositories per page when paginating */
  perPage: 100,

  /** Repository sort order for the GitHub API */
  sort: "pushed" as const,

  /** Repository sort direction */
  direction: "desc" as const,
} as const;
