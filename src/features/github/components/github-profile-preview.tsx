import type { GitHubProfile } from "../types/github-domain.types";

interface GitHubProfilePreviewProps {
  profile: GitHubProfile;
}

export function GitHubProfilePreview({ profile }: GitHubProfilePreviewProps) {
  return (
    <div className="flex items-start gap-4 rounded-lg border p-4">
      <img
        src={profile.avatarUrl}
        alt={`${profile.username}'s avatar`}
        className="h-16 w-16 rounded-full"
      />
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl font-bold">
            {profile.displayName ?? profile.username}
          </h2>
          <span className="text-muted-foreground">@{profile.username}</span>
        </div>
        {profile.bio && (
          <p className="text-muted-foreground text-sm">{profile.bio}</p>
        )}
        <div className="text-muted-foreground mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {profile.company && <span>{profile.company}</span>}
          {profile.location && <span>{profile.location}</span>}
          <span>{profile.publicRepositoryCount} public repos</span>
          <span>{profile.followerCount} followers</span>
          <span>{profile.followingCount} following</span>
        </div>
        <a
          href={profile.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 text-xs text-blue-600 hover:underline"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}
