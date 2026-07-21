# Feature: City Synchronization

## Summary

Keep the user's city up to date as they continue to develop software on GitHub. Supports initial import, incremental sync, and (post-MVP) webhook-triggered updates.

## User Value

The city should feel alive, updating as the user continues to code. Without sync, the city is a one-time static snapshot.

## Goals

- Import initial full GitHub history
- Perform incremental sync for new activity
- Handle rate limits and retries gracefully
- Support manual refresh with cooldown
- Track sync job status and progress

## Non-Goals

- No webhook-based real-time sync (post-MVP)
- No organization sync (post-MVP)
- No private repository content fetching

## User Stories

- As a returning user, I want my city to show my recent commits, PRs, and releases.
- As a user, I want to manually refresh my city when I know I've done new work.

## User Flow

1. Initial sync: after OAuth, import last year of activity
2. Incremental sync: on return visits, fetch only new/changed data
3. Manual sync: user clicks "Refresh" button, cooldown applies
4. Queue sync job, show progress
5. When complete, generate city patch and save new revision

## Functional Requirements

1. Full import: profile, repos, contribution calendar, milestones
2. Incremental sync: only fetch data newer than `last_synced_at`
3. Manual sync with cooldown (5-minute minimum between manual syncs)
4. Progress reporting (current step, percentage)
5. Rate-limit inspection and backoff
6. Job queue with retry logic
7. Idempotency key for duplicate sync prevention
8. Sync status endpoint for polling

## Business Rules

- Manual refresh cooldown: 5 minutes
- Incremental sync on login (automatic)
- Rate-limit remaining < 100: pause sync, resume after reset
- Failed sync: retry up to 3 times with exponential backoff
- Never fully regenerate city if incremental patch is sufficient
- Duplicate records never create duplicate city objects (idempotency)

## Data Requirements

- `sync_jobs` table (job_type, status, progress, error)
- `last_synced_at` on github_connections
- Rate-limit state (remaining, reset_at)
- Idempotency key for each sync request

## API or External Dependencies

- GitHub GraphQL API (contribution calendar, repos)
- GitHub REST API (releases, tags)
- Background job system (Supabase Edge Functions, Inngest, or Trigger.dev)

## UI States

- **Syncing:** Progress bar with step descriptions
- **Synced:** "Last synced X minutes ago"
- **Manual sync available:** "Refresh city" button
- **Cooldown:** "Refresh available in X minutes"
- **Error:** Sync failed with retry option

## Error States

- Rate limit hit: "GitHub API limit reached, will retry at HH:MM"
- Network error: "Unable to reach GitHub, check your connection"
- Partial failure: "We couldn't sync all repositories. Some may not have updated."
- Job stuck: "This sync is taking longer than expected. You can cancel and try again."

## Edge Cases

- User hasn't pushed in 6 months (fast sync, nothing new)
- User has 1000+ new events (paginate, batch process)
- Repository deleted on GitHub since last sync (mark as archived)
- Private contributions changed from included to excluded (regenerate public snapshot)
- Token revoked between login and sync (detect, prompt re-auth)

## Security and Privacy Considerations

- Sync only uses scoped access token
- Token never leaves server
- Sync job status does not expose GitHub data
- Job queue authenticated per user

## Accessibility Considerations

- Sync progress announced to screen readers
- Error messages clear and actionable
- Cooldown timer communicated accessibly

## Performance Considerations

- Initial sync should complete in < 30 seconds for typical user
- Incremental sync targets < 10 seconds
- Sync jobs run in background, non-blocking for UI
- Progress polling uses lightweight endpoint
- Cursors and checkpoints stored for resumability

## Acceptance Criteria

1. Initial full import completes and generates a city
2. Incremental sync only fetches data since last sync
3. Manual refresh button updates the city
4. Rate-limit exceeded pauses sync and resumes after reset
5. Sync job retries on failure
6. Duplicate sync requests are idempotent
7. Sync progress is visible to the user
8. Token revocation detected and re-auth prompted

## Dependencies

- Feature 08 (Authentication) — provides access token
- Feature 09 (City Persistence) — stores sync results

## Implementation Tasks

### SYNC-001: Build initial sync job
- **Outcome:** Job that fetches all required GitHub data for a user
- **Files:** `apps/worker/jobs/initial-sync.ts`
- **Dependencies:** Feature 08
- **Testing:** Run sync with fixture data, verify all data fetched
- **Notes:** Implement pagination for large repository lists

### SYNC-002: Build incremental sync logic
- **Outcome:** Only fetch data newer than last_synced_at
- **Files:** `apps/worker/jobs/incremental-sync.ts`
- **Dependencies:** SYNC-001
- **Testing:** Run initial sync, add new data to fixture, run incremental, verify only new data fetched
- **Notes:** Store sync cursors for resumability

### SYNC-003: Implement sync job queue
- **Outcome:** Enqueue, process, track, and retry sync jobs
- **Files:** `apps/worker/queue.ts`, `apps/worker/job-runner.ts`
- **Dependencies:** SYNC-001, Feature 09
- **Testing:** Enqueue job, verify processing, verify status tracking
- **Notes:** Use Supabase Edge Functions or simple DB-based queue

### SYNC-004: Build sync status API
- **Outcome:** Pollable endpoint for current sync job progress
- **Files:** `apps/web/app/api/sync/status/route.ts`
- **Dependencies:** SYNC-003
- **Testing:** Poll status during sync, verify progress values
- **Notes:** Lightweight, no auth data exposed

### SYNC-005: Add manual sync UI
- **Outcome:** Refresh button with cooldown, progress display
- **Files:** `apps/web/features/settings/sync-controls.tsx`
- **Dependencies:** SYNC-004
- **Testing:** Click refresh, verify job starts, cooldown limits clicks
- **Notes:** Show last-synced timestamp

### SYNC-006: Handle rate-limit and token revocation
- **Outcome:** Pause on rate limit, prompt re-auth on token revocation
- **Files:** `packages/github-client/src/rate-limit.ts`, `packages/github-client/src/token-check.ts`
- **Dependencies:** SYNC-001
- **Testing:** Mock rate-limit headers, verify pause/resume
- **Notes:** Check rate-limit before each GraphQL query

## Testing Requirements

- Unit: rate-limit logic pauses correctly under threshold
- Unit: idempotency key prevents duplicate jobs
- Integration: initial sync → incremental sync → same state
- Integration: sync retries on failure
- E2E: trigger manual sync, see progress, see updated city

## Open Questions

- What background job system should be used? (Blueprint suggests Supabase Edge Functions, Inngest, or Trigger.dev.)
- Should the MVP include background sync at all, or only manual? (Blueprint says MVP should have scheduled sync.)

## Source References

- Product blueprint sections used:
  - 24.4 Rate Limits
  - 24.5 Synchronization Model
  - 24.6 Freshness Strategy
  - 28.3 Event Pipeline
  - 28.4 Full Generation vs Patches
  - 59. Story 8 — Synchronize New Activity
