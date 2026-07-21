# Feature: GitHub Data Fetching

## Summary

Fetches public GitHub profile data, repository list, and contribution history for a given user. In the prototype phase this reads from local fixture JSON files. Post-MVP, it uses the GitHub GraphQL + REST APIs.

## User Value

The city cannot exist without real activity data. This feature provides the raw material the generator needs.

## Goals

- Fetch public GitHub profile (repos, languages, stars, forks)
- Fetch contribution calendar data
- Handle API rate limits gracefully
- Support fixture data for prototype phase

## Non-Goals

- No OAuth token handling (see Feature 08)
- No private repository data
- No webhook processing (see Feature 10)
- No incremental sync (see Feature 10)

## User Stories

- As a user, I want my public repositories and contribution history to be fetched so my city reflects my actual work.
- As an early prototype user, I want fixture data to work instantly without API calls.

## User Flow

1. After username input, system initiates data fetch
2. Loading screen shows progress messages
3. Fixture mode: load local JSON, simulate delay
4. API mode (post-MVP): call GitHub GraphQL, paginate repos
5. Return normalized data structure to caller

## Functional Requirements

1. Fixture data loader that reads from local JSON files
2. GitHub GraphQL query for profile, repos, contribution calendar
3. GitHub REST API for releases and tags
4. Pagination for large repository lists
5. Rate-limit tracking and headers inspection
6. Progress reporting during multi-step fetch
7. Timeout and retry logic

## Business Rules

- Fetch only public data during MVP
- Cap repository fetch at 50 (MVP), paginate for more
- Contribution history: last year (MVP), expandable later
- Cache results to avoid repeated fetches

## Data Requirements

- GitHub user ID, login, avatar URL
- Repository list (name, visibility, language, stars, forks, created_at, pushed_at)
- Contribution calendar (daily counts for the last year)
- Release/tag count per repository (if available)
- All stored as raw records before normalization

## API or External Dependencies

- GitHub GraphQL API (authenticated, post-MVP)
- GitHub REST API for releases (post-MVP)
- Octokit library for API client
- Local fixture JSON files (prototype)

## UI States

- **Fetching:** Progress steps with descriptive messages
- **Rate limited:** "GitHub's API limit reached" with reset time
- **Error:** Fetch failure with retry option
- **Success:** Data ready for normalization

## Error States

- Rate limit exceeded: show reset time, preserve existing city
- Network failure: retry option, exponential backoff
- User not found: "No GitHub account found"
- Partial data (some repos failed): continue with what we have, note limitations

## Edge Cases

- User with 500+ repos (paginate, show top 50 in MVP)
- User with no public repos (show empty state city)
- User with only private repos (different city mode)
- Account deleted between input and fetch
- GitHub API schema changes (version-checking)

## Security and Privacy Considerations

- Only public data fetched in MVP
- No tokens stored or exposed in prototype phase
- Fixture data contains no real user information

## Accessibility Considerations

- Progress indicators announced to screen readers
- Non-visual progress feedback
- Error messages clear and actionable

## Performance Considerations

- Fixture data loads in < 100ms
- API calls should have timeout (10s)
- Large response pagination done server-side (post-MVP)
- Response caching to avoid repeat work

## Acceptance Criteria

1. Fixture loader returns correct data for all 3 demo profiles
2. Progress messages display sequentially during fetch
3. Error states display appropriate recovery options
4. Data structure matches the expected input for normalization

## Dependencies

- Feature 01 (GitHub Profile Input) — provides the username or fixture selection

## Implementation Tasks

### GITHUB-DATA-001: Create fixture data files
- **Outcome:** 3 JSON fixture files in `packages/test-fixtures/src/`
- **Files:** `packages/test-fixtures/src/fixture-1.json`, `fixture-2.json`, `fixture-3.json`
- **Dependencies:** None
- **Testing:** Load and validate each fixture, verify schema
- **Notes:** Each fixture represents a different developer archetype

### GITHUB-DATA-002: Build fixture loader module
- **Outcome:** Function to load fixture by ID, return typed data
- **Files:** `packages/test-fixtures/src/index.ts`
- **Dependencies:** GITHUB-DATA-001
- **Testing:** Unit test loading all fixtures, error on missing ID

### GITHUB-DATA-003: Implement simulated fetch delay
- **Outcome:** Loader that simulates async behavior for realistic UX testing
- **Files:** `packages/test-fixtures/src/loader.ts`
- **Dependencies:** GITHUB-DATA-002
- **Testing:** Verify async behavior, progress callbacks
- **Notes:** Configurable delay duration

### GITHUB-DATA-004: Define fetch result types and validation schemas
- **Outcome:** Zod schemas for raw GitHub data and fixture data
- **Files:** `packages/city-domain/src/schemas.ts`
- **Dependencies:** None
- **Testing:** Schema validation tests with valid/invalid data
- **Notes:** Shared between fixture and real API paths

## Testing Requirements

- Unit: fixture files match expected JSON schema
- Unit: loader returns typed data correctly
- Unit: simulated delay respects configuration
- Integration: data flows from loader to normalization

## Open Questions

- Should the prototype support both fixtures and a live GitHub public API (unauthenticated) side by side?

## Source References

- Product blueprint sections used:
  - 24. GitHub Data Integration
  - 32. GitHub GraphQL Query Example
  - 57. Recommended First Build Order (Step 1, 7)
