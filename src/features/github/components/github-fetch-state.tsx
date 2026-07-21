import type { GitHubPublicDataError } from "../hooks/use-github-public-data";

interface GitHubFetchStateProps {
  isLoading: boolean;
  error: GitHubPublicDataError | null;
  onRetry: () => void;
}

export function GitHubFetchState({
  isLoading,
  error,
  onRetry,
}: GitHubFetchStateProps) {
  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center rounded-lg border p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="border-primary h-6 w-6 animate-spin rounded-full border-2 border-t-transparent" />
          <p className="text-muted-foreground text-sm">
            Fetching GitHub data...
          </p>
        </div>
      </div>
    );
  }

  if (!error) return null;

  const errorMessages: Record<string, string> = {
    USER_NOT_FOUND:
      "We could not find that GitHub user. Check the spelling and try again.",
    RATE_LIMITED:
      error.message ||
      "GitHub API rate limit reached. Please wait before trying again.",
    REQUEST_TIMEOUT:
      "The request to GitHub timed out. Check your connection and try again.",
    GITHUB_UNAVAILABLE:
      "GitHub is temporarily unavailable. Please try again later.",
    NETWORK_ERROR: "Could not reach GitHub. Check your network connection.",
    GITHUB_RESPONSE_INVALID:
      "Received an unexpected response from GitHub. Please try again.",
  };

  const displayMessage =
    errorMessages[error.code] ??
    error.message ??
    "An unexpected error occurred.";

  return (
    <div
      className="border-destructive/50 bg-destructive/5 rounded-lg border p-4"
      role="alert"
    >
      <div className="flex flex-col gap-2">
        <p className="text-destructive text-sm">{displayMessage}</p>
        {error.retryable && (
          <button
            onClick={onRetry}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 self-start rounded-md px-3 py-1.5 text-xs font-medium"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
