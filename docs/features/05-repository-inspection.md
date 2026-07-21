# Feature: Repository Inspection

## Summary

When a user clicks a building, district, or landmark in the city, an inspect panel opens showing what the object represents, why it exists, and how it maps to GitHub activity.

## User Value

This is the feature that makes the city trustworthy and meaningful. Without it, the city looks like random decoration. With it, users understand their data.

## Goals

- Display a "Why this exists" explanation for every generated object
- Show district-level aggregate information
- Link to GitHub (when privacy allows)
- Provide an accessible text-based city explorer

## Non-Goals

- No inline code viewer
- No editing of repository data
- No real-time updates to the panel

## User Stories

- As a user, I want to click any building and see exactly which GitHub activity created it.
- As a user, I want to understand why a district is a certain size or level.
- As a user, I want to see the language breakdown of a district.

## User Flow

1. User hovers over object → tooltip with name/type
2. User clicks object → inspect panel opens (right side on desktop, bottom sheet on mobile)
3. Panel shows: object name, type, level, source explanation, date range, district
4. User clicks district name → panel switches to district view
5. District view shows: repo name, language, size, status, building count, milestone list
6. User can navigate to related objects from the panel

## Functional Requirements

1. Building inspect card with: archetype name, level, source activity type, date range, district name, "Why this exists" text
2. Landmark inspect card with: milestone details, release count, label
3. District overview panel: name, primary language, status, size, level, building count, milestone list, GitHub link (public only)
4. Object-to-district navigation within the panel
5. Accessible list view of all districts and buildings (keyboard navigable)
6. Search/filter by repository name or language
7. Language legend showing all languages in the city

## Business Rules

- Private repository details never appear in inspect panel for public snapshots
- Source URLs only linked for public repositories
- "Why this exists" must be generated during city generation and stored in the object's `source.explanation` field
- Each building belongs to exactly one district
- Every non-decorative object must have a source explanation

## Data Requirements

- `CityObject.source.explanation` field
- `CityDistrict` metadata (name, language, status, level, score)
- Repository metrics (from database)
- Privacy filter state

## API or External Dependencies

- API endpoint: `GET /api/city/districts/:districtId` (post-MVP)
- API endpoint: `GET /api/city/districts` (post-MVP)

## UI States

- **Closed:** No object selected
- **Loading:** Panel opening, fetching details
- **Building view:** Single building information
- **District view:** District overview with building list
- **Landmark view:** Milestone details
- **List view:** Text-based city explorer (accessibility mode)
- **Search:** Filtered list of districts/buildings

## Error States

- Object data missing: "This object's source data is no longer available"
- Network failure: cached district data shown
- Private object in public view: generic placeholder

## Edge Cases

- Object generated from multiple sources (show primary source)
- Object with no source (decorative only) — labeled as such
- District with no buildings (empty plot)
- User clicks empty terrain (deselect current selection)
- Very long explanation text (truncate with "show more")
- Repository that was deleted from GitHub (show "archived")

## Security and Privacy Considerations

- Never expose private repository names or URLs in public snapshots
- Privacy filter applied at generation time, not render time
- Clicking a private district shows generic name ("Private District A")
- No source links for private repositories

## Accessibility Considerations

- Panel content available as HTML (not just canvas overlay)
- Keyboard navigation within panel (Tab, arrow keys)
- Focus trap when panel is open
- Screen reader announces object selection
- List view alternative to visual city exploration

## Performance Considerations

- Panel data should be pre-loaded in snapshot for instant display
- Lazy-load detailed repository metrics only when district view is opened
- Search indexes district names and languages locally
- No API call needed for already-loaded snapshot data

## Acceptance Criteria

1. Clicking any building opens an inspect panel with "Why this exists"
2. Panel correctly identifies the source activity type and date range
3. District view shows language, status, size, and milestone list
4. Public snapshots never show private repository names
5. Accessible list view contains all districts with selectable buildings
6. Keyboard navigation works in both panel and list view
7. Search returns matching districts by name and language

## Dependencies

- Feature 03 (City Generation Engine) — provides `source.explanation` in objects
- Feature 04 (City Renderer) — provides click/hit testing

## Implementation Tasks

### INSPECT-001: Create building inspect card component
- **Outcome:** Panel showing object name, level, source, district, date range
- **Files:** `apps/web/features/city-explorer/inspect-panel.tsx`, `apps/web/components/city/building-card.tsx`
- **Dependencies:** Feature 04 (hit testing)
- **Testing:** Unit test rendering with mock object data
- **Notes:** Read data from snapshot, not from API

### INSPECT-002: Create district overview panel
- **Outcome:** District view with name, language, status, buildings, milestones
- **Files:** `apps/web/features/city-explorer/district-overview.tsx`
- **Dependencies:** INSPECT-001
- **Testing:** Unit test rendering with mock district data
- **Notes:** Include GitHub link for public repos

### INSPECT-003: Implement object-to-district navigation
- **Outcome:** Click district name in building card → switch to district view
- **Files:** `apps/web/features/city-explorer/inspect-navigation.ts`
- **Dependencies:** INSPECT-001, INSPECT-002
- **Testing:** Verify navigation between views
- **Notes:** Use Zustand store for selected view state

### INSPECT-004: Build accessible city list view
- **Outcome:** Sidebar or panel showing all districts as expandable list with buildings
- **Files:** `apps/web/features/city-explorer/accessible-list.tsx`
- **Dependencies:** None
- **Testing:** Keyboard navigation, screen reader tests
- **Notes:** This is the primary accessible alternative to the canvas

### INSPECT-005: Implement search and filter
- **Outcome:** Search input filtering districts by name or language
- **Files:** `apps/web/features/city-explorer/search.tsx`
- **Dependencies:** INSPECT-004
- **Testing:** Search returns expected results
- **Notes:** Client-side filter on snapshot data

### INSPECT-006: Create language legend
- **Outcome:** Legend showing all languages in city with color swatches
- **Files:** `apps/web/components/city/language-legend.tsx`
- **Dependencies:** None
- **Testing:** Verify all languages displayed
- **Notes:** Include language color and count

## Testing Requirements

- Unit: building card renders correct source explanation
- Unit: district overview shows correct aggregate data
- Unit: search filters correctly
- E2E: click building, see panel, navigate to district
- E2E: keyboard navigation through inspect panel
- E2E: accessible list view contains same data as visual city

## Open Questions

- Should the inspect panel be server-rendered or client-side from cached snapshot?

## Source References

- Product blueprint sections used:
  - 13.5 Building Inspect Card
  - 20.2 City Dashboard
  - 20.3 Explore Mode
  - 20.5 District Detail Page
