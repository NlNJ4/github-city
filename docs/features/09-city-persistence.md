# Feature: City Persistence

## Summary

Store city snapshots, revisions, and associated data in the database so the city persists between visits, supports timeline scrubbing, and can be served as a cached public page.

## User Value

Without persistence, the city disappears on refresh. With it, users can return, see their city again, and travel back in time.

## Goals

- Persist generated city snapshots to PostgreSQL
- Store revision history for timeline support
- Support privacy-filtered public snapshots
- Enable cached public page serving

## Non-Goals

- No real-time synchronization (see Feature 10)
- No file/blob storage for large assets (post-MVP)
- No distributed caching beyond CDN

## User Stories

- As a user, I want my city to be there when I come back tomorrow.
- As a user, I want to view how my city looked last month.

## User Flow

1. Generation completes → snapshot saved as new revision
2. On next visit → latest revision loaded from database
3. Timeline scrubbing → fetch specific revision
4. Public page → serve privacy-filtered snapshot from cache

## Functional Requirements

1. Save `CitySnapshot` JSON to `city_revisions` table
2. Load latest revision for a user
3. List available revisions with timestamps and reasons
4. Load specific revision by number
5. Generate and store privacy-filtered public snapshot
6. Delete all user city data on account deletion
7. Cache public snapshots

## Business Rules

- Each generation creates a new revision (revision_number increments)
- Revisions are immutable (never edited, only appended)
- Keep last 50 revisions, archive older ones (configurable)
- Public snapshot is a filtered copy of latest revision
- Last valid city preserved if generation fails

## Data Requirements

- `cities` table (one row per user)
- `city_revisions` table (one row per generation/patch)
- `city_districts` table
- `city_objects` table
- `city_timeline_events` table

## API or External Dependencies

- Supabase PostgreSQL
- Drizzle ORM or Supabase client
- Row Level Security policies for data isolation

## UI States

- **Persisted:** City loads from database, ready to view
- **Loading:** Fetching city from database
- **Stale:** Shows "generated X days ago" with refresh prompt

## Error States

- Database connection failure: fallback to last cached version in browser
- Revision not found: "This point in your history is no longer available"
- Migration in progress: maintenance mode message

## Edge Cases

- Very large snapshot (Metropolis): compress JSON, consider chunking
- Concurrent writes during sync: use optimistic locking or revision sequence
- Database migration between generator versions: handle gracefully
- User returns after 1 year with 1000+ revisions: paginated revision list

## Security and Privacy Considerations

- Row Level Security ensures users can only read their own data
- Public snapshot endpoint returns only filtered data
- Delete cascades on user account deletion
- City data encrypted at rest (database-level encryption)

## Accessibility Considerations

- Loading states have screen reader announcements
- Error states are descriptive and actionable
- Timestamps and revision numbers in accessible format

## Performance Considerations

- Latest revision query indexed by `(city_id, revision_number)`
- Public snapshot cached at CDN level, not per-request
- Snapshot compression (JSON gzip)
- Revision list paginated (20 per page)
- Database connection pooling

## Acceptance Criteria

1. Generated city is persisted to database
2. Returning to the app loads the same city
3. Revision history shows all generations with timestamps
4. Loading a specific revision renders correct city state
5. Public snapshot contains no private data
6. Account deletion removes all city data
7. Latest revision loads in under 500ms

## Dependencies

- Feature 03 (City Generation Engine) — produces snapshot to persist
- Feature 08 (Authentication) — provides user identity

## Implementation Tasks

### PERSIST-001: Define database schemas and migrations
- **Outcome:** All city-related tables created in Supabase
- **Files:** `supabase/migrations/001_city_tables.sql`, `packages/database/src/schema/city.ts`
- **Dependencies:** None (run before any persistence logic)
- **Testing:** Run migration, verify table creation
- **Notes:** Match schema from data-model.md

### PERSIST-002: Implement city snapshot save/load
- **Outcome:** Functions to save and load latest city revision
- **Files:** `packages/database/src/queries/city.ts`
- **Dependencies:** PERSIST-001
- **Testing:** Save snapshot, load it, verify same data
- **Notes:** Use Drizzle ORM for type-safe queries

### PERSIST-003: Build revision history
- **Outcome:** List, get specific revision, compare revisions
- **Files:** `packages/database/src/queries/revisions.ts`
- **Dependencies:** PERSIST-001
- **Testing:** Save multiple revisions, list them, load specific one
- **Notes:** Index by city_id + revision_number

### PERSIST-004: Implement public snapshot caching
- **Outcome:** Privacy-filtered snapshot stored in cache table or CDN
- **Files:** `apps/web/app/api/public/[slug]/city/route.ts`
- **Dependencies:** Feature 06, PERSIST-002
- **Testing:** Verify cache hit/miss behavior
- **Notes:** Use Supabase or CDN cache

### PERSIST-005: Add RLS policies
- **Outcome:** Users can only read/write their own city data
- **Files:** `supabase/migrations/002_rls_policies.sql`
- **Dependencies:** PERSIST-001
- **Testing:** Verify user isolation (User A cannot read User B's data)
- **Notes:** Test with multiple user sessions

### PERSIST-006: Implement data cleanup on account deletion
- **Outcome:** Deleting account cascades to all city data
- **Files:** `packages/database/src/queries/cleanup.ts`
- **Dependencies:** PERSIST-001
- **Testing:** Delete user, verify all related records removed
- **Notes:** Use database CASCADE or manual cleanup in transaction

## Testing Requirements

- Unit: save/load roundtrip preserves snapshot data
- Integration: revision history ordered correctly
- Integration: RLS prevents cross-user access
- Integration: public snapshot has no private fields
- E2E: generate city, refresh, city still there

## Open Questions

- Should snapshot JSON be stored in a separate storage bucket (S3/R2) or in PostgreSQL JSONB? (Blueprint uses PostgreSQL.)

## Source References

- Product blueprint sections used:
  - 30.2 City Tables
  - 37.7 Row Level Security
  - 59. Story 3 — Generate the First City
