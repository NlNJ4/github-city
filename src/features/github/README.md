# Feature: GitHub Integration

Responsible for fetching, authenticating, and normalizing data from the GitHub API.

## Boundaries

- GitHub OAuth authentication
- GraphQL and REST API clients
- Rate-limit management
- Raw data fetching (profile, repositories, contributions)
- Webhook signature verification (post-MVP)

## Dependencies

- `@/types` for domain models
- `@/config` for API routes and feature flags
- `@supabase/supabase-js` for auth integration
- Octokit for API client (add when implementing)

## Not Here

- Data normalization (belongs in city-engine)
- City generation (belongs in city-engine)
- Rendering (belongs in city-renderer)
