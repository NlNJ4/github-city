import type { z } from "zod";
import type {
  githubProfileSchema,
  githubRepositorySchema,
  githubRepositoryOwnerSchema,
  githubLanguageResponseSchema,
  githubRateLimitHeadersSchema,
} from "../schemas/github-api-profile.schema";

export type GithubApiProfile = z.infer<typeof githubProfileSchema>;
export type GithubApiRepository = z.infer<typeof githubRepositorySchema>;
export type GithubApiRepositoryOwner = z.infer<
  typeof githubRepositoryOwnerSchema
>;
export type GithubApiLanguageResponse = z.infer<
  typeof githubLanguageResponseSchema
>;
export type GithubApiRateLimitHeaders = z.infer<
  typeof githubRateLimitHeadersSchema
>;

export interface GithubApiErrorResponse {
  message: string;
  documentation_url?: string;
  status?: number;
}

export interface GithubPaginatedResponse<T> {
  data: T[];
  headers: Headers;
  status: number;
}
