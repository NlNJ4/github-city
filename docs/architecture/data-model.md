# Data Model

## Core Domain Types

```typescript
export type ActivityKind =
  | "commit"
  | "pull_request_opened"
  | "pull_request_merged"
  | "pull_request_review"
  | "issue_opened"
  | "issue_closed"
  | "release"
  | "repository_created"
  | "repository_archived";

export interface NormalizedContribution {
  id: string;
  userId: string;
  repositoryId: string | null;
  kind: ActivityKind;
  occurredAt: string;
  rawCount: number;
  normalizedPoints: number;
  isPrivate: boolean;
  sourceId?: string;
}

export interface RepositoryMetrics {
  repositoryId: string;
  activeDays: number;
  activeWeeks: number;
  activeMonths: number;
  commitContributions: number;
  pullRequestsOpened: number;
  pullRequestsMerged: number;
  reviewsSubmitted: number;
  issuesOpened: number;
  issuesClosed: number;
  releases: number;
  collaborators: number;
  stars: number;
  forks: number;
  score: number;
  activityIntensity: number;
}
```

## City Data Types

```typescript
export interface GridPoint { x: number; y: number; z?: number; }

export interface DistrictFootprint {
  tiles: Array<{ x: number; y: number }>;
  minX: number; minY: number; maxX: number; maxY: number;
}

export interface CityDistrict {
  id: string;
  repositoryId: string | null;
  key: string;
  type: "repository" | "experiments" | "historic" | "forks";
  name: string;
  center: GridPoint;
  footprint: DistrictFootprint;
  level: number;
  status: "active" | "stable" | "quiet" | "historic" | "experimental";
  primaryLanguage?: string;
  style: DistrictStyle;
  score: number;
}

export interface DistrictStyle {
  paletteKey: string;
  architectureKey: string;
  density: number;
  maxBuildingLevel: number;
  vegetation: number;
}

export interface CityObject {
  id: string;
  key: string;
  districtId?: string;
  type: "building" | "landmark" | "road" | "park" | "water" | "vehicle" | "decoration";
  archetype: string;
  level: number;
  position: GridPoint;
  rotation: 0 | 90 | 180 | 270;
  source?: { type: ActivityKind | "repository_metric"; id?: string; explanation: string; };
  properties: Record<string, unknown>;
}

export interface CitySnapshot {
  cityId: string;
  userId: string;
  seed: string;
  generatorVersion: number;
  generatedAt: string;
  themeId: string;
  bounds: { minX: number; minY: number; maxX: number; maxY: number; };
  districts: CityDistrict[];
  objects: CityObject[];
  environment: { terrain: string; weather: string; timeOfDay: string; activityIntensity: number; };
}
```

## Database Schema (Core Tables)

### Profiles
- `id` (uuid, PK), `github_user_id` (bigint, unique), `github_login` (text, unique)
- `city_slug` (text, unique), `city_visibility` (text: private/public/unlisted)
- `include_private_totals` (boolean)

### Repositories
- `id` (uuid, PK), `user_id` (FK to profiles), `github_repository_id` (bigint)
- `name`, `public_alias`, `visibility`, `is_private`, `is_fork`, `is_archived`
- `primary_language`, `languages` (jsonb), `topics` (text[])
- `stars_count`, `forks_count`, `watchers_count`

### Contribution Days
- `id` (bigint), `user_id` (FK), `contribution_date` (date)
- `commit_count`, `pull_request_count`, `review_count`, `issue_count`
- `normalized_points` (numeric)

### Cities
- `id` (uuid, PK), `user_id` (FK, unique)
- `seed` (text), `theme_id`, `generator_version` (int)
- `city_level` (int), `city_xp` (bigint), `city_tier` (text)

### City Districts
- `id` (uuid, PK), `city_id` (FK), `repository_id` (FK, nullable)
- `center_x`, `center_y` (int), `footprint` (jsonb), `level` (int), `status` (text)

### City Objects
- `id` (uuid, PK), `city_id` (FK), `district_id` (FK, nullable)
- `object_key`, `object_type`, `archetype`, `level`
- `grid_x`, `grid_y`, `grid_z`, `rotation`
- `source_type`, `source_id`, `properties` (jsonb)

### City Revisions
- `id` (uuid, PK), `city_id` (FK), `revision_number` (bigint)
- `reason` (text), `snapshot` (jsonb), `generated_at`

### City Timeline Events
- `id` (uuid, PK), `city_id` (FK), `repository_id` (FK, nullable)
- `event_type`, `occurred_at`, `title`, `description`, `is_public`

### Sync Jobs
- `id` (uuid, PK), `user_id` (FK), `job_type`, `status`, `progress`

## Privacy-Safe Public Snapshot

A public city payload must exclude:
- Access tokens, refresh tokens, installation secrets
- Private repository names, URLs, issue/PR titles
- Raw webhook payloads, private commit messages
- Unfiltered GitHub API responses
- Internal database identifiers (use opaque public IDs)

## Source References

- Product blueprint sections used:
  - 30. Database Design
  - 33. TypeScript Domain Models
  - 37. Privacy and Security
