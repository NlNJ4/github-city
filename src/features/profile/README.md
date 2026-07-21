# Feature: Profile

Responsible for user profile management, city settings, and user preferences.

## Boundaries

- User profile display and editing
- City visibility and privacy settings
- Theme and customization preferences
- Repository exclusion management
- City generation controls (regenerate, reset)
- Account deletion and data export
- Achievement cabinet

## Dependencies

- `@/types` for `GitHubUser`, `CitySnapshot`
- `@/config` for routes
- TanStack Query for data fetching
