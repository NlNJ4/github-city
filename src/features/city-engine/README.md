# Feature: City Engine

Responsible for normalizing GitHub data and generating deterministic city snapshots.

## Boundaries

- Data normalization (raw → metrics)
- Contribution scoring
- Seeded random number generation
- District placement and grouping
- Building and landmark placement
- Road routing
- Environment generation
- Collision detection and validation
- City snapshot serialization
- Incremental patching

## Dependencies

- `@/types` for `CitySnapshot`, `CityDistrict`, `CityObject`, etc.
- `@/config` for scoring constants and tier definitions
- No React, DOM, or rendering dependencies

## Not Here

- GitHub API fetching (belongs in github)
- Rendering (belongs in city-renderer)
- UI components (belongs in app/components)
