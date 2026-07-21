# Feature: Share Image

## Summary

Generate a polished, shareable static image of a user's city in multiple aspect ratios for social media, portfolio use, and README badges.

## User Value

A beautiful city card is the primary sharing mechanism. It drives the viral loop and gives users a tangible output to show off.

## Goals

- Generate a static image of the city in social-card aspect ratios
- Support square (1:1), landscape (OG 1.91:1), and vertical story (9:16)
- Include user avatar, city name, top districts, and language colors
- Allow camera position and time-of-day selection in the share studio

## Non-Goals

- No animated GIF/MP4 export (post-MVP)
- No video rendering
- No real-time city capture (use rendered state)

## User Stories

- As a user, I want to generate a beautiful city image I can share on Twitter, LinkedIn, and my portfolio.
- As a user, I want to control the composition and aspect ratio.

## User Flow

1. User clicks "Share" button in city view
2. Share studio opens with composition controls
3. User selects aspect ratio, camera angle, time of day, labels on/off
4. User clicks "Generate" → server-side or client-side rendering
5. Image downloads or copyable link is provided
6. User posts image on social media

## Functional Requirements

1. Aspect ratio selector (1:1, 1.91:1, 9:16)
2. Camera position preset selector (city center, skyline, district focus)
3. Time-of-day toggle (day, sunset, night)
4. Labels on/off toggle
5. Privacy mode toggle (auto-enabled for public cards)
6. Image generation (server-side, using same renderer or headless capture)
7. Download button and shareable link
8. Include city name, user avatar, GitHub login, city tier
9. Include small product attribution (free tier)

## Business Rules

- Free tier generates up to 5 images per day (post-MVP)
- No private info in shared images
- Product attribution always included on free tier
- Generated images cached and reusable

## Data Requirements

- `CitySnapshot` (for rendering)
- User profile (avatar, login, city name)
- Selected composition parameters
- OG image spec (1200x630 for landscape, 1080x1080 for square)

## API or External Dependencies

- `POST /api/share/image` — generates and stores image
- `GET /api/og/:slug` — cached OG image for public URL
- Headless browser, Canvas API, or renderer snapshot for image generation

## UI States

- **Studio:** Controls panel showing options and preview
- **Generating:** Progress indicator
- **Complete:** Download link and copyable URL
- **Error:** Generation failed with retry option

## Error States

- Generation failure: fallback to simpler card template
- Rate limited: "You can generate another image in X hours"
- Canvas not supported: skip to server-side generation
- Image too large: reduce quality

## Edge Cases

- Very wide city with many districts (crop to focus on center)
- Very small city (zoom in to avoid too much empty space)
- Night mode with dark sky (ensure avatar and text contrast)
- Long city name (truncate or resize text)
- No districts yet (show "Camp" tier with single structure)

## Security and Privacy Considerations

- Share images generated from public snapshot only
- Private repository names never appear in images
- User avatar is public GitHub data
- Generated images stored with access control

## Accessibility Considerations

- Generated images have descriptive alt text
- Aspect ratio selector labeled clearly
- Color contrast maintained in all time-of-day modes

## Performance Considerations

- Server-side generation preferred for consistency
- Image generation < 3 seconds
- Cached images served from CDN
- Client side: use canvas snapshot for instant preview

## Acceptance Criteria

1. User can select aspect ratio and generate a share image
2. Image includes city, user avatar, GitHub login, city name
3. No private data appears in the image
4. Image downloads as PNG
5. Shareable URL is provided
6. OG image for public URL is automatically generated
7. Free tier attribution is visible

## Dependencies

- Feature 06 (Public City Page) — provides privacy-filtered snapshot

## Implementation Tasks

### SHARE-001: Build share studio UI
- **Outcome:** Studio panel with aspect ratio, camera, time-of-day controls
- **Files:** `apps/web/features/share-studio/studio.tsx`
- **Dependencies:** None
- **Testing:** UI rendering, control interactions
- **Notes:** Reuse camera Zustand store from renderer

### SHARE-002: Implement server-side image generation
- **Outcome:** API endpoint that generates city card image server-side
- **Files:** `apps/web/app/api/share/image/route.ts`
- **Dependencies:** Feature 04
- **Testing:** Verify generated image dimensions and content
- **Notes:** Use `@vercel/og` or headless canvas

### SHARE-003: Build client-side image capture
- **Outcome:** Direct canvas snapshot for instant preview
- **Files:** `packages/city-renderer/src/export/screenshot.ts`
- **Dependencies:** Feature 04
- **Testing:** Compare client and server images
- **Notes:** Use `canvas.toBlob()` or `toDataURL()`

### SHARE-004: Create image download and share link
- **Outcome:** Download button, copyable URL, clipboard integration
- **Files:** `apps/web/features/share-studio/export-actions.tsx`
- **Dependencies:** SHARE-002
- **Testing:** Verify download, verify share URL
- **Notes:** Mobile-friendly share API

### SHARE-005: Generate OG image for public URL
- **Outcome:** Auto-generated OG image at `/api/og/:slug`
- **Files:** `apps/web/app/api/og/[slug]/route.tsx`
- **Dependencies:** SHARE-002
- **Testing:** Verify OG image renders in social preview
- **Notes:** Cached forever, invalidated on city change

## Testing Requirements

- Unit: image generation produces correct dimensions
- Unit: privacy filter applied to image content
- E2E: open share studio, select aspect ratio, generate image
- E2E: download image, verify file type
- Visual: generated images look correct across aspect ratios

## Open Questions

- Client-side vs server-side image generation for MVP? (Client-side is simpler but less consistent. Blueprint mentions both approaches.)

## Source References

- Product blueprint sections used:
  - 19.2 Share Card Formats
  - 20.6 Share Studio
  - 59. Story 10 — Generate a Share Card
