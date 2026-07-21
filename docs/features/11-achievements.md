# Feature: Achievements and Progression

## Summary

A lightweight cosmetic progression system that rewards meaningful development patterns with achievements, city XP, and unlockable visual themes.

## User Value

Achievements add emotional engagement and a sense of progression. They encourage users to revisit the app and recognize their own development patterns.

## Goals

- Define achievement catalog based on meaningful activity
- Track and unlock achievements based on GitHub data
- Provide city XP that unlocks visual themes
- Avoid gamification that encourages commit spam

## Non-Goals

- No competitive leaderboards
- No resource economy or currency system
- No paid progression advantages
- No prestige system (post-MVP)
- No weekly quests in first version (post-MVP)

## User Stories

- As a user, I want to earn achievements for meaningful development activities.
- As a user, I want to unlock visual themes for my city as I progress.

## User Flow

1. User's city is generated or synced
2. System evaluates achievement criteria against normalized data
3. Newly unlocked achievements trigger a notification/badge
4. User views achievements in their profile/achievement cabinet
5. City XP accumulates, unlocks new themes at XP thresholds
6. User selects unlocked theme in settings

## Functional Requirements

1. Achievement definition schema (id, title, description, category, rarity, criteria)
2. Achievement evaluation engine (run after sync/generation)
3. User achievement progress tracking
4. Achievement notification on unlock
5. Achievement cabinet in user profile
6. City XP accumulation from diversified contribution points
7. Theme unlock at XP thresholds
8. Theme selection in settings

## Business Rules

- Achievements based on normalized, capped metrics (not raw volume)
- XP has daily cap to prevent grinding
- Achievements never require consecutive-day streaks
- All achievements purely cosmetic (no functional advantage)
- Retroactive: achievements evaluated against full history
- Theme unlocks permanent once earned

## Achievement Categories (MVP subset)

- **Builder:** First Foundation, Growing Block, City Planner
- **Collaboration:** Code Neighbor, Reviewer (post-MVP)
- **Shipping:** First Departure (post-MVP)
- **Learning:** New Materials, Polyglot Quarter (post-MVP)

## XP Formula

```typescript
requiredXP(level) = 100 * level^1.45
dailyXPCap = 100
```

XP sources: diversified contribution points with diminishing returns per type.

## Data Requirements

- `achievements` table (definition catalog)
- `user_achievements` table (unlock state per user)
- `cities.city_xp` and `cities.city_level` columns

## API or External Dependencies

- No external dependencies (all in-app logic)

## UI States

- **Locked:** Achievement shown as silhouette/grayed out with criteria
- **In progress:** Progress bar toward unlock
- **Unlocked:** Full badge with unlock date
- **Just unlocked:** Notification/celebration animation

## Error States

- Achievement evaluation failure: logged, retry on next sync
- XP calculation mismatch: recalculate from normalized data

## Edge Cases

- User with all achievements already earned on first sync (show notifications for all)
- Achievement criteria change between versions (grandfather existing)
- User with no eligible activity (show progress toward first achievement)
- XP overflow (cap at maximum level)

## Security and Privacy Considerations

- Achievements based on public data only (for public profile)
- No achievements that require exposing private data
- Unlock conditions never require sharing private info

## Accessibility Considerations

- Achievement cards have accessible descriptions
- Unlock notifications announced to screen readers
- Progress expressed as text and visual indicator
- Color not only indicator of rarity (include label)

## Performance Considerations

- Achievement evaluation runs in background after sync
- Criteria evaluated on normalized data (fast computation)
- No real-time achievement tracking

## Acceptance Criteria

1. Achievement catalog loads with definitions
2. Achievement evaluation correctly detects unlock conditions
3. Unlocked achievements show in user profile
4. XP accumulates and city level increases
5. Unlocking XP threshold makes new theme available
6. Theme selection changes city appearance
7. No achievement requires commit-spam behavior
8. XP capped daily

## Dependencies

- Feature 08 (Authentication) — provides user identity
- Feature 10 (City Sync) — provides data for evaluation

## Implementation Tasks

### ACHIEVE-001: Define achievement catalog
- **Outcome:** Achievement definitions in data/schemas
- **Files:** `packages/city-domain/src/achievements.ts`
- **Dependencies:** None
- **Testing:** Verify all achievements have valid criteria
- **Notes:** Start with 5-6 core achievements, expand later

### ACHIEVE-002: Build achievement evaluation engine
- **Outcome:** Evaluate normalized data against achievement criteria
- **Files:** `packages/city-domain/src/achievement-evaluator.ts`
- **Dependencies:** ACHIEVE-001
- **Testing:** Mock user data, verify achievement unlock
- **Notes:** Run after sync/generation

### ACHIEVE-003: Implement user achievement persistence
- **Outcome:** Save/load unlocked achievements per user
- **Files:** `packages/database/src/queries/achievements.ts`
- **Dependencies:** ACHIEVE-002
- **Testing:** Save unlock, verify persistence on reload
- **Notes:** Unique constraint on (user_id, achievement_id)

### ACHIEVE-004: Build achievement cabinet UI
- **Outcome:** Grid of achievement cards with lock/unlock state
- **Files:** `apps/web/features/profile/achievement-cabinet.tsx`
- **Dependencies:** ACHIEVE-003
- **Testing:** View achievements, see locked/unlocked states
- **Notes:** Filterable by category

### ACHIEVE-005: Implement XP system
- **Outcome:** XP accumulation, level calculation, daily cap
- **Files:** `packages/city-normalization/src/xp.ts`
- **Dependencies:** None
- **Testing:** Verify XP daily cap, level formula
- **Notes:** Use normalized points as XP source

### ACHIEVE-006: Build theme unlock and selection
- **Outcome:** Themes unlock at XP thresholds, selectable in settings
- **Files:** `apps/web/features/settings/themes.tsx`, `packages/city-domain/src/themes.ts`
- **Dependencies:** ACHIEVE-005
- **Testing:** Earn enough XP, verify theme unlocks, apply theme
- **Notes:** Theme changes city visual style (color palette, terrain)

## Testing Requirements

- Unit: achievement evaluation produces correct results for known data
- Unit: XP cap prevents exceeding daily limit
- Unit: daily XP cap resets correctly
- Integration: unlock achievement, verify persisted
- E2E: sync, see achievement notification, view in cabinet

## Open Questions

- Should the MVP include any achievements at all, or only XP/levels? (Blueprint lists basic achievements as "should have" for MVP.)

## Source References

- Product blueprint sections used:
  - 16. Progression and Economy
  - 17. Achievements and Quests
  - 59. Story 4 — Recognize Repositories (achievement aspects)
