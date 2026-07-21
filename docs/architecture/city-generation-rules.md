# City Generation Rules

## Determinism

The generator must be fully deterministic. No `Math.random()`.

### Seed Design

```typescript
const seed = hash(`${githubUserId}:${themeId}:${generatorVersion}`);
const districtSeed = hash(`${seed}:${repositoryId}`);
const buildingSeed = hash(`${districtSeed}:${activityType}:${buildingIndex}`);
```

### Generator Versioning

- Store `generator_version` with every city snapshot
- Existing cities remain stable when algorithm changes
- Users may preview a new generation, then explicitly choose to migrate

## Normalization

### Per-Activity Caps

| Activity | Base Points | Daily Cap |
|---|---|---|
| Commit contribution | 1 | 8 |
| Pull request opened | 4 | 12 |
| Pull request merged | 8 | 24 |
| Pull request review | 5 | 20 |
| Issue opened | 2 | 8 |
| Issue closed | 4 | 16 |
| Release published | 20 | 40 |
| New repository | 8 | 16 |

### Scaling

```typescript
// Per-repository normalization
normalized = Math.log(1 + rawValue) / Math.log(1 + referenceMax);

// Stars
impactScore = Math.log10(stars + 1);

// Diversity bonus
diversityBonus = 1 + Math.min(uniqueActivityTypes * 0.05, 0.25);

// Sustained effort bonus
sustainedBonus = 1 + Math.min(activeWeeksInQuarter * 0.015, 0.20);

// Recency decay
recencyWeight = Math.exp(-daysSinceActivity / halfLife);
```

Half-life: 30 days for traffic/lights, 120 days for district status, infinity for historical buildings.

## Repository Importance Score

```typescript
repositoryScore =
  0.25 * normalizedActiveMonths
+ 0.20 * normalizedMergedPRs
+ 0.15 * normalizedUniqueContributionDays
+ 0.15 * normalizedReleases
+ 0.10 * normalizedReviews
+ 0.05 * normalizedIssuesClosed
+ 0.05 * normalizedStarsLog
+ 0.05 * normalizedCollaborators;
```

## District Footprint

```typescript
footprint = minFootprint + Math.round(repositoryScore * footprintRange);
```

## City Size Tiers

| Tier | Label | Visual Scale |
|---|---|---|
| 0 | Camp | Tent, workshop, dirt road |
| 1 | Hamlet | 3–8 structures |
| 2 | Village | 8–20 structures |
| 3 | Town | 20–50 structures |
| 4 | City | 50–120 structures |
| 5 | Metropolis | Dense skyline |

## City Shape Archetypes

- **Linear:** activity concentrated in few repos
- **Cluster:** several equally important repos
- **Hub-and-spoke:** one dominant repo with side projects
- **Archipelago:** many separate experiments
- **Grid:** consistent, balanced history
- **Old town + expansion:** long account with recent new focus

## District Grouping Rules

- Top 12 repositories become full districts
- Small repositories grouped into "Experiment Quarter"
- Archived repos grouped into "Old Code District"
- Forks grouped into "Fork Harbor"
- Group by language or organization (optional)

## Generation Stages

1. Normalize GitHub data
2. Derive repository weights
3. Rank repositories by meaningful activity
4. Assign district archetypes
5. Generate district footprints
6. Build road graph
7. Place landmarks
8. Fill buildings by activity category
9. Add environmental features
10. Apply language-based materials
11. Apply age and activity state
12. Run overlap and readability checks
13. Save generated city snapshot

## Layout Algorithm (MVP)

- Coarse isometric grid
- Radial district placement by importance
- Largest district near center
- Rectangular or organic masks
- A* road routing between anchors
- Reserve expansion rings around districts

## Collision Handling

- Spatial hash grid for quick occupancy tests
- Minimum spacing by building class
- Landmark priority placement
- Deterministic fallback positions
- District boundary expansion when no valid tile exists

## Stable Growth (Patching)

1. Keep existing district anchors fixed
2. Reserve expansion rings around districts
3. Add buildings to available plots in deterministic order
4. Extend roads only when necessary
5. Move objects only during explicit city regeneration

## GitHub-to-City Metaphor

| GitHub Signal | City Representation |
|---|---|
| Repository | District/neighborhood |
| Commit | Construction progress (aggregated) |
| PR opened | Construction crane or workshop |
| PR merged | Completed building upgrade |
| PR review | Civic office or collaboration hub |
| Issue opened | Service request |
| Issue closed | Repair completed |
| Release/tag | Landmark, tower, station |
| Fork | Satellite neighborhood |
| Star | Visitors, lights (log scale) |
| Language | Architectural style/material |
| Documentation | Library, school, museum |
| Tests/CI | Utility infrastructure |
| Archived repo | Historic district (dimmed) |

## Source References

- Product blueprint sections used:
  - 10. GitHub-to-City Metaphor
  - 11. City Generation System
  - 12. District System
  - 13. Building System
  - 14. Roads, Parks, Water
  - 25. Data Normalization
  - 26. Contribution Scoring
  - 27. Deterministic Procedural Generation
  - 34. City Generation Pseudocode
