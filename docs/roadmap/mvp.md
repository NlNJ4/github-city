# MVP Roadmap

## MVP Flow

```
Landing page
→ enter GitHub username (or select fixture)
→ fetch public GitHub data / load fixture
→ normalize GitHub data
→ generate deterministic city
→ render city (isometric PixiJS)
→ click a building → inspect repository information
→ share a public city URL
```

## MVP Scope (Must Have)

- GitHub username input or fixture selection
- Fixture-based data loading (3 profiles)
- Data normalization and scoring
- Deterministic city generation (seeded PRNG)
- Isometric city renderer (PixiJS)
- Pan, zoom, and district focus camera controls
- Building/district inspect panel with "Why this exists"
- Simple monthly timeline with milestone events
- Privacy-filtered public city URL
- One share image (social card)
- 5-6 building archetypes, 3 levels each
- 3 landmark types
- Roads connecting districts
- Parks and open spaces
- Language legend
- Accessible city list view
- Reduced-motion mode
- Responsive layout (desktop + mobile)

## MVP Exclusions (Not Required)

- GitHub OAuth (use fixtures + optional public API)
- Private repository data
- Webhooks or real-time sync
- Achievements and progression (post-MVP)
- Organization support
- Multiplayer or visits
- Advanced 3D rendering
- AI-generated descriptions
- Video/animated export
- Dark mode (beyond included themes)

## Recommended Implementation Order

### Phase 0 — Concept Prototype
Goal: Prove GitHub data can produce a visually interesting city.

1. Create fixture data files (3 developer profiles)
2. Build seeded PRNG utility
3. Implement normalization and scoring
4. Build radial district placement
5. Render placeholder isometric blocks (colored rectangles)
6. Add pan/zoom camera
7. Add road routing
8. Add building placement
9. Implement simple timeline with fixture snapshots

Exit criteria: Two different fixtures create visibly different cities. Refreshing does not change layout.

**Task IDs:** CITY-GEN-001 through CITY-GEN-010, CITY-RENDER-001 through CITY-RENDER-005

### Phase 1 — Data Prototype
Goal: A real user can generate a city from public activity (or fixtures).

1. Build landing page with username input and fixture selector
2. Complete fixture data pipeline (loader → normalizer → generator → renderer)
3. Build inspect panel with source explanations
4. Build accessible list view
5. Add language legend
6. Write deterministic snapshot tests

Exit criteria: Selecting a fixture produces a complete, inspectable city.

**Task IDs:** PROFILE-001 through PROFILE-004, GITHUB-DATA-001 through GITHUB-DATA-004, INSPECT-001 through INSPECT-006

### Phase 2 — Polished MVP
Goal: The product is safe and impressive enough to share publicly.

1. Add building sprites and road textures (small asset kit)
2. Polish camera controls (double-click focus, home button)
3. Add milestone landmarks
4. Build timeline UI and playback
5. Build share image generation
6. Build public city page with OG image
7. Add responsive layout and touch support
8. Add reduced-motion mode
9. Add privacy settings (public/private toggle)
10. Performance optimization (culling, LOD)

Exit criteria: A visitor can view a public city, click around, and understand the metaphor.

**Task IDs:** CITY-RENDER-006 through CITY-RENDER-012, TIMELINE-001 through TIMELINE-007, SHARE-001 through SHARE-005, PUBLIC-001 through PUBLIC-006

## Dependencies Between Features

```
01. Profile Input ──→ 02. Data Fetching ──→ 03. Generation Engine
                                                     │
                                                     ↓
                                             04. City Renderer
                                             05. Repo Inspection
                                             06. Public City Page
                                             07. Share Image
                                             08. Authentication (post-MVP)
                                             09. City Persistence (post-MVP)
                                             10. City Sync (post-MVP)
                                             11. Achievements (post-MVP)
                                             12. Timeline
```

## Definition of Done

The MVP is done when:

- A new user can enter a username (or select fixture) and see a city
- The city is deterministic (same layout on refresh)
- Repositories appear as recognizable districts
- Users can inspect why objects exist
- The city works on desktop and mobile
- Private data absent from public payloads by default
- Users can publish or unpublish their city
- Users can generate a share image
- Core generation logic has deterministic tests
- Public city pages are cached and load quickly
- Error states never show raw GitHub data

## Source References

- Product blueprint sections used:
  - 43. MVP Scope
  - 44. Development Roadmap (Phase 0-2)
  - 56. Definition of Done
  - 57. Recommended First Build Order
  - 59. MVP User Stories
