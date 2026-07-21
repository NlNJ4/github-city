# Tests

## Unit Tests

```bash
pnpm test          # watch mode
pnpm test:run      # single run
pnpm test:ui       # Vitest UI
```

Unit tests live next to source files (`*.test.ts` / `*.test.tsx`).

## E2E Tests

```bash
pnpm test:e2e       # headless
pnpm test:e2e:ui    # Playwright UI mode
```

E2E tests live in `tests/e2e/`. Requires the dev server to be running.
