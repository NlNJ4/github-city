# System Architecture: GitHub City

## High-Level Architecture

```
Browser
  ├─ Next.js UI (App Router)
  ├─ PixiJS city renderer (WebGL isometric)
  └─ Share studio / image export

Next.js server
  ├─ Authentication (Auth.js / Supabase Auth)
  ├─ GitHub API client (Octokit)
  ├─ City API routes
  ├─ Public profile API
  └─ Image generation endpoint

Background jobs
  ├─ Initial GitHub import
  ├─ Incremental synchronization
  ├─ City generation
  ├─ Snapshot persistence
  └─ Weekly summaries (post-MVP)

Supabase
  ├─ PostgreSQL with Row Level Security
  ├─ Storage (images, animations)
  ├─ Realtime (optional, post-MVP)
  └─ Scheduled functions

GitHub
  ├─ OAuth or GitHub App
  ├─ GraphQL API
  ├─ REST API
  └─ Webhooks (post-MVP)
```

## Architectural Principles

1. **City generation engine is independent from React and rendering.** The `city-generator` package accepts normalized data and returns a serializable `CitySnapshot`. It never imports React, PixiJS, or DOM APIs. This enables server-side generation, unit testing, and future renderer swaps.

2. **GitHub data fetching is separate from data normalization.** The `github-client` fetches raw API responses. The `city-normalization` layer transforms them into domain metrics. These are separate concerns.

3. **Three-layer data model:**
   - **Layer 1:** Raw imported events and API responses
   - **Layer 2:** Normalized domain metrics (repository scores, contribution points, activity intensity)
   - **Layer 3:** Generated city snapshot (districts, objects, environment)

4. **Deterministic generation.** Same input + same generator version = identical output. No `Math.random()` in generation code.

5. **Multiple renderers can consume the same `CitySnapshot`.** The snapshot is a plain JSON structure. The renderer is a consumer, not a dependency.

## Package Boundaries

| Package | Responsibility | Dependencies |
|---|---|---|
| `city-domain` | TypeScript types, schemas (Zod), constants | None (pure types) |
| `city-normalization` | Raw data → normalized metrics, scoring formulas | `city-domain` |
| `city-generator` | Normalized data → `CitySnapshot` (layout, placement) | `city-domain`, seeded PRNG |
| `city-renderer` | PixiJS rendering, camera, hit testing, interaction | `city-domain`, PixiJS |
| `github-client` | GitHub API (GraphQL + REST), rate-limit mgmt | Octokit |
| `database` | Drizzle ORM schemas, Supabase client | Drizzle, Supabase |
| `ui` | Reusable React components | shadcn/ui, Tailwind |

## Event Pipeline

```
GitHub event/data
→ validate
→ deduplicate
→ store raw record
→ normalize contribution
→ update repository aggregate
→ determine affected city area
→ generate city patch (or full generation)
→ save city revision
→ invalidate public cache
```

## Generation vs Patching

- Initial import: full generation
- Normal updates: city patch (expand existing areas)
- Theme change: visual-only regeneration
- Generator upgrade: explicit full regeneration
- Privacy change: public snapshot regeneration

## Rendering Layers (bottom to top)

1. Terrain
2. Water
3. Ground decoration
4. Roads
5. District ground tiles
6. Buildings and landmarks
7. Vehicles and residents (post-MVP)
8. Effects and weather
9. Labels
10. Selection overlays
11. UI panels

## Source References

- Product blueprint sections used:
  - 28. System Architecture
  - 35. Rendering Architecture
  - 54. Suggested Repository Structure
  - Architectural boundary recommendation
