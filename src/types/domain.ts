export interface GitHubUser {
  id: string;
  githubUserId: number;
  login: string;
  name: string | null;
  avatarUrl: string;
  citySlug: string;
}

export interface Repository {
  id: string;
  userId: string;
  githubRepositoryId: number;
  ownerLogin: string;
  name: string;
  visibility: "PUBLIC" | "PRIVATE";
  isFork: boolean;
  isArchived: boolean;
  primaryLanguage: string | null;
  languages: Record<string, number>;
  starsCount: number;
  forksCount: number;
  createdAt: string;
  pushedAt: string | null;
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

export interface GridPoint {
  x: number;
  y: number;
  z?: number;
}

export interface DistrictFootprint {
  tiles: Array<{ x: number; y: number }>;
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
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

export type CityObjectType =
  | "building"
  | "landmark"
  | "road"
  | "park"
  | "water"
  | "vehicle"
  | "decoration";

export interface CityObject {
  id: string;
  key: string;
  districtId?: string;
  type: CityObjectType;
  archetype: string;
  level: number;
  position: GridPoint;
  rotation: 0 | 90 | 180 | 270;
  source?: {
    type: ActivityKind | "repository_metric";
    id?: string;
    explanation: string;
  };
  properties: Record<string, unknown>;
}

export interface CityGenerationInput {
  userId: string;
  cityId: string;
  githubUserId: number;
  themeId: string;
  generatorVersion: number;
  repositories: RepositoryInput[];
  milestones: MilestoneEvent[];
}

export interface CitySnapshot {
  cityId: string;
  userId: string;
  seed: string;
  generatorVersion: number;
  generatedAt: string;
  themeId: string;
  bounds: {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
  };
  districts: CityDistrict[];
  objects: CityObject[];
  environment: CityEnvironment;
}

export interface CityEnvironment {
  terrain: string;
  weather: string;
  timeOfDay: string;
  activityIntensity: number;
}

export interface RepositoryInput {
  id: string;
  githubId: number;
  name: string;
  owner: string;
  visibility: "PUBLIC" | "PRIVATE";
  isFork: boolean;
  isArchived: boolean;
  primaryLanguage: string | null;
  languages: Record<string, number>;
  stars: number;
  forks: number;
  createdAt: string;
  pushedAt: string | null;
  metrics: RepositoryMetrics;
}

export interface MilestoneEvent {
  id: string;
  repositoryId: string;
  type: "release" | "first_pr_merged" | "repo_created" | "stars_milestone";
  title: string;
  occurredAt: string;
  metadata?: Record<string, unknown>;
}

export interface TimelineEvent {
  id: string;
  cityId: string;
  repositoryId: string | null;
  eventType: string;
  occurredAt: string;
  title: string;
  description: string | null;
  isPublic: boolean;
  sourceUrl: string | null;
}

export interface GeneratorVersion {
  major: number;
  minor: number;
  patch: number;
}
