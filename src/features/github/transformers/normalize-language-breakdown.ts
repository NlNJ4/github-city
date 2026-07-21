import type { GitHubLanguageStat } from "../types/github-domain.types";

export function normalizeLanguageBreakdown(
  languages: Record<string, number>,
): GitHubLanguageStat[] {
  const entries = Object.entries(languages);

  if (entries.length === 0) {
    return [];
  }

  const totalBytes = entries.reduce((sum, [, bytes]) => sum + bytes, 0);

  if (totalBytes <= 0) {
    return entries
      .map(([name]) => ({
        name,
        bytes: 0,
        percentage: 0,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  const stats: GitHubLanguageStat[] = entries
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: Math.round((bytes / totalBytes) * 1000) / 10,
    }))
    .sort((a, b) => b.bytes - a.bytes);

  const totalPercentage = stats.reduce((sum, s) => sum + s.percentage, 0);
  const roundingDiff = 100 - totalPercentage;

  if (stats.length > 0 && Math.abs(roundingDiff) > 0) {
    const first = stats[0]!;
    stats[0] = {
      ...first,
      percentage: Math.round((first.percentage + roundingDiff) * 10) / 10,
    };
  }

  return stats;
}
