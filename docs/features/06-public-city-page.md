# Feature: Public City Page

## Summary

A publicly accessible, shareable URL for each user's city. Shows a read-only interactive version of the city with privacy-safe data.

## User Value

This is how users share their developer identity. It creates the viral loop: share city → visitor sees it → visitor builds their own.

## Goals

- Serve a cached, privacy-filtered version of the city to unauthenticated visitors
- Provide Open Graph metadata for social sharing previews
- Support a unique, user-chosen slug for each city

## Non-Goals

- No logged-in features on public page (no editing, no generation)
- No comments or reactions (post-MVP)
- No comparison or ranking (post-MVP)

## User Stories

- As a user, I want a public link I can add to my portfolio, resume, and social profiles.
- As a visitor, I want to see someone's city without signing in.

## User Flow

1. User navigates to Settings → Public Profile
2. User enables public city, chooses or confirms a unique slug
3. System generates the public snapshot (privacy-filtered)
4. User copies URL: `city.example.com/username`
5. Visitor opens URL → sees filtered city with OG image

## Functional Requirements

1. Public route: `/city/:slug`
2. Privacy-filtered city snapshot served to unauthenticated users
3. Open Graph meta tags (title, description, image)
4. Read-only city viewer (no generation controls)
5. User avatar, GitHub link, city age, top districts, selected achievements
6. Public city cache with CDN
7. Toggle on/off in settings
8. Preview public version before publishing

## Business Rules

- Public is opt-in, never default
- User must confirm or choose a unique slug
- Private repository details entirely excluded
- Only public achievement data shown
- Unpublishing makes public URL 404 without deleting private city
- Changing privacy setting regenerates public snapshot
- Public pages are cached aggressively (CDN, 1-hour TTL)

## Data Requirements

- Privacy-filtered `CitySnapshot` (no private names, URLs, IDs)
- User avatar URL, GitHub login, city tier
- Public achievement list
- OG image URL

## API or External Dependencies

- `GET /api/public/:slug` — public profile metadata
- `GET /api/public/:slug/city` — public city snapshot
- `GET /api/public/:slug/timeline` — public timeline events
- `GET /api/og/:slug` — dynamic OG image

## UI States

- **Loaded:** Interactive city with visitor controls (pan, zoom, click)
- **Loading:** Skeleton or loading state
- **Not found:** 404 page with "This city has not been published yet"
- **Private:** City exists but owner has not published

## Error States

- Slug not found: 404 with search suggestion
- City generation stale: show cached version with "last updated" timestamp
- Rate limited: static fallback image

## Edge Cases

- User deletes data while someone is viewing the page (serve cached version until refresh)
- User changes slug (old slug should 301 redirect or 404)
- User with no public repos but public city enabled (show abstract city)
- Very long slug (limit to valid URL characters)

## Security and Privacy Considerations

- Public endpoint must never return private data
- Slug enumeration protection (rate-limit public endpoints)
- No authenticated actions from public page
- OG image generated server-side, contains no private info
- Preview mode shows exact public version before publishing

## Accessibility Considerations

- Public page is fully keyboard accessible
- Visitor can navigate the accessible list view without signing in
- OG image has alt text

## Performance Considerations

- Public page must load under 2 seconds (CDN cached)
- Snapshot payload under 1 MB compressed
- OG image generated once, cached forever
- City viewer read-only (no generation overhead)

## Acceptance Criteria

1. Public URL loads a privacy-filtered city for unauthenticated visitors
2. OG tags render correctly in social media previews
3. User can toggle public status in settings
4. User can preview public version before publishing
5. Unpublishing returns 404 for public URL
6. Private repository names never appear in public view
7. Public page loads in under 2 seconds (CDN cached)
8. Visitor can pan/zoom/click on public city

## Dependencies

- Feature 04 (City Renderer) — renders the city on public page
- Feature 05 (Repository Inspection) — read-only inspect on public page
- Feature 09 (City Persistence) — stores privacy-filtered snapshot

## Implementation Tasks

### PUBLIC-001: Create public city route
- **Outcome:** `/city/:slug` renders public city page
- **Files:** `apps/web/app/city/[slug]/page.tsx`
- **Dependencies:** Feature 04
- **Testing:** Navigate to public URL, verify city renders
- **Notes:** Read-only mode, no generation controls

### PUBLIC-002: Implement privacy snapshot filter
- **Outcome:** Function that strips private data from snapshot
- **Files:** `packages/city-domain/src/privacy.ts`
- **Dependencies:** None
- **Testing:** Unit test: private names removed, public names preserved
- **Notes:** Must cover all fields listed in data-model privacy rules

### PUBLIC-003: Add OG meta tags and dynamic OG image
- **Outcome:** Social previews show city name, user avatar, description
- **Files:** `apps/web/app/city/[slug]/opengraph-image.tsx`
- **Dependencies:** PUBLIC-001
- **Testing:** Verify OG tags in HTML head
- **Notes:** Use `satori` or edge-runtime for server-side image generation

### PUBLIC-004: Build public city settings UI
- **Outcome:** Toggle, slug editor, preview button in settings
- **Files:** `apps/web/features/settings/public-profile.tsx`
- **Dependencies:** PUBLIC-002
- **Testing:** Toggle on/off, change slug, verify public URL
- **Notes:** Slug validation (alphanumeric, hyphens, unique)

### PUBLIC-005: Set up CDN caching for public endpoints
- **Outcome:** Public API responses cached at CDN level
- **Files:** `apps/web/middleware.ts` or platform config
- **Dependencies:** PUBLIC-001
- **Testing:** Verify cache headers on public responses
- **Notes:** 1-hour cache with stale-while-revalidate

### PUBLIC-006: Build public city preview
- **Outcome:** User sees exactly what visitors will see before publishing
- **Files:** `apps/web/features/settings/public-preview.tsx`
- **Dependencies:** PUBLIC-002
- **Testing:** Toggle preview, verify content matches public version
- **Notes:** Rendered in modal or separate preview pane

## Testing Requirements

- Unit: privacy filter correctly strips private data
- Unit: snapshot validation rejects private fields
- E2E: publish city, open incognito, verify viewing without auth
- E2E: unpublish city, verify 404
- E2E: verify OG tags in HTML response
- Integration: cache headers present on public endpoint

## Open Questions

- Should the public page show a "Build your own city" CTA to visitors? (Blueprint recommends this for viral loop.)

## Source References

- Product blueprint sections used:
  - 19.1 Public City Profile
  - 20.4 Profile Page (public aspects)
  - 37.4 Private Repositories
  - 47.3 Viral Loop
  - 59. Story 9 — Publish a City
