# Feature: City Generation Engine

## Summary

The core procedural generation system that transforms normalized GitHub activity data into a deterministic `CitySnapshot`. This is the heart of the product and must remain independent from rendering.

## User Value

Every developer sees a unique, meaningful city that reflects their actual work patterns. The city is deterministic so it stays stable between visits.

## Goals

- Accept normalized repository metrics and contribution data
- Generate deterministic district layouts, building placements, roads, and environment
- Produce a serializable `CitySnapshot` JSON object
- Ensure visual diversity across different developer profiles
- Support incremental patching for new activity

## Non-Goals

- No rendering logic (that is the renderer's job)
- No GitHub API calls
- No React or DOM dependencies
- No real-time or animation logic

## User Stories

- As a user, I want my city to look different from other developers' cities based on my actual data.
- As a user, I want the city layout to stay the same every time I visit.
- As a developer, I want the generation logic to be testable without a browser.

## User Flow

1. Normalized data arrives from the data-fetching layer
2. Generator calculates seeds from user ID, theme, and version
3. Generator ranks repositories by importance score
4. Generator groups small repos into experiment district
5. Generator places district anchors using radial layout
6. Generator builds road graph connecting districts
7. Generator places buildings, landmarks, parks in district plots
8. Generator runs collision validation
9. Generator produces `CitySnapshot` JSON

## Functional Requirements

1. Seeded PRNG utility (no `Math.random()`)
2. Repository scoring algorithm with weighted formula
3. District grouping logic (top N as individual districts, rest grouped)
4. Radial district placement
5. Road routing between district anchors
6. Building placement within district footprint
7. Landmark placement based on milestones
8. Environment generation (terrain, weather, time)
9. Collision detection and resolution
10. Snapshot serialization
11. Incremental patching for updates

## Business Rules

- One repository becomes one district (top 12)
- Repositories beyond top 12 grouped into "Experiments" district
- Forks grouped into "Fork Harbor"
- Archived repos grouped into "Old Code District"
- District size determined by normalized score, not raw commits
- Building levels determined by activity tiers
- Landmarks placed for releases (count threshold: 3+)
- Roads connect related districts (shared language, org, period)
- Same input + same version = identical output

## Data Requirements

- `RepositoryMetrics[]` (scores, activity, language)
- `NormalizedContribution[]` (daily counts per activity type)
- Repository grouping configuration
- Theme ID and generator version
- **Output:** `CitySnapshot`

## API or External Dependencies

- None (pure computation)

## UI States

- **Generating:** Progress messages in parent component
- **Complete:** Snapshot ready for renderer
- **Error:** Generation failure with last-good-snapshot fallback

## Error States

- No repositories: generate "Camp" tier city with empty plot
- Invalid input data: schema validation failure, clear error message
- Collision validation failure: log and regenerate with adjusted params
- Generator version mismatch: prompt user to migrate or keep current

## Edge Cases

- Single-repository user (generates a small village)
- User with 100+ repos (grouping kicks in)
- User with only forks (Fork Harbor becomes main district)
- User with no public activity (Camp tier, encouragement message)
- All repos in one language (coherent architectural theme)
- User with extreme star count (log scale prevents distortion)

## Security and Privacy Considerations

- Generator must accept a privacy filter flag
- Private repository data must be excluded from public snapshot
- Generator must not leak internal IDs into public output

## Accessibility Considerations

- Generator output includes text descriptions for accessibility layer
- District names and building explanations generated during this phase

## Performance Considerations

- Generation should complete in < 5 seconds for typical user
- Large accounts (50+ repos) may take longer but still < 10 seconds
- Patching is faster than full generation

## Acceptance Criteria

1. Three different fixture profiles produce visibly different city layouts
2. Same fixture produces identical output on every run
3. All generator output is valid JSON matching `CitySnapshot` schema
4. No `Math.random()` calls in generation code
5. Generator runs in Node.js without browser APIs
6. Collision validation passes on all fixtures
7. District grouping correctly handles 2, 12, and 50+ repositories

## Dependencies

- Feature 02 (GitHub Data Fetching) — provides input data
- Architecture: `city-domain` types and `city-normalization`

## Implementation Tasks

### CITY-GEN-001: Implement seeded PRNG utility
- **Outcome:** Deterministic random number generator with mulberry32 or similar
- **Files:** `packages/city-generator/src/seeded-random.ts`
- **Dependencies:** None
- **Testing:** Verify same seed produces same sequence, different seeds produce different sequences
- **Notes:** Must be pure function, no state

### CITY-GEN-002: Build repository scoring module
- **Outcome:** Function that computes `repositoryScore` from metrics
- **Files:** `packages/city-normalization/src/scoring.ts`
- **Dependencies:** `city-domain` types
- **Testing:** Unit tests for score formula, verify cap behavior
- **Notes:** Match formula from city-generation-rules.md exactly

### CITY-GEN-003: Implement district grouping logic
- **Outcome:** Group repos into individual districts + experiment/harbor/historic groups
- **Files:** `packages/city-generator/src/districts/grouping.ts`
- **Dependencies:** CITY-GEN-002
- **Testing:** Test with 1, 12, 15, 50 repos
- **Notes:** Configurable full-district limit (default 12)

### CITY-GEN-004: Build radial district placement
- **Outcome:** Place district anchors on grid using radial layout by score
- **Files:** `packages/city-generator/src/layout/placement.ts`
- **Dependencies:** CITY-GEN-001, CITY-GEN-003
- **Testing:** Verify largest district is central, no overlapping anchors
- **Notes:** Reserve expansion rings

### CITY-GEN-005: Implement road routing
- **Outcome:** Connect district anchors with road segments using simple algorithm
- **Files:** `packages/city-generator/src/roads/routing.ts`
- **Dependencies:** CITY-GEN-004
- **Testing:** Verify all districts connected, no isolated districts
- **Notes:** Simple L-shaped or A* routing

### CITY-GEN-006: Build building placement engine
- **Outcome:** Fill district footprints with buildings based on activity data
- **Files:** `packages/city-generator/src/buildings/placement.ts`
- **Dependencies:** CITY-GEN-001, CITY-GEN-004
- **Testing:** Verify building count matches expected, no overlaps
- **Notes:** Different archetypes for different activity types

### CITY-GEN-007: Implement landmark placement
- **Outcome:** Place landmarks for releases and major milestones
- **Files:** `packages/city-generator/src/buildings/landmarks.ts`
- **Dependencies:** CITY-GEN-004
- **Testing:** Verify landmarks appear for repos with 3+ releases
- **Notes:** Landmark takes priority placement in district

### CITY-GEN-008: Build collision detection and resolution
- **Outcome:** Detect overlapping objects and resolve deterministically
- **Files:** `packages/city-generator/src/validation/collisions.ts`
- **Dependencies:** CITY-GEN-005, CITY-GEN-006
- **Testing:** Property-based tests for random layouts
- **Notes:** Use spatial hash grid

### CITY-GEN-009: Implement environment generator
- **Outcome:** Generate terrain, weather, and time-of-day based on data
- **Files:** `packages/city-generator/src/environment/generator.ts`
- **Dependencies:** CITY-GEN-001, CITY-GEN-004
- **Testing:** Verify terrain matches seed, weather reflects activity
- **Notes:** Terrain archetypes from city-generation-rules.md

### CITY-GEN-010: Build CitySnapshot serializer
- **Outcome:** Assemble all components into final `CitySnapshot` object
- **Files:** `packages/city-generator/src/generator.ts`
- **Dependencies:** CITY-GEN-002 through CITY-GEN-009
- **Testing:** Integration test with fixture data, verify snapshot hash stability
- **Notes:** This is the main entry point

### CITY-GEN-011: Implement incremental city patching
- **Outcome:** Apply changes from new activity without full regeneration
- **Files:** `packages/city-generator/src/patching.ts`
- **Dependencies:** CITY-GEN-010
- **Testing:** Verify patch doesn't move existing buildings, only adds
- **Notes:** Post-MVP priority

### CITY-GEN-012: Write deterministic snapshot tests
- **Outcome:** Tests proving identical inputs produce identical snapshot hashes
- **Files:** `tests/generator/determinism.test.ts`
- **Dependencies:** CITY-GEN-010
- **Testing:** N/A (these are the tests)
- **Notes:** Include all 3 fixtures

## Testing Requirements

- Unit: scoring formula matches expected values for known inputs
- Unit: seeded PRNG produces expected sequences
- Unit: district grouping handles edge cases
- Unit: collision detection finds known overlaps
- Determinism: identical inputs produce identical snapshots
- Property-based: random valid inputs never produce invalid output
- Integration: fixture → normalization → generation produces valid city

## Open Questions

- Should the MVP include incremental patching or only full generation?
- What is the minimum building count for the smallest "Camp" city?

## Source References

- Product blueprint sections used:
  - 11. City Generation System
  - 12. District System
  - 13. Building System
  - 14. Roads, Parks, Water
  - 25. Data Normalization
  - 26. Contribution Scoring
  - 27. Deterministic Procedural Generation
  - 34. City Generation Pseudocode
