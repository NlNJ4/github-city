# Feature: GitHub Profile Input

## Summary

The entry point where a user provides their GitHub identity. In the MVP prototype phase, this is a simple text input for a GitHub username. Post-MVP, this becomes part of the OAuth flow.

## User Value

Users should be able to start generating their city in seconds with minimal friction.

## Goals

- Accept a GitHub username and validate it exists
- Support fixture-based demo profiles for the prototype phase
- Transition to OAuth-authenticated user lookup post-MVP

## Non-Goals

- No OAuth or authentication in the first prototype
- No organization profile support
- No email/password login

## User Stories

- As a visitor, I want to enter my GitHub username and see a city generated from my public activity.
- As a curious developer, I want to try demo fixtures before connecting my own account.

## User Flow

1. User lands on `/`
2. User sees hero with animated example city and CTAs: "Build my city" or "Explore a demo"
3. User enters GitHub username in text field (or selects a fixture)
4. System validates the username format
5. System navigates to loading/generation screen

## Functional Requirements

1. Text input for GitHub username with basic validation (alphanumeric, hyphens, 1-39 chars)
2. Fixture selector showing 3 pre-built demo profiles (large repo, student, OSS contributor)
3. "Build my city" primary CTA, "Explore a demo" secondary CTA
4. Loading state with generation progress messages
5. Error state for invalid or empty input

## Business Rules

- Username validation matches GitHub's allowed character set: alphanumeric + hyphens, no consecutive hyphens, no leading/trailing hyphens
- Fixtures are always available even when offline

## Data Requirements

- GitHub username string
- Fixture selection ID (for prototype phase)
- No PII stored at this stage (fixture phase)

## API or External Dependencies

- None in fixture prototype phase
- Future: GitHub API user lookup endpoint

## UI States

- **Default:** Hero with animated city, username input, and fixture cards
- **Empty:** Initial page load (no user input yet)
- **Typing:** Input shows real-time validation feedback
- **Loading:** Progress messages ("Surveying repositories...", "Mapping contribution history...")
- **Error:** Invalid username feedback
- **Success:** Navigate to city generation/render

## Error States

- Empty submission: "Enter a GitHub username"
- Invalid characters: "Usernames can only contain letters, numbers, and hyphens"
- Username not found (post-MVP): "No GitHub account found with that username"

## Edge Cases

- Username with leading/trailing spaces (trim before validation)
- Very long valid username (39 chars is max, still valid)
- User pastes full URL instead of username (strip to username)
- Network failure during fixture loading (fixtures are local)

## Security and Privacy Considerations

- No PII collected in the fixture prototype phase
- Username is publicly available information on GitHub
- Clear messaging that this is public data only

## Accessibility Considerations

- Form label associated with input
- Error messages linked via `aria-describedby`
- Keyboard operable (Enter to submit)
- Fixture selection operable via keyboard
- Focus management on navigation

## Performance Considerations

- Page loads instantly (no API call in fixture phase)
- Fixture data loaded lazily only when selected
- Hero animation should not block input

## Acceptance Criteria

1. User can type a GitHub username and press Enter to proceed
2. User can select from 3 fixture demos
3. Invalid input shows inline validation
4. Empty input shows appropriate message on submit
5. Page loads with no API dependency in fixture mode
6. Mobile viewport is usable

## Dependencies

- None (this is the entry point)

## Implementation Tasks

### PROFILE-001: Create landing page with hero section
- **Outcome:** `/` route renders with hero, CTA, animated background
- **Files:** `apps/web/app/page.tsx`, `apps/web/components/landing/hero.tsx`
- **Dependencies:** None
- **Testing:** Visual check, responsive layout test
- **Notes:** Use mock data for hero animation

### PROFILE-002: Implement username input with validation
- **Outcome:** Form with text input, validation, submit handling
- **Files:** `apps/web/components/landing/username-form.tsx`
- **Dependencies:** PROFILE-001
- **Testing:** Unit tests for validation logic, form submission
- **Notes:** Use react-hook-form or plain form state

### PROFILE-003: Create fixture selector component
- **Outcome:** 3 fixture cards with repo descriptions, click-to-select behavior
- **Files:** `apps/web/components/landing/fixture-selector.tsx`, `packages/test-fixtures/`
- **Dependencies:** PROFILE-001
- **Testing:** Visual, keyboard navigation
- **Notes:** Fixture JSON files created in `packages/test-fixtures/src/`

### PROFILE-004: Wire navigation to city generation
- **Outcome:** Username/fixture selection transitions to generation screen
- **Files:** `apps/web/app/page.tsx`, `apps/web/app/city/[fixture]/page.tsx`
- **Dependencies:** PROFILE-002, PROFILE-003
- **Testing:** Navigation behavior, URL routing

## Testing Requirements

- Unit: validation logic handles edge cases
- Unit: fixture data loads correctly
- E2E: type username, see validation, submit
- E2E: click fixture, navigate to city page
- Visual: responsive on mobile and desktop

## Open Questions

- Should the MVP include a "try it without GitHub" flow using fixtures, or go straight to a public API username lookup? (Blueprint recommends fixtures first.)

## Source References

- Product blueprint sections used:
  - 20.1 Landing Page
  - 21. Onboarding Flow (Step 1)
  - 50. Landing Page Copy
  - 57. Recommended First Build Order (Step 1, 7)
