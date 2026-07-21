"use client";

import { useQuery } from "@tanstack/react-query";
import { githubUsernameSchema } from "../schemas/github-username.schema";
import type {
  GitHubPublicData,
  GitHubPublicDataMeta,
} from "../types/github-domain.types";

interface UseGitHubPublicDataResult {
  data: GitHubPublicData | undefined;
  meta: GitHubPublicDataMeta | undefined;
  isLoading: boolean;
  isError: boolean;
  error: GitHubPublicDataError | null;
  refetch: () => void;
}

export interface GitHubPublicDataError {
  code: string;
  message: string;
  retryable: boolean;
}

interface SuccessResponse {
  data: GitHubPublicData;
  meta: GitHubPublicDataMeta;
}

interface ErrorResponse {
  error: GitHubPublicDataError;
}

async function fetchPublicData(username: string): Promise<SuccessResponse> {
  const params = new URLSearchParams({ username });
  const response = await fetch(`/api/github/public-profile?${params}`);

  if (!response.ok) {
    const body = (await response.json()) as ErrorResponse;
    throw body.error as GitHubPublicDataError;
  }

  return (await response.json()) as SuccessResponse;
}

export function useGitHubPublicData(
  username: string,
): UseGitHubPublicDataResult {
  const parsed = githubUsernameSchema.safeParse(username);
  const shouldFetch = parsed.success && username.length > 0;

  const query = useQuery<SuccessResponse, GitHubPublicDataError>({
    queryKey: ["github-public-data", username],
    queryFn: () => fetchPublicData(username),
    enabled: shouldFetch,
    retry: (failureCount, error) => {
      if (error?.retryable && failureCount < 2) return true;
      return false;
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  return {
    data: query.data?.data,
    meta: query.data?.meta,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ?? null,
    refetch: () => {
      query.refetch();
    },
  };
}
