"use client";

import { useState } from "react";

import { useGitHubPublicData } from "../hooks/use-github-public-data";
import { GitHubUsernameForm } from "./github-username-form";
import { GitHubProfilePreview } from "./github-profile-preview";
import { GitHubRepositoryList } from "./github-repository-list";
import { GitHubFetchState } from "./github-fetch-state";

export function GitHubPublicDataPanel() {
  const [username, setUsername] = useState("");
  const { data, meta, isLoading, isError, error, refetch } =
    useGitHubPublicData(username);

  function handleSubmitted(canonical: string) {
    setUsername(canonical);
  }

  function handleRetry() {
    if (username) {
      refetch();
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <GitHubUsernameForm onSubmitted={handleSubmitted} isLoading={isLoading} />

      {!username && !isLoading && !isError && (
        <p className="text-muted-foreground text-center text-sm">
          Enter a GitHub username to see public profile data.
        </p>
      )}

      <GitHubFetchState
        isLoading={isLoading}
        error={isError ? error : null}
        onRetry={handleRetry}
      />

      {data?.profile && <GitHubProfilePreview profile={data.profile} />}

      {data?.repositories && (
        <GitHubRepositoryList
          repositories={data.repositories}
          isTruncated={meta?.isRepositoryListTruncated ?? false}
          totalCount={meta?.repositoryCount ?? data.repositories.length}
          limit={meta?.repositoryLimit ?? 30}
        />
      )}
    </div>
  );
}
