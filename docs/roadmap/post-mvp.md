# Post-MVP Roadmap

The following features are present in the product blueprint but deferred beyond the initial MVP. They are grouped into phased releases.

## Phase 3 — Retention

Build after MVP is stable and shared publicly.

### Features
- **GitHub OAuth** — Full authentication replacing fixture data with real user accounts
- **City Persistence** — Database storage of city snapshots and user profiles
- **Initial Sync** — Import real GitHub data after OAuth
- **Incremental Sync** — Keep city updated with new activity
- **Weekly City Bulletin** — Summary of changes sent to user
- **Achievements (subset)** — First Foundation, Growing Block, City Planner, New Materials
- **City Themes** — Visual themes unlocked by XP
- **Day/Night Mode** — Time-of-day toggle in city view
- **Weather States** — Weather based on activity patterns
- **City XP and Leveling** — Cosmetic progression system
- **Featured Districts** — User can mark favorite districts
- **City Revision History** — Full version history with reasons

### Exit Criteria
- Users can sign in with GitHub and see their real city
- City updates when user returns with new activity
- Users earn achievements and unlock themes
- Users return to see what changed

### Major Task Groups
- AUTH-001 through AUTH-006
- PERSIST-001 through PERSIST-006
- SYNC-001 through SYNC-006
- ACHIEVE-001 through ACHIEVE-006

## Phase 4 — Real-Time Growth

Build after retention features are solid.

### Features
- **GitHub App** — Register as GitHub App for webhook support
- **Webhook Pipeline** — Receive and process push, PR, issue, release events
- **City Patches** — Near-real-time incremental city updates
- **Construction Animation** — Visual building process for new changes
- **New City Notification** — Alert when city has changed

### Exit Criteria
- City updates within minutes of GitHub activity
- Webhook events are validated, deduplicated, and processed
- City patches are stable (not full regeneration)

### Major Task Groups
- Extend SYNC-001 through SYNC-006 for webhook processing

## Phase 5 — Expansion

Build after real-time features work reliably.

### Features
- **Organization Cities** — City generated from organization repositories
- **Animated Exports** — MP4 skyline pan and growth timelapse
- **City Visits** — Browse and explore other users' public cities
- **Reactions** — Non-spam reactions on visited cities
- **Embeddable Widget** — `<iframe>` for README and portfolio pages
- **Annual Recap** — Year-in-code city animation
- **Advanced Achievements** — Reviewer, Shipping, Polyglot, Preservationist
- **Weekly Quests** — Optional reflection quests (e.g., "close an old issue")
- **Share Studio** — Full studio with multiple templates and aspect ratios
- **City Postcards** — Generate postcard from a specific district

### Exit Criteria
- Users can explore and react to other cities
- Users can embed city in portfolio
- Annual recap generates and shares automatically

## Source References

- Product blueprint sections used:
  - 44. Development Roadmap (Phase 3-5)
  - 45. Prioritized Product Backlog (P1-P5)
  - 17. Achievements and Quests
  - 19. Social and Sharing Features
  - 24.1 GitHub App migration
  - 24.3 Webhooks
  - 28.4 City Patches
