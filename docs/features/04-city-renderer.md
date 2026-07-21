# Feature: City Renderer

## Summary

A WebGL-accelerated isometric renderer that takes a `CitySnapshot` and renders it as an interactive 2.5D city canvas. Uses PixiJS for the MVP.

## User Value

The renderer brings the generated city data to life as a visually engaging, interactive experience that users can explore, pan, zoom, and click on.

## Goals

- Render isometric city from `CitySnapshot` JSON
- Support pan, zoom, and district-focus camera controls
- Enable hover and click selection with hit testing
- Maintain 45-60 FPS on modern laptops, 30 FPS on mobile

## Non-Goals

- No 3D rendering (future feature)
- No game engine physics
- No multiplayer or real-time sync
- No video export (post-MVP)

## User Stories

- As a user, I want to see my city rendered beautifully so I feel proud of my work.
- As a user, I want to pan and zoom so I can explore every district.
- As a user, I want to click buildings and districts so I can learn what they represent.

## User Flow

1. `CitySnapshot` is loaded (from generation or cache)
2. Renderer initializes PixiJS canvas
3. Renderer loads asset manifest (textures/sprites)
4. Renderer draws layers bottom-to-top: terrain, water, roads, districts, buildings, landmarks, labels
5. Camera starts at default position framing the full city
6. User can pan (click-drag), zoom (scroll/pinch), double-click to focus district
7. Hover shows building summary, click opens inspect drawer

## Functional Requirements

1. Isometric coordinate conversion (`gridToScreen`)
2. Depth sorting for correct z-ordering
3. Texture atlas management for building sprites
4. Camera system (pan, zoom, focus, animate)
5. Hit testing for object selection
6. Hover tooltip/popup for quick summary
7. Selection highlight overlay
8. Off-screen object culling
9. Mipmap or LOD for distant objects
10. Reduced-motion mode support
11. Debug overlay (grid, bounds, object keys)

## Business Rules

- Sort order: `sortKey = gridX + gridY + gridZOffset`
- Base tile: 64x32 pixels (isometric projection)
- Internal grid: 100x100 or dynamically sized
- Building assets: 6 archetypes, 3 levels each (MVP)
- Road tiles: 4 variants
- Landmark types: 3 (MVP)

## Data Requirements

- `CitySnapshot` JSON (districts, objects, environment)
- Asset manifest JSON (texture paths, footprints, anchors)
- Camera state (zoom, position, target)

## API or External Dependencies

- PixiJS v8+ for WebGL rendering
- Zustand for camera and selection state
- Asset texture files (PNG/WebP)

## UI States

- **Loading:** Canvas initializing, assets loading
- **Empty:** No city data (show placeholder)
- **Interactive:** Full city rendered, controls active
- **Focus:** Camera zoomed to selected district
- **Error:** Render failure, show fallback static image

## Error States

- WebGL not supported: fallback to static city poster image
- Asset loading failure: use colored placeholder blocks
- City snapshot missing: show "Generate your city" prompt
- GPU memory limit: reduce texture resolution

## Edge Cases

- Very large city (Metropolis tier): implement LOD, culling
- Very small city (Camp tier): zoom out gracefully
- Window resize: responsive canvas
- High DPI displays: cap pixel ratio for performance
- Touch devices: gestures for pan/zoom/select
- Reduced motion: no camera animations, instant transitions

## Security and Privacy Considerations

- Renderer operates on public snapshot only
- No network requests from renderer (static assets)
- Asset files are pre-bundled

## Accessibility Considerations

- Canvas has `role="application"` and `aria-label`
- All information available via inspect panel (outside canvas)
- Keyboard navigation for selection (arrow keys, Enter, Escape)
- Reduced-motion media query respected
- Color not used as sole differentiator

## Performance Considerations

- Batch sprites by texture atlas
- Object pooling for dynamic elements
- Off-screen culling
- Reduce animation frequency for distant objects
- Cap pixel ratio on mobile (max 2x)
- Keep simulation logic outside React render cycles
- LOD: replace distant buildings with district silhouettes

## Acceptance Criteria

1. City renders correctly from snapshot JSON
2. Pan and zoom work on desktop (mouse) and mobile (touch)
3. Clicking a building returns the correct object ID
4. Hover shows object name/type tooltip
5. Depth sorting is visually correct
6. Off-screen objects are culled
7. 45+ FPS on a modern laptop for a "City" tier settlement
8. Reduced-motion disables all animations
9. Debug overlay shows grid coordinates and bounds

## Dependencies

- Feature 03 (City Generation Engine) — provides `CitySnapshot`

## Implementation Tasks

### CITY-RENDER-001: Set up PixiJS canvas in Next.js
- **Outcome:** PixiJS application renders inside a React component
- **Files:** `packages/city-renderer/src/renderer.ts`, `apps/web/components/city/city-canvas.tsx`
- **Dependencies:** None
- **Testing:** Verify canvas mounts and initializes
- **Notes:** Use `useEffect` + ref, not JSX

### CITY-RENDER-002: Implement isometric coordinate conversion
- **Outcome:** `gridToScreen` and `screenToGrid` functions
- **Files:** `packages/city-renderer/src/camera/projection.ts`
- **Dependencies:** None
- **Testing:** Unit test coordinate roundtrips
- **Notes:** Formula: screenX = (x - y) * tileW/2, screenY = (x + y) * tileH/2

### CITY-RENDER-003: Build camera system
- **Outcome:** Pan, zoom, focus, reset, with boundary clamping
- **Files:** `packages/city-renderer/src/camera/camera.ts`, `packages/city-renderer/src/camera/controls.ts`
- **Dependencies:** CITY-RENDER-002
- **Testing:** Verify zoom limits, pan bounds, focus targets
- **Notes:** State managed in Zustand store

### CITY-RENDER-004: Create asset manifest and loading
- **Outcome:** Load building sprites, road tiles, terrain textures from manifest
- **Files:** `packages/city-renderer/src/assets/manifest.ts`, `packages/city-renderer/src/assets/loader.ts`
- **Dependencies:** None
- **Testing:** Verify all assets load, missing assets fallback
- **Notes:** Start with colored blocks, add art later

### CITY-RENDER-005: Implement layer rendering system
- **Outcome:** Render terrain, water, roads, buildings, landmarks, labels in order
- **Files:** `packages/city-renderer/src/layers/`
- **Dependencies:** CITY-RENDER-002, CITY-RENDER-004
- **Testing:** Visual comparison with expected layout
- **Notes:** Each layer is a render pass

### CITY-RENDER-006: Implement depth sorting
- **Outcome:** Objects rendered in correct isometric order
- **Files:** `packages/city-renderer/src/layers/sorting.ts`
- **Dependencies:** CITY-RENDER-005
- **Testing:** Verify visual overlap is correct
- **Notes:** sortKey = gridX + gridY + gridZOffset

### CITY-RENDER-007: Build hit testing system
- **Outcome:** Click/hover on city objects returns object ID
- **Files:** `packages/city-renderer/src/input/hit-test.ts`
- **Dependencies:** CITY-RENDER-005
- **Testing:** Click known coordinates, verify returned object
- **Notes:** Use PixiJS event system

### CITY-RENDER-008: Implement hover tooltip
- **Outcome:** Shows object name/type on hover
- **Files:** `packages/city-renderer/src/input/hover.ts`, `apps/web/components/city/object-tooltip.tsx`
- **Dependencies:** CITY-RENDER-007
- **Testing:** Verify tooltip content and positioning
- **Notes:** React portal over canvas

### CITY-RENDER-009: Implement camera toggles and debug overlay
- **Outcome:** Home button, focus district, debug grid toggle
- **Files:** `apps/web/components/city/city-controls.tsx`
- **Dependencies:** CITY-RENDER-003
- **Testing:** Click home, verify camera resets
- **Notes:** Debug overlay toggled with key press (e.g., `D`)

### CITY-RENDER-010: Add off-screen culling
- **Outcome:** Objects outside viewport not rendered
- **Files:** `packages/city-renderer/src/performance/culling.ts`
- **Dependencies:** CITY-RENDER-005
- **Testing:** Verify culled objects list with camera position
- **Notes:** Re-check on each camera move

### CITY-RENDER-011: Implement responsive canvas
- **Outcome:** Canvas resizes with window, maintains aspect ratio
- **Files:** `packages/city-renderer/src/renderer.ts`
- **Dependencies:** CITY-RENDER-001
- **Testing:** Resize window, verify canvas fills container
- **Notes:** Debounce resize handler

### CITY-RENDER-012: Add reduced-motion support
- **Outcome:** Camera jumps instead of animating, no particle effects
- **Files:** `packages/city-renderer/src/camera/camera.ts`
- **Dependencies:** CITY-RENDER-003
- **Testing:** Toggle reduced motion, verify no animations
- **Notes:** Check `prefers-reduced-motion` media query

## Testing Requirements

- Unit: coordinate conversion is correct
- Unit: depth sorting produces expected order
- Unit: hit testing returns correct object
- Visual: fixture city renders as expected
- Performance: FPS measurement on target hardware
- E2E: navigate to city, pan, zoom, click object

## Open Questions

- Should the MVP use placeholder colored blocks or a small set of polished sprites? (Blueprint suggests colored blocks first, add art after generator is stable.)

## Source References

- Product blueprint sections used:
  - 23. Recommended MVP Visual Direction
  - 35. Rendering Architecture
  - 36. Performance Strategy
