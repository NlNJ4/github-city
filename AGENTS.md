# AGENTS.md

## Purpose

This repository is maintained with the help of AI coding agents and human contributors.
All changes must be implemented safely, incrementally, and transparently.

The primary goals are:

- protect `main` from unreviewed or untested work
- keep every change traceable through small commits
- use existing repository conventions before inventing new ones
- require agents to inspect, plan, implement, test, document, and review their own work
- keep feature work isolated by branch
- prevent unrelated refactors and accidental scope expansion
- preserve a clean, reversible Git history

These rules apply to all agents, scripts, automation tools, and contributors working in this repository.

---

## 1. Non-Negotiable Rules

1. Never make implementation changes directly on `main`.
2. Create a new branch before changing source code, configuration, schemas, tests, or documentation related to a task.
3. Inspect the repository before making assumptions.
4. Search for relevant local skills, instructions, conventions, utilities, and existing implementations before writing new code.
5. Make the smallest reasonable change that fully satisfies the task.
6. Do not mix unrelated changes in the same branch or pull request.
7. Test all affected behavior before requesting merge.
8. Never merge into `main` when required checks are failing.
9. Never silently skip tests, linting, type checking, migrations, or security checks.
10. Commit work incrementally after each meaningful and verified action.
11. Do not commit secrets, tokens, credentials, `.env` files, generated caches, build output, or local machine configuration.
12. Do not rewrite shared Git history unless explicitly authorized.
13. Do not delete or overwrite user work without clear authorization.
14. Do not use destructive Git commands to hide problems.
15. Document incomplete work, assumptions, risks, and follow-up items honestly.

---

## 2. Required Workflow

Every task must follow this sequence:

1. Understand the request.
2. Inspect repository instructions and current state.
3. Find and read relevant skills or project documentation.
4. Confirm the working tree is safe.
5. Create a dedicated branch.
6. Write a short implementation plan.
7. Implement the smallest coherent slice.
8. Add or update tests.
9. Run focused checks during development.
10. Commit each meaningful verified step.
11. Run the full required validation suite.
12. Review the complete diff.
13. Update documentation when behavior or architecture changed.
14. Push the branch and create a pull request when remote access is available.
15. Merge only after all required checks and reviews pass.
16. Verify `main` after merge.
17. Delete the merged branch when appropriate.

Skipping a step requires a written explanation in the final task summary or pull request.

---

## 3. Repository Inspection

Before modifying files, inspect at minimum:

```bash
git status --short --branch
git log --oneline -n 10
find .. -name AGENTS.md -o -name .AGENTS
find . -maxdepth 3 -type f | sort | sed -n '1,250p'
```

Also inspect, when present:

- `README.md`
- `CONTRIBUTING.md`
- `docs/`
- `package.json`
- lockfiles
- framework configuration
- test configuration
- CI workflows
- database schema and migrations
- code-generation configuration
- formatter and linter configuration
- `.env.example`
- architecture decision records
- feature specifications

Do not assume commands such as `npm test` or `pnpm lint` exist. Read the repository scripts first.

---

## 4. Skill and Tool Discovery

Before implementing a task, search for reusable capabilities.

Agents must look for:

- installed agent skills
- repository-local scripts
- code generators
- framework-specific utilities
- existing components and hooks
- shared services
- test helpers and fixtures
- design system primitives
- API clients
- schemas and validators
- database helpers
- CI workflows
- documentation templates

Use existing skills and utilities when they fit the task.
Do not recreate functionality merely because writing a new version seems faster.

When using a skill:

1. Read its instruction file completely enough to follow it correctly.
2. Follow required commands and validation steps.
3. Do not partially apply a skill while ignoring its safety constraints.
4. Mention the skill used in the task summary when relevant.

If no suitable skill exists, proceed using repository conventions and note that no relevant reusable skill was found.

---

## 5. Branching Policy

### 5.1 Branch Before Changes

Create a branch before any task-specific modification.

Allowed branch prefixes:

```text
feature/
fix/
refactor/
docs/
test/
chore/
perf/
security/
spike/
```

Recommended branch format:

```text
<prefix>/<ticket-or-short-description>
```

Examples:

```text
feature/github-city-renderer
fix/repository-sync-duplicates
refactor/city-generation-boundaries
docs/feature-spec-structure
test/github-client-rate-limit
security/oauth-state-validation
```

Use lowercase kebab-case.
Keep names concise and descriptive.

### 5.2 Starting a Branch

Unless the task explicitly targets another base branch:

```bash
git switch main
git pull --ff-only
git switch -c feature/example-name
```

If the working tree contains uncommitted changes that are not yours:

- do not discard them
- do not stash them without permission
- do not include them in your task
- report the conflict and isolate your work safely

### 5.3 One Branch, One Purpose

A branch must represent one coherent task.

Do not combine:

- feature development and broad refactoring
- bug fixes and unrelated formatting
- dependency upgrades and product changes
- schema changes and unrelated UI redesign
- generated file churn and handwritten changes without need

Create another branch for unrelated work.

### 5.4 Direct Changes to Main

Direct changes to `main` are prohibited except for an explicitly authorized emergency hotfix.

An emergency hotfix must still:

- be implemented on a `fix/` or `security/` branch
- receive tests when technically possible
- receive a post-merge review
- include a follow-up issue for any shortcuts taken

---

## 6. Planning Before Coding

For non-trivial work, create a concise written plan before editing.

The plan should include:

- requested outcome
- relevant files or modules
- dependencies
- implementation steps
- testing strategy
- migration or compatibility concerns
- risks and assumptions
- explicit out-of-scope items

Do not begin with a repository-wide rewrite when a local change is sufficient.

For large features, split work into independently testable vertical slices.

Preferred example:

```text
1. Add normalized domain type.
2. Add deterministic transformation logic.
3. Add unit tests.
4. Connect the feature to one UI path.
5. Add integration coverage.
6. Update documentation.
```

Avoid plans such as "build the whole system".

---

## 7. Feature Development Rules

When creating a feature:

1. Read the relevant product and feature specifications.
2. Confirm acceptance criteria.
3. Identify dependencies and affected domains.
4. Prefer a vertical slice that produces user-visible value.
5. Keep domain logic separate from rendering and framework glue.
6. Use typed boundaries between external data, normalized data, and UI models.
7. Avoid premature infrastructure that the feature does not yet need.
8. Add loading, empty, success, and error states where applicable.
9. Include accessibility and responsive behavior.
10. Add observability for important failures when the project has logging or telemetry.
11. Add tests at the lowest effective level.
12. Update documentation and examples.

A feature is not complete merely because the happy path renders.

---

## 8. Bug-Fix Rules

Before fixing a bug:

1. Reproduce it.
2. Record the observed behavior.
3. Identify the expected behavior.
4. Find the smallest credible root cause.
5. Add a failing regression test when feasible.
6. Apply the fix.
7. Confirm the new test passes.
8. Check adjacent behavior for regressions.

Do not suppress an error without understanding its cause.
Do not weaken tests to make a bug appear fixed.

---

## 9. Commit Policy

### 9.1 Commit Every Meaningful Verified Action

Create a commit after each meaningful, coherent, and verified step.

Good commit boundaries include:

- adding a domain model and its tests
- adding a migration and schema validation
- implementing one API operation with tests
- creating one UI state and its component tests
- fixing one bug with a regression test
- updating documentation after behavior changes

Do not commit every keystroke or save operation.
Do not wait until the entire feature is complete to create one massive commit.

Before each commit:

```bash
git diff --check
git status --short
```

Run the most relevant focused tests before committing.

### 9.2 Commit Message Format

Use Conventional Commits:

```text
<type>(optional-scope): <imperative summary>
```

Allowed types:

```text
feat
fix
refactor
docs
test
chore
perf
build
ci
revert
security
```

Examples:

```text
feat(city): add deterministic building placement
fix(github): prevent duplicate repository imports
test(renderer): cover empty city state
docs(workflow): document branch and merge policy
refactor(domain): isolate repository normalization
security(auth): validate oauth state parameter
```

Rules:

- use imperative mood
- keep the subject concise
- do not end the subject with a period
- explain why in the body when the reason is not obvious
- reference an issue or task ID when available
- disclose breaking changes explicitly

### 9.3 Commit Quality

Each commit should:

- build or pass the relevant checks when practical
- represent one logical change
- be understandable without later commits
- avoid unrelated formatting churn
- avoid temporary debug code
- avoid secrets and local files

Fixup commits are acceptable during active work but should be squashed before merge when repository policy prefers a clean history.

### 9.4 Forbidden Commit Behavior

Do not:

- use `git add .` without reviewing the staged files
- commit `.env` or secret files
- commit large generated artifacts unless required
- use `--no-verify` to bypass hooks without explicit authorization
- amend or force-push commits authored by someone else without permission
- create misleading commit messages
- hide failing checks in a later unrelated commit

Prefer:

```bash
git add path/to/file path/to/test
git diff --cached
```

---

## 10. Testing Requirements

All changed behavior must be validated.

The agent must determine and run the commands supported by the repository.
Typical validation may include:

- unit tests
- integration tests
- end-to-end tests
- component tests
- type checking
- linting
- formatting checks
- build verification
- database migration validation
- generated code checks
- accessibility checks
- security scans
- dependency audits

### 10.1 Testing Pyramid

Prefer the lowest-cost test that proves the behavior:

1. pure unit tests for domain rules
2. integration tests for module boundaries
3. component tests for UI behavior
4. end-to-end tests for critical user journeys

Do not rely entirely on end-to-end tests for logic that can be tested deterministically.

### 10.2 Required Checks Before Merge

Before merge, run all repository-required checks.

Typical JavaScript or TypeScript example:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

Use the actual package manager and scripts declared by the repository.

### 10.3 Test Failures

When a check fails:

1. stop and inspect the failure
2. determine whether the failure is caused by the change
3. fix the underlying problem
4. rerun the failed check
5. rerun related checks

Do not merge with failing tests.
Do not delete or skip tests merely to obtain a green result.

If an unrelated pre-existing failure blocks validation:

- verify that it existed before the change when possible
- document the exact command and failure
- avoid claiming the branch is fully validated
- create or reference a follow-up issue

### 10.4 Manual Verification

For user-facing changes, perform a manual verification pass when possible.

Check:

- expected user flow
- loading state
- empty state
- error state
- keyboard navigation
- responsive behavior
- browser console errors
- network request failures
- refresh and deep-link behavior

Record the manual test steps in the pull request.

---

## 11. Test-First Expectations

Test-first development is strongly preferred for:

- bug fixes
- domain logic
- parsers and validators
- data normalization
- city-generation rules
- authorization logic
- migrations
- complex state transitions

Recommended loop:

1. add a failing test
2. verify it fails for the expected reason
3. implement the smallest passing change
4. refactor while keeping tests green
5. commit the verified result

For exploratory UI work, tests may follow the first working slice, but must be added before merge.

---

## 12. Code Quality Rules

### 12.1 General

- follow existing naming and formatting conventions
- prefer clear code over clever code
- keep functions focused
- avoid hidden side effects
- use explicit types at important boundaries
- validate external input
- handle errors intentionally
- preserve backward compatibility unless a breaking change is approved
- remove dead code introduced by the task
- do not refactor unrelated code for aesthetic reasons

### 12.2 Architecture

- keep domain logic independent from UI frameworks
- keep data fetching separate from normalization
- keep normalization separate from business rules
- keep business rules separate from rendering
- inject external dependencies where practical
- avoid circular dependencies
- preserve stable public interfaces
- centralize configuration only when it is genuinely shared

### 12.3 Comments

Comments should explain why, not restate what the code does.

Use comments for:

- non-obvious tradeoffs
- external constraints
- compatibility workarounds
- security-sensitive logic
- deterministic algorithms
- temporary limitations with follow-up references

Do not leave vague TODOs.
Use:

```text
TODO(PROJ-123): Explain the required follow-up and why it is deferred.
```

### 12.4 Dependencies

Before adding a dependency:

1. confirm the repository does not already provide the capability
2. evaluate maintenance and security posture
3. check bundle or runtime cost
4. prefer a small maintained package
5. pin or lock the version through the existing package manager
6. update documentation when operational behavior changes
7. run dependency and build checks

Do not add a dependency for trivial functionality.

---

## 13. Documentation Rules

Update documentation when a change affects:

- setup
- environment variables
- scripts
- architecture
- APIs
- database schemas
- feature behavior
- deployment
- testing
- user-visible workflows
- security or privacy expectations

Documentation must describe the implemented behavior, not an aspirational future state.

When a feature specification exists:

- keep acceptance criteria aligned
- mark completed tasks
- record intentional deviations
- add open questions rather than silently choosing uncertain behavior

---

## 14. Database and Migration Rules

For schema changes:

1. create a new migration; do not edit an already-applied shared migration
2. make migrations deterministic and reviewable
3. consider rollback or recovery strategy
4. preserve existing data
5. add indexes intentionally
6. validate constraints
7. test migrations on representative data when possible
8. update generated types when the project uses them
9. document manual deployment steps

Do not combine destructive migration operations with unrelated feature work.

For destructive changes:

- require explicit approval
- provide a data backup or migration plan
- prefer expand-and-contract deployment patterns

---

## 15. API and External Service Rules

When modifying external integrations:

- read official documentation
- verify current API behavior and rate limits
- validate all external data
- handle timeouts and retries intentionally
- avoid unbounded retries
- handle partial failure
- avoid logging credentials or private payloads
- use idempotency where duplicate execution is possible
- provide useful error messages without leaking secrets
- mock external services in tests

For GitHub integrations specifically:

- request the minimum permissions necessary
- respect rate limits
- cache carefully
- avoid fetching the same data repeatedly
- handle missing, deleted, private, archived, and renamed repositories
- distinguish user errors from provider errors

---

## 16. Security and Privacy

Security-sensitive changes require extra scrutiny.

Always:

- validate and sanitize external input
- enforce authorization server-side
- use least-privilege permissions
- protect secrets
- avoid exposing internal error details
- protect against injection and request forgery
- verify redirect and callback URLs
- use secure cookie settings
- consider replay and duplicate request behavior
- review logs for sensitive information

Never:

- hardcode tokens
- commit production credentials
- log access tokens
- trust client-provided authorization state
- expose private repository data publicly
- weaken security controls to simplify development

Immediately report suspected secret exposure.
Rotate affected credentials rather than merely deleting them from the latest commit.

---

## 17. Accessibility and UX

User-facing changes must consider:

- semantic HTML
- keyboard access
- visible focus states
- descriptive labels
- screen-reader announcements for dynamic states
- sufficient contrast
- reduced-motion preferences
- responsive layouts
- touch target size
- useful loading and error feedback

Interactive visualizations must provide a non-visual way to access important information.
Do not make color the only way to communicate state.

---

## 18. Performance

For performance-sensitive changes:

- measure before optimizing when possible
- avoid unnecessary client-side JavaScript
- prevent repeated network requests
- use pagination or virtualization for large datasets
- avoid expensive work during render
- memoize only when it provides measurable value
- avoid blocking the main thread
- optimize images and assets
- protect against unbounded data processing

Document meaningful performance tradeoffs.

---

## 19. Generated Files

Do not manually edit generated files unless the repository explicitly requires it.

When generated output changes:

1. modify the source definition
2. run the documented generator
3. review the generated diff
4. commit the source and generated output together when required
5. record the generator command

Avoid committing nondeterministic generated output.

---

## 20. Pull Request Requirements

A pull request must include:

### Summary

- what changed
- why it changed
- user or system impact

### Scope

- included work
- explicitly excluded work

### Validation

List exact commands run and results.

Example:

```text
- pnpm lint: passed
- pnpm typecheck: passed
- pnpm test: passed, 128 tests
- pnpm build: passed
- manual: verified public city generation for valid, empty, and missing users
```

### Risk

- affected areas
- migration concerns
- compatibility concerns
- security or privacy implications

### Evidence

For visual work, include screenshots or recordings when possible.
For API changes, include representative requests and responses without secrets.

### Follow-Up

List known limitations or future work.

A pull request should be reviewable without requiring the reviewer to reconstruct the task from commit history.

---

## 21. Self-Review Before Requesting Merge

Before requesting review, inspect:

```bash
git status --short
git diff main...HEAD --stat
git diff main...HEAD
git log --oneline main..HEAD
```

Review the diff as if reviewing another contributor.

Check for:

- accidental file changes
- unrelated formatting
- debug output
- commented-out code
- stale TODOs
- missing tests
- missing error handling
- security issues
- accessibility regressions
- unhandled edge cases
- duplicated logic
- undocumented environment variables
- oversized commits
- misleading names

Do not request merge until the branch is clean and understandable.

---

## 22. Merge Policy

Merge into `main` only when:

- the branch is up to date with the intended base
- required CI checks pass
- required reviews are approved
- requested changes are resolved
- no unresolved conflicts remain
- documentation is complete
- migrations and deployment steps are understood
- the final diff matches the task scope

Preferred merge strategy:

- squash merge for small feature branches when individual commits are noisy
- rebase merge when commits are clean and independently meaningful
- merge commit only when preserving branch history is useful

Follow repository-specific policy when it exists.

Do not use administrator overrides to bypass required checks except for an authorized emergency.

---

## 23. Post-Merge Verification

After merge:

1. update local `main`
2. verify the merge commit or squashed commit is present
3. run critical smoke checks when appropriate
4. confirm deployment or CI status
5. confirm migrations completed successfully
6. verify user-facing behavior in the target environment when access exists
7. delete the merged branch when safe
8. create follow-up issues for deferred work

Example:

```bash
git switch main
git pull --ff-only
git branch -d feature/example-name
```

Do not declare completion solely because Git reported a successful merge.

---

## 24. Handling Conflicts and Ambiguity

When requirements conflict:

1. identify the conflict explicitly
2. preserve existing working behavior by default
3. consult product or architecture documentation
4. choose the least destructive reversible option
5. record assumptions
6. add an open question or follow-up issue

Do not silently invent major product decisions.

When implementation details are ambiguous but low-risk:

- follow existing repository patterns
- make the smallest reversible choice
- document the assumption

---

## 25. Scope Control

Agents must not expand scope without a clear reason.

Before making an extra change, ask:

- is this necessary to satisfy acceptance criteria?
- is this necessary to keep the code correct or secure?
- does it belong in this branch?
- can it be deferred safely?

Create a follow-up issue instead of expanding the current branch when possible.

Common scope traps:

- redesigning unrelated pages
- renaming large parts of the codebase
- replacing working libraries
- upgrading all dependencies
- changing formatting repository-wide
- adding speculative abstractions
- building post-MVP functionality during MVP work

---

## 26. Safe Git Practices

Allowed normal operations:

```bash
git status
git diff
git add <specific-paths>
git commit
git switch
git switch -c
git fetch
git pull --ff-only
git rebase
git push -u origin <branch>
```

Use caution with:

```bash
git reset
git clean
git checkout -- <file>
git restore
git rebase --onto
git push --force-with-lease
```

Never use destructive operations merely to simplify an agent workflow.

Prohibited without explicit authorization:

```bash
git reset --hard
git clean -fd
git push --force
git branch -D <shared-branch>
```

If history repair is required, explain the impact before proceeding.

---

## 27. Agent Communication

During a task, provide concise progress updates for long-running work.

Report:

- what has been inspected
- major findings
- decisions made
- tests currently passing or failing
- blockers and risks

Do not claim a test passed unless it was actually run.
Do not claim a file was changed unless it was actually changed.
Do not hide partial completion.

The final task summary must include:

- branch name
- files changed
- commits created
- behavior implemented
- tests and checks run
- known limitations
- merge or pull request status

---

## 28. Suggested Task Execution Template

Use this template for non-trivial tasks:

```text
1. Read AGENTS.md and relevant documentation.
2. Inspect repository status and recent history.
3. Search for relevant skills and existing implementations.
4. Create a task branch from updated main.
5. Write a short plan and define out-of-scope work.
6. Implement one coherent slice.
7. Add or update tests.
8. Run focused validation.
9. Review and commit the slice.
10. Repeat until acceptance criteria are met.
11. Run full validation.
12. Review the complete diff and commit history.
13. Update documentation.
14. Push and create a pull request.
15. Merge only after green checks and approval.
16. Verify main and deployment after merge.
```

---

## 29. Definition of Done

A task is done only when:

- requested behavior is implemented
- acceptance criteria are met
- affected tests exist and pass
- type checking passes
- linting and formatting checks pass
- the project builds when applicable
- error and edge states are handled
- security and privacy were considered
- accessibility was considered for user-facing work
- documentation is updated
- the diff contains no unrelated work
- commits are clear and traceable
- the branch is ready for review or has been merged through the required process

"The code works on my machine" is not sufficient.

---

## 30. Repository-Specific Commands

Agents must replace this section with verified commands after inspecting the repository.
Do not guess.

```bash
# Install dependencies
<verified-command>

# Development server
<verified-command>

# Formatting check
<verified-command>

# Lint
<verified-command>

# Type check
<verified-command>

# Unit tests
<verified-command>

# Integration tests
<verified-command>

# End-to-end tests
<verified-command>

# Build
<verified-command>

# Database validation
<verified-command>
```

Until these commands are verified, agents must inspect project scripts before execution.

---

## 31. Recommended Repository Protections

Repository administrators should enable:

- protection for `main`
- pull requests required before merge
- at least one approving review
- dismissal of stale approvals after new commits
- required status checks
- branch must be up to date before merge
- conversation resolution required
- force pushes disabled
- branch deletion after merge
- secret scanning
- dependency update alerts
- code owner review for sensitive paths

Suggested sensitive paths:

```text
.github/workflows/
infra/
migrations/
supabase/
api/auth/
security/
package.json
lockfiles
```

---

## 32. Final Principle

Optimize for correctness, clarity, reversibility, and trust.

A small, well-tested, well-documented branch is better than a large impressive change that cannot be reviewed safely.