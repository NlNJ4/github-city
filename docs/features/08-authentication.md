# Feature: Authentication

## Summary

GitHub OAuth-based authentication that connects a user's GitHub identity to their city. This replaces fixture data with real user data.

## User Value

Users need to authenticate to generate cities from their own GitHub data. This feature provides secure, minimal-permission access.

## Goals

- Implement GitHub OAuth sign-in
- Request minimum required scopes
- Store encrypted access tokens server-side
- Provide session management

## Non-Goals

- No email/password login
- No multi-factor authentication requirements beyond GitHub's
- No organization/team authentication (post-MVP)
- No webhook installation (see Feature 10)

## User Stories

- As a developer, I want to sign in with GitHub so I don't need to create another account.
- As a user, I want to know what permissions I'm granting so I can trust the application.

## User Flow

1. User clicks "Build my city" (or "Sign in with GitHub")
2. User is redirected to GitHub OAuth authorization page
3. GitHub shows permission screen explaining what data is requested
4. User authorizes → redirected back to app
5. App exchanges code for access token
6. Token encrypted and stored server-side
7. User redirected to onboarding or city view

## Functional Requirements

1. GitHub OAuth flow with state parameter validation
2. Encrypted token storage (server-side only)
3. Session management (cookie or JWT-based)
4. Token refresh/re-authorization when expired
5. Disconnect GitHub and revoke tokens
6. Account deletion with data cleanup
7. Rate-limit status display in settings
8. Minimum scope request (read-only public data)

## Business Rules

- Request only `read:user` and `repo` scopes for initial MVP
- Never store tokens in browser storage or return them in API responses
- Encrypt tokens at rest using app encryption key
- Provide clear disconnect and delete controls at all times
- Session expires after 30 days of inactivity (configurable)

## Data Requirements

- GitHub user ID, login, avatar URL (from OAuth profile)
- Encrypted access token
- Token scopes, expiration, rate-limit state
- Connection type (OAuth vs GitHub App)

## API or External Dependencies

- GitHub OAuth API
- Auth.js (NextAuth) or Supabase Auth with GitHub provider
- Encryption library for token storage

## UI States

- **Signed out:** Landing page CTAs
- **Signing in:** Redirect to GitHub
- **Signed in:** Dashboard/city view
- **Token expired:** Re-authenticate prompt
- **Disconnected:** Frozen city with reconnect option

## Error States

- OAuth callback failure: "Authorization failed, please try again"
- Token exchange failure: log error, show generic error
- State mismatch: CSRF detected, reject
- Scope insufficient: request re-authorization with correct scopes
- GitHub account unverified: prompt user to verify email on GitHub

## Edge Cases

- User denies authorization (redirect back, show friendly message)
- User revokes token on GitHub side (detect on next API call, prompt re-auth)
- Multiple GitHub accounts (handle through GitHub session)
- OAuth state timeout (token expires after 10 minutes)
- Token expires during sync (pause, prompt re-auth, resume)

## Security and Privacy Considerations

- OAuth state parameter prevents CSRF
- Tokens encrypted at rest, never in logs
- Token refresh tokens stored securely
- Session invalidation on disconnect
- Rate-limit headers inspected before each API call
- No source code or private data read

## Accessibility Considerations

- Auth buttons clearly labeled
- Error messages during OAuth flow announced
- Loading state for redirect
- Keyboard accessible forms

## Performance Considerations

- OAuth redirect is external (no app performance impact)
- Token validation is a fast database lookup
- Session cookie lightweight (JWT or similar)

## Acceptance Criteria

1. User can sign in with GitHub OAuth
2. Permission screen explains requested data
3. Tokens are encrypted and stored server-side only
4. Disconnect removes tokens and freezes city
5. Account deletion removes all user data
6. Session persists across browser restarts
7. Rate-limit state visible in settings
8. Unauthenticated users see landing page CTAs

## Dependencies

- None (can be implemented alongside or after fixture prototype)

## Implementation Tasks

### AUTH-001: Set up Auth.js with GitHub provider
- **Outcome:** OAuth flow working, session management in place
- **Files:** `apps/web/app/api/auth/[...nextauth]/route.ts`, `apps/web/auth.ts`
- **Dependencies:** None
- **Testing:** Full OAuth flow in dev environment
- **Notes:** Follow NextAuth/Auth.js v5 App Router setup

### AUTH-002: Configure database-backed sessions
- **Outcome:** Sessions stored in Supabase PostgreSQL
- **Files:** `packages/database/src/schema/auth.ts`
- **Dependencies:** AUTH-001
- **Testing:** Session persists after server restart
- **Notes:** Use Drizzle or Supabase adapter

### AUTH-003: Implement token encryption
- **Outcome:** Access tokens encrypted at rest using APP_ENCRYPTION_KEY
- **Files:** `packages/database/src/encryption.ts`
- **Dependencies:** AUTH-001
- **Testing:** Encrypt/decrypt roundtrip, wrong key fails
- **Notes:** AES-256-GCM or similar

### AUTH-004: Build auth UI
- **Outcome:** Sign-in button, user menu, disconnect flow
- **Files:** `apps/web/components/auth/sign-in-button.tsx`, `apps/web/components/auth/user-menu.tsx`
- **Dependencies:** AUTH-001
- **Testing:** Sign-in, sign-out, disconnect flows
- **Notes:** Show user avatar and login when signed in

### AUTH-005: Implement token refresh and re-auth detection
- **Outcome:** Detect expired tokens, prompt re-auth, resume operation
- **Files:** `packages/github-client/src/token-manager.ts`
- **Dependencies:** AUTH-001
- **Testing:** Simulate token expiry, verify re-auth flow
- **Notes:** GitHub OAuth tokens don't auto-refresh without a refresh token

### AUTH-006: Build delete account flow
- **Outcome:** User can delete account with data cleanup confirmation
- **Files:** `apps/web/features/settings/delete-account.tsx`
- **Dependencies:** AUTH-001
- **Testing:** Delete account, verify data removed, public URL returns 404
- **Notes:** Queue deletion for async cleanup

## Testing Requirements

- Unit: encryption roundtrip
- Unit: token validation logic
- Integration: OAuth callback flow
- E2E: sign in, see city, sign out
- E2E: disconnect GitHub, city freezes
- E2E: delete account, data removed
- Security: verify tokens not in client responses

## Open Questions

- Use Auth.js (NextAuth) or Supabase Auth as the auth provider?
- Should the first fixture prototype have any auth at all, or can it work fully unauthenticated? (Blueprint recommends fixtures-first with no auth.)

## Source References

- Product blueprint sections used:
  - 21. Onboarding Flow (Step 2 — GitHub authorization)
  - 24.1 Recommended Authentication Approach
  - 37. Privacy and Security
  - 59. Story 1 — Connect GitHub
  - 59. Story 12 — Delete Data
