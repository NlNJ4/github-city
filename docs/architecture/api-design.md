# API Design

## Authentication & User

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/me` | Current user profile |
| POST | `/api/auth/github` | Initiate GitHub OAuth |
| POST | `/api/auth/disconnect` | Disconnect GitHub |
| DELETE | `/api/account` | Delete account and data |

## Synchronization

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/sync` | Trigger sync for current user |
| GET | `/api/sync/:jobId` | Poll sync job status |
| GET | `/api/sync/status` | Last sync time and rate-limit state |
| POST | `/api/webhooks/github` | Receive GitHub webhooks (post-MVP) |

## City

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/city` | Get current user's city snapshot |
| GET | `/api/city/snapshot` | Full snapshot JSON |
| GET | `/api/city/revisions` | List revision history |
| GET | `/api/city/revisions/:revision` | Specific revision |
| POST | `/api/city/regenerate` | Force regeneration |
| PATCH | `/api/city/settings` | Update city settings |

## Districts

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/city/districts` | List all districts |
| GET | `/api/city/districts/:districtId` | District detail |
| PATCH | `/api/city/districts/:districtId` | Update district (e.g., rename) |

## Public Profile

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/public/:slug` | Public profile metadata |
| GET | `/api/public/:slug/city` | Public city snapshot (filtered) |
| GET | `/api/public/:slug/timeline` | Public timeline events (filtered) |

## Sharing

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/share/image` | Generate share card image |
| POST | `/api/share/video` | Generate animation (post-MVP) |
| GET | `/api/og/:slug` | Open Graph image for public URL |

## Frontend Routes

| Route | Purpose |
|---|---|
| `/` | Landing page with demo/animated city |
| `/city/[fixture]` | Fixture-based city demo (pre-auth) |
| `/city` | Authenticated user's city dashboard |
| `/city/:slug` | Public city profile |
| `/settings` | User settings |
| `/share/:slug` | Share studio |

## Design Principles

- Use idempotency keys for sync and generation requests
- Include generator version in city responses
- Return rate-limit state where useful
- Cache public endpoints aggressively (CDN edge)
- Never return GitHub access tokens to clients
- Validate all customization payloads with Zod schemas

## Source References

- Product blueprint sections used:
  - 31. API Design
  - 20. Main Screens and UX
