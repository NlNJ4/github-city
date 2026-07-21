import type { GitHubRepository } from "../types/github-domain.types";

interface GitHubRepositoryListProps {
  repositories: GitHubRepository[];
  isTruncated: boolean;
  totalCount: number;
  limit: number;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "Unknown";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatStars(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function GitHubRepositoryList({
  repositories,
  isTruncated,
  totalCount,
  limit,
}: GitHubRepositoryListProps) {
  if (repositories.length === 0) {
    return (
      <div className="text-muted-foreground rounded-lg border p-4 text-center text-sm">
        No eligible public repositories found.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <h3 className="text-sm font-medium">
          Repositories
          <span className="text-muted-foreground ml-1">({totalCount})</span>
        </h3>
        {isTruncated && (
          <span className="text-muted-foreground text-xs">
            Showing top {limit}
          </span>
        )}
      </div>
      <ul className="flex flex-col gap-2">
        {repositories.map((repo) => (
          <li
            key={repo.id}
            className="hover:bg-muted/50 rounded-lg border p-3 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col">
                <a
                  href={repo.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {repo.name}
                </a>
                {repo.description && (
                  <p className="text-muted-foreground mt-0.5 line-clamp-2 text-sm">
                    {repo.description}
                  </p>
                )}
              </div>
              <div className="text-muted-foreground flex shrink-0 items-center gap-3 text-xs">
                {repo.primaryLanguage && <span>{repo.primaryLanguage}</span>}
                <span>{formatStars(repo.starCount)} stars</span>
                <span>{repo.forkCount} forks</span>
              </div>
            </div>
            {repo.languages.length > 1 && (
              <div className="mt-2 flex gap-1">
                {repo.languages.slice(0, 5).map((lang) => (
                  <span
                    key={lang.name}
                    className="bg-muted text-muted-foreground inline-block rounded px-1.5 py-0.5 text-[10px]"
                  >
                    {lang.name} {lang.percentage}%
                  </span>
                ))}
              </div>
            )}
            <p className="text-muted-foreground mt-1 text-[10px]">
              Updated {formatDate(repo.pushedAt)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
