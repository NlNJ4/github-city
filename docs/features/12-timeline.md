# Feature: Timeline and Time Travel

## Summary

A timeline control that lets users scrub through the city's history, watch it grow through snapshots, and see milestone events marked along the way.

## User Value

The timeline is one of the strongest differentiators. It transforms a static city into a dynamic record of a developer's journey over time.

## Goals

- Display a timeline scrubber at the bottom of the city view
- Show city state at selected time points (months for MVP)
- Mark milestone events (repo creation, first PR, release, archive)
- Support a basic growth playback animation

## Non-Goals

- No day-by-day scrubbing (MVP uses monthly granularity)
- No video export of playback (post-MVP)
- No comparison mode (post-MVP)
- No historical GitHub data beyond what we have stored

## User Stories

- As a user, I want to see how my city looked a year ago.
- As a user, I want to watch my city grow from nothing to its current state.
- As a user, I want to see milestone events along the timeline.

## User Flow

1. User opens city view
2. Timeline control visible at bottom of screen
3. Timeline shows months (or revisions) as tick marks
4. Milestone events shown as pins/indicators on the timeline
5. User drags scrubber to a past month
6. City transitions to that month's snapshot
7. Milestone information shown in associated event list
8. User can click "Play" to animate through timeline
9. User returns to "Now" to see latest state

## Functional Requirements

1. Timeline track with month markers (MVP granularity)
2. Draggable scrubber handle
3. Milestone event pins on timeline
4. Event list panel showing events at selected time
5. "Play" button for growth animation
6. "Now" button to return to latest revision
7. Snapshot loading when time position changes
8. District-level timeline (showing that district's growth)

## Business Rules

- Timeline granularity: monthly for MVP, expandable later
- City snapshots stored as city_revisions
- Timeline events stored in city_timeline_events table
- Playback speed: 1 month per second (configurable)
- Only public events shown on public timeline
- Milestones: repo creation, first merged PR, release, archive, revival

## Data Requirements

- `city_revisions` table (snapshot for each time point)
- `city_timeline_events` table (milestones with timestamps)
- Generator must support generating historical snapshots (or store monthly)

## API or External Dependencies

- `GET /api/city/revisions` — list available revisions
- `GET /api/city/revisions/:revision` — specific snapshot
- `GET /api/public/:slug/timeline` — public timeline events

## UI States

- **Loaded:** Timeline visible with markers and scrubber at "Now"
- **Scrubbing:** City transitioning to selected time point
- **Playing:** City animating through time
- **At past point:** "Viewing [month year]" indicator with "Back to Now" button
- **No history:** Timeline shows only current month (new user)

## Error States

- Revision data missing: "Historical data for this point is unavailable"
- Timeline event without snapshot: show event text but skip visual transition
- Playback interrupted by user action: stop animation

## Edge Cases

- User with only 1 month of history (timeline shows single point)
- User with 10+ years of history (lots of revisions — paginate or aggregate to months)
- Very old revision with different generator version (migrate or show as-is)
- City regeneration resets timeline or appends? (Append: old revisions preserved)
- Private events on public timeline (filtered out)
- Empty months between events (show previous state, no change)

## Security and Privacy Considerations

- Public timeline only includes public events
- Private milestones (private repo creation, private releases) excluded
- Timeline events never link to private resources

## Accessibility Considerations

- Timeline is keyboard operable (arrow keys to scrub, Enter to play/pause)
- Current time position announced to screen reader
- Milestones announced as focusable list items
- Playback respects reduced-motion (instant transitions, no animation)
- Timeline has accessible label and descriptions

## Performance Considerations

- Monthly snapshots pre-generated and stored (not computed on-the-fly)
- Snapshot loading should be instant (preloaded for adjacent months)
- Playback preloads upcoming snapshots
- Maximum 24-36 monthly snapshots in MVP view
- Older snapshots loaded on demand

## Acceptance Criteria

1. Timeline scrubber is visible at bottom of city view
2. Scrubbing to a past month shows that month's city state
3. Milestone pins appear on timeline at correct positions
4. Clicking a milestone shows event details
5. Play button animates through timeline from start to now
6. "Back to Now" returns to latest revision
7. Public timeline shows only public events
8. Reduced-motion disables playback animation

## Dependencies

- Feature 03 (City Generation Engine) — must support historical snapshot generation
- Feature 09 (City Persistence) — stores revisions and timeline events

## Implementation Tasks

### TIMELINE-001: Define timeline event types and storage
- **Outcome:** Timeline event schema, database table, generation logic
- **Files:** `packages/city-domain/src/timeline.ts`, `packages/database/src/schema/timeline.ts`
- **Dependencies:** Feature 03
- **Testing:** Generate events from fixture data, verify all expected events present
- **Notes:** Events generated during city generation from available milestones

### TIMELINE-002: Build timeline UI component
- **Outcome:** Bottom timeline bar with month markers, scrubber, play button
- **Files:** `apps/web/features/timeline/timeline-bar.tsx`
- **Dependencies:** None (UI only)
- **Testing:** Verify scrubber position, play/pause behavior
- **Notes:** Use range input or custom SVG track

### TIMELINE-003: Implement snapshot loading on timeline change
- **Outcome:** Selecting a timeline position loads corresponding city revision
- **Files:** `apps/web/features/timeline/timeline-sync.ts`
- **Dependencies:** TIMELINE-002, Feature 09
- **Testing:** Scrub to month, verify city snapshot changes
- **Notes:** Preload adjacent snapshots for smooth scrubbing

### TIMELINE-004: Add milestone event pins
- **Outcome:** Milestone indicators on timeline, clickable for event details
- **Files:** `apps/web/features/timeline/event-pins.tsx`, `apps/web/features/timeline/event-list.tsx`
- **Dependencies:** TIMELINE-002
- **Testing:** Verify pins at correct positions, click shows event details
- **Notes:** Group nearby pins to avoid overlap

### TIMELINE-005: Build playback animation
- **Outcome:** Auto-advance through timeline months with city transitions
- **Files:** `apps/web/features/timeline/playback.ts`
- **Dependencies:** TIMELINE-003
- **Testing:** Play from start, verify transitions, pause/resume
- **Notes:** 1 second per month default, configurable

### TIMELINE-006: Add "Back to Now" button
- **Outcome:** Button to return to latest revision
- **Files:** `apps/web/features/timeline/back-to-now.tsx`
- **Dependencies:** TIMELINE-002
- **Testing:** Scrub to past, click Back, verify latest state
- **Notes:** Animated transition or instant (respect reduced motion)

### TIMELINE-007: Implement public timeline filtering
- **Outcome:** Public API returns only public events
- **Files:** `packages/city-domain/src/privacy.ts` (extend), `apps/web/app/api/public/[slug]/timeline/route.ts`
- **Dependencies:** Feature 06
- **Testing:** Verify private events filtered from public timeline
- **Notes:** Same privacy filter pipeline as city snapshot

## Testing Requirements

- Unit: timeline event generation creates correct events from fixture data
- Unit: privacy filter removes private events
- Integration: loading revision returns correct snapshot
- E2E: scrub timeline, verify city changes
- E2E: play animation from start to now
- E2E: milestone click shows event details

## Open Questions

- Should monthly snapshots be pre-generated during initial generation, or computed on-the-fly from current data? (Blueprint suggests storing monthly snapshots.)
- What is the minimum history window for MVP? (Blueprint says "last year".)

## Source References

- Product blueprint sections used:
  - 18. Timeline and Time Travel
  - 20.2 City Dashboard (timeline control)
  - 59. Story 7 — Travel Through Time
