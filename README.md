# GitHub City

Turn your GitHub history into a living, explorable isometric city.

> **Status:** Foundation / Pre-MVP

---

## Setup

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command             | Purpose                        |
| ------------------- | ------------------------------ |
| `pnpm dev`          | Start development server       |
| `pnpm build`        | Production build               |
| `pnpm start`        | Start production server        |
| `pnpm lint`         | Run ESLint                     |
| `pnpm typecheck`    | Run TypeScript check           |
| `pnpm format`       | Format all files with Prettier |
| `pnpm format:check` | Check formatting               |
| `pnpm test`         | Run Vitest (watch mode)        |
| `pnpm test:run`     | Run Vitest (single run)        |
| `pnpm test:e2e`     | Run Playwright E2E tests       |

---

## Architecture

```
src/
├─ app/                    Next.js App Router pages
├─ features/
│  ├─ github/              GitHub API client, OAuth, fixtures
│  ├─ city-engine/         Normalization, scoring, generation (pure)
│  ├─ city-renderer/       PixiJS isometric rendering
│  ├─ sharing/             Share cards, public URLs, OG images
│  └─ profile/             User settings, preferences, achievements
├─ components/
│  ├─ ui/                  shadcn/ui primitives
│  ├─ common/              Shared app components
│  └─ layout/              Layout components (nav, shell)
├─ hooks/                  Shared React hooks
├─ lib/                    Utilities, env validation
├─ config/                 App config, routes, constants, flags
├─ types/                  Domain type definitions
└─ styles/                 Additional styles
```

### Key principles

- **City engine is independent from rendering.** The generator accepts normalized data and returns serializable JSON. No React, DOM, or PixiJS dependency.
- **GitHub data fetching is separate from normalization.** Raw API responses are transformed into domain metrics by a distinct layer.
- **Deterministic generation.** Same input + same version = identical output. No `Math.random()` in generation code.
- **Feature-first grouping.** Code is organized by domain responsibility, not by technical layer.

### Package boundaries

| Area                     | Responsibility                     | Dependencies          |
| ------------------------ | ---------------------------------- | --------------------- |
| `features/github`        | GitHub API, fixtures, auth         | Types, config         |
| `features/city-engine`   | Normalization, scoring, generation | Types, config         |
| `features/city-renderer` | PixiJS canvas, camera, interaction | Types, config, PixiJS |
| `features/sharing`       | Image export, public pages         | Types, config         |
| `features/profile`       | User settings, preferences         | Types, config         |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4, shadcn/ui
- **Rendering:** PixiJS (isometric WebGL)
- **State:** TanStack Query, Zustand
- **Database:** Supabase (PostgreSQL) + Drizzle ORM
- **Validation:** Zod
- **Animation:** Framer Motion, Lucide Icons
- **Testing:** Vitest, React Testing Library, Playwright
- **Tooling:** ESLint, Prettier, Husky, lint-staged

---

## Documentation

Full product documentation is in the [`docs/`](./docs) directory:

- [Product Blueprint](./docs/product-blueprint.md)
- [MVP Roadmap](./docs/roadmap/mvp.md)
- [Feature Specifications](./docs/features/)
- [Architecture Overview](./docs/architecture/)

---

## License

MIT — see [LICENSE](./LICENSE).
