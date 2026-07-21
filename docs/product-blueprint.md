# GitHub City

> A living, explorable city generated from a developer's real GitHub activity.

**Document type:** Product concept, game-design specification, UX blueprint, and technical implementation plan  
**Recommended MVP stack:** Next.js, TypeScript, Tailwind CSS, Supabase, GitHub OAuth/GitHub App, GraphQL, and PixiJS or React Three Fiber  
**Recommended first visual style:** Isometric 2.5D pixel art  
**Working title:** GitHub City

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [The Product in One Sentence](#2-the-product-in-one-sentence)
3. [Why This Project Is Interesting](#3-why-this-project-is-interesting)
4. [Product Vision](#4-product-vision)
5. [Target Users](#5-target-users)
6. [Jobs to Be Done](#6-jobs-to-be-done)
7. [Product Principles](#7-product-principles)
8. [Core Experience](#8-core-experience)
9. [Core Gameplay Loop](#9-core-gameplay-loop)
10. [GitHub-to-City Metaphor](#10-github-to-city-metaphor)
11. [City Generation System](#11-city-generation-system)
12. [District System](#12-district-system)
13. [Building System](#13-building-system)
14. [Roads, Parks, Water, and Infrastructure](#14-roads-parks-water-and-infrastructure)
15. [Weather, Time, and Atmosphere](#15-weather-time-and-atmosphere)
16. [Progression and Economy](#16-progression-and-economy)
17. [Achievements and Quests](#17-achievements-and-quests)
18. [Timeline and Time Travel](#18-timeline-and-time-travel)
19. [Social and Sharing Features](#19-social-and-sharing-features)
20. [Main Screens and UX](#20-main-screens-and-ux)
21. [Onboarding Flow](#21-onboarding-flow)
22. [Visual Design Directions](#22-visual-design-directions)
23. [Recommended MVP Visual Direction](#23-recommended-mvp-visual-direction)
24. [GitHub Data Integration](#24-github-data-integration)
25. [Data Normalization](#25-data-normalization)
26. [Contribution Scoring](#26-contribution-scoring)
27. [Deterministic Procedural Generation](#27-deterministic-procedural-generation)
28. [System Architecture](#28-system-architecture)
29. [Recommended Technology Stack](#29-recommended-technology-stack)
30. [Database Design](#30-database-design)
31. [API Design](#31-api-design)
32. [GitHub GraphQL Query Example](#32-github-graphql-query-example)
33. [TypeScript Domain Models](#33-typescript-domain-models)
34. [City Generation Pseudocode](#34-city-generation-pseudocode)
35. [Rendering Architecture](#35-rendering-architecture)
36. [Performance Strategy](#36-performance-strategy)
37. [Privacy and Security](#37-privacy-and-security)
38. [Accessibility](#38-accessibility)
39. [Mobile Experience](#39-mobile-experience)
40. [Error and Empty States](#40-error-and-empty-states)
41. [Testing Strategy](#41-testing-strategy)
42. [Analytics and Success Metrics](#42-analytics-and-success-metrics)
43. [MVP Scope](#43-mvp-scope)
44. [Development Roadmap](#44-development-roadmap)
45. [Prioritized Product Backlog](#45-prioritized-product-backlog)
46. [Possible Monetization](#46-possible-monetization)
47. [Launch and Growth Strategy](#47-launch-and-growth-strategy)
48. [Risks and Mitigations](#48-risks-and-mitigations)
49. [Naming and Branding Ideas](#49-naming-and-branding-ideas)
50. [Landing Page Copy](#50-landing-page-copy)
51. [Demo Script](#51-demo-script)
52. [Portfolio and Interview Value](#52-portfolio-and-interview-value)
53. [Future Expansion Ideas](#53-future-expansion-ideas)
54. [Suggested Repository Structure](#54-suggested-repository-structure)
55. [Environment Variables](#55-environment-variables)
56. [Definition of Done](#56-definition-of-done)
57. [Recommended First Build Order](#57-recommended-first-build-order)
58. [Sources and Official Documentation](#58-sources-and-official-documentation)
59. [MVP User Stories and Acceptance Criteria](#59-mvp-user-stories-and-acceptance-criteria)
60. [Master Vibe-Coding Implementation Prompt](#60-master-vibe-coding-implementation-prompt)

---

## 1. Executive Summary

GitHub City turns a developer's coding history into a living digital city. Instead of showing contributions as charts, tables, or green squares, the product maps repositories, commits, pull requests, issues, releases, languages, collaboration, and streaks into districts, buildings, roads, public spaces, traffic, weather, and city growth.

A user signs in with GitHub and receives a city generated from their real account. Each repository becomes a district. Continued development expands or upgrades that district. Pull requests can create factories or construction cranes. Releases can produce landmarks. Collaboration can populate streets. A long coding streak can bring bright skies, festivals, and active transit. Periods of inactivity do not destroy the city; they change its atmosphere and create a visual history.

The strongest version of this idea is not simply a decorative GitHub dashboard. It should combine four things:

1. **Personal data visualization** — the city should reveal meaningful patterns in the user's development history.
2. **Procedural art** — every city should look distinct while remaining deterministic and explainable.
3. **Light game mechanics** — progression, achievements, quests, and unlockable cosmetic themes create motivation without encouraging meaningless commits.
4. **Shareability** — users should be able to publish a beautiful city card, animated flyover, or public city URL.

The recommended MVP is an isometric 2.5D city rather than a fully navigable 3D world. Isometric rendering offers a strong visual identity, works well on the web, is easier to optimize, and lets a small team create a polished experience quickly. A later 3D mode can be added once the underlying data and procedural-generation systems are stable.

---

## 2. The Product in One Sentence

**GitHub City transforms your real development activity into a city that grows with every meaningful contribution.**

Alternative pitches:

- Your GitHub history, rebuilt as a living city.
- Every repository becomes a neighborhood.
- Watch your code become a world.
- A city generated by the software you create.
- Your developer journey, visualized as a place.

---

## 3. Why This Project Is Interesting

### 3.1 It turns familiar data into something emotionally engaging

Most GitHub analytics tools use contribution grids, line charts, rankings, and repository lists. These are useful but emotionally flat. A city creates identity, memory, curiosity, and a sense of ownership.

### 3.2 It is naturally personalized

The result cannot be completely generic because it is generated from each user's repositories, languages, activity patterns, and collaboration history.

### 3.3 It is technically impressive

The project can demonstrate:

- OAuth and third-party API integration
- GraphQL queries
- background synchronization
- procedural generation
- deterministic randomness
- spatial layout algorithms
- canvas or WebGL rendering
- data visualization
- caching and rate-limit management
- responsive UI
- social sharing and image generation
- security and privacy design

### 3.4 It can be useful, not only beautiful

A well-designed city can answer questions such as:

- Which repositories have received the most sustained effort?
- Which projects were intense but short-lived?
- Which programming languages dominate the user's work?
- When did the user collaborate most?
- Which periods contained major releases?
- How has the user's focus changed over time?

### 3.5 It has strong viral potential

People enjoy comparing personalized visual outputs. A public city page, annual recap, city passport, skyline card, or animated growth video can be shared without exposing source code.

---

## 4. Product Vision

### 4.1 Long-term vision

Create a digital world where software activity becomes geography. Every developer owns a city, every repository leaves a visible structure, and years of work become an explorable history rather than a disposable activity feed.

### 4.2 Product promise

The city should feel:

- personal
- visually rewarding
- understandable
- truthful to the underlying data
- safe to share
- alive even when the user is not actively interacting with it

### 4.3 What the product is not

GitHub City should not become:

- a productivity surveillance tool
- a leaderboard that rewards commit spam
- a replacement for GitHub
- a serious code-quality auditor
- a city builder requiring hours of manual management
- a generic dashboard with a city illustration in the background

### 4.4 North-star experience

A user signs in, watches an empty landscape transform into a city based on several years of development history, recognizes familiar projects as districts, clicks a landmark to revisit a major release, and shares an animated skyline with friends.

---

## 5. Target Users

### 5.1 Students and junior developers

Motivations:

- make a portfolio more memorable
- visualize learning progress
- stay motivated to build consistently
- share coding activity without presenting raw charts

### 5.2 Open-source contributors

Motivations:

- showcase collaboration and project impact
- highlight long-running repositories
- celebrate releases and contribution milestones

### 5.3 Professional developers

Motivations:

- create a personal annual recap
- visualize public work
- maintain a developer identity outside a résumé

### 5.4 Developer-content creators

Motivations:

- generate visually interesting content
- compare cities with other developers
- publish yearly city-growth videos

### 5.5 Teams and organizations

Later-stage use cases:

- organization city generated from repositories
- districts owned by teams
- releases represented as major civic events
- engineering history visualization

---

## 6. Jobs to Be Done

### Functional jobs

- Help me understand my coding history at a glance.
- Help me identify the projects that shaped my development journey.
- Help me create an interesting public developer profile.
- Help me turn GitHub data into a visual story.
- Help me see progress without manually maintaining another tracker.

### Emotional jobs

- Make my development effort feel tangible.
- Make me proud of the things I have built.
- Help me feel that unfinished projects still contributed to my journey.
- Give me a reason to revisit older work.

### Social jobs

- Give me something distinctive to share.
- Let me compare development styles without reducing everything to a score.
- Make my portfolio memorable to recruiters and interviewers.

---

## 7. Product Principles

### 7.1 Meaningful activity over raw volume

One hundred tiny commits should not automatically create a better city than ten substantial, collaborative contributions. Use capped, normalized, and diversified signals.

### 7.2 Explain every visual mapping

When a user clicks a building, the interface should explain why it exists and which GitHub activity generated it.

### 7.3 Deterministic by default

The same data and city-generation version should generate the same city. Users should not see their roads and buildings move randomly after each refresh.

### 7.4 Celebrate consistency without punishing rest

Inactivity may change weather or lighting, but should never make the user feel guilty. Avoid language such as “your city is dying.”

### 7.5 Privacy first

Private repository details must never appear publicly unless the user explicitly enables them. Even then, safe abstraction is preferable to exposing names or metadata.

### 7.6 Beauty before complexity

A polished small city is better than a large but confusing simulation.

### 7.7 Data visualization before gamification

Game mechanics should enhance the meaning of the data, not obscure or manipulate it.

---

## 8. Core Experience

The experience can be divided into five layers:

1. **The City View** — the main visual world.
2. **The Explorer** — click buildings, districts, and events to inspect their meaning.
3. **The Timeline** — scrub through time and watch the city grow.
4. **The Profile** — summary statistics, city identity, achievements, and themes.
5. **The Share Studio** — create a public link, image, video, or embeddable card.

The city should be understandable at three zoom levels:

### Macro view

Shows the entire city and the user's overall development shape.

- number and size of districts
- skyline density
- active versus archived neighborhoods
- dominant language colors
- major landmarks

### District view

Shows one repository or project family.

- growth over time
- collaboration level
- releases
- issues and pull requests
- language composition

### Building view

Shows a specific generated object and its source.

- activity type
- date range
- repository
- contribution count or milestone
- related GitHub link when safe

---

## 9. Core Gameplay Loop

### Passive loop

1. The user develops software normally on GitHub.
2. GitHub City synchronizes new activity.
3. The city generates upgrades, construction, events, and visual changes.
4. The user returns to see what changed.
5. The user explores or shares the result.

### Active loop

1. Open the city.
2. Review the latest city changes.
3. Inspect a district or milestone.
4. Complete optional reflection quests or customize the city.
5. Share a snapshot or return to building software.

### Weekly loop

- weekly construction report
- most active district
- new buildings
- collaboration highlights
- city mood and weather recap
- one optional challenge such as “revive an old project”

### Annual loop

- year-in-code city transformation
- before-and-after skyline
- top districts
- language migration
- busiest month
- largest collaboration event
- annual city poster or animation

---

## 10. GitHub-to-City Metaphor

The mapping should be easy to remember but flexible enough to support diverse accounts.

| GitHub signal | City representation | Notes |
|---|---|---|
| User account | Entire city | One city per profile |
| Repository | District or neighborhood | Primary geographic unit |
| Repository creation | New land parcel | Starts as a small construction site |
| Commit | Construction progress | Aggregated to avoid one building per commit |
| Pull request opened | Construction crane or workshop | Represents proposed change |
| Pull request merged | Completed building upgrade | More visually valuable than opening alone |
| Pull request review | Civic office or collaboration hub | Rewards helping others |
| Issue opened | Service request or planning office | Avoid representing bugs as disasters |
| Issue closed | Repair completed or facility upgrade | Positive completion event |
| Release/tag | Landmark, tower, station, or festival | Strong milestone |
| Fork | Satellite neighborhood or transport link | May represent project influence |
| Star | Visitors, lights, reputation accents | Use logarithmic scaling |
| Watcher/subscriber | Residents or observers | Cosmetic population signal |
| Contributor | Resident type or collaborator house | Never reveal private identity without permission |
| Programming language | Architectural style/material | District visual identity |
| Documentation | Library, school, museum, signs | Encourage documentation |
| Tests/CI | Utility infrastructure | Power plant, maintenance facility, transit reliability |
| Deployment | Port, launchpad, train departure | Can trigger city celebration |
| Archived repository | Historic district | Preserved, dimmer, but respected |
| Forked repository | Imported neighborhood | Visually differentiated |
| Organization repository | Business or institutional district | Optional |
| Long streak | Clear weather and active streets | Must not shame breaks |
| Inactivity | Quiet streets, rain, fog, autumn | Atmospheric only |
| New language learned | New architectural theme | Creates visible diversity |
| Cross-repository activity | Roads and transit links | Connects districts |

### Important design decision

Do not create one building for every individual commit. That approach becomes noisy, rewards spam, and performs poorly. Instead, aggregate activity into daily or weekly “construction units.”

Example:

- 1–2 meaningful contributions in a week: small upgrade
- 3–7: standard building or floor addition
- 8–15: larger upgrade plus street activity
- 16+: capped major construction event

---

## 11. City Generation System

### 11.1 Inputs

The generator can use:

- GitHub user ID
- account creation date
- repository IDs
- repository creation dates
- repository visibility setting
- primary languages
- commit contribution counts
- pull-request counts
- review counts
- issue counts
- release counts
- stars and forks
- collaborators or contributors
- recent activity
- historical activity by day/week/month
- user-selected theme
- generator version

### 11.2 Outputs

The generator produces:

- terrain seed
- city bounds
- district positions and shapes
- road graph
- building placements
- building archetypes and upgrade levels
- landmark placement
- parks and open spaces
- water features
- ambient population level
- lighting and weather state
- camera start position
- share-card composition

### 11.3 Generation stages

1. Normalize GitHub data.
2. Derive repository weights.
3. Rank repositories by meaningful activity.
4. Assign district archetypes.
5. Generate district footprints.
6. Build the road graph.
7. Place landmarks.
8. Fill buildings by activity category.
9. Add environmental features.
10. Apply language-based materials.
11. Apply age and activity state.
12. Run overlap and readability checks.
13. Save the generated city snapshot.

### 11.4 City size tiers

| Tier | Suggested label | Requirements | Visual scale |
|---|---|---|---|
| 0 | Camp | New account or almost no activity | Tent, workshop, dirt road |
| 1 | Hamlet | A few active weeks | 3–8 structures |
| 2 | Village | Multiple repositories | 8–20 structures |
| 3 | Town | Sustained activity | 20–50 structures |
| 4 | City | Multi-year or high diversity | 50–120 structures |
| 5 | Metropolis | Large public history | Dense skyline and transit |

These labels should be playful, not status judgments. Users should be able to hide the tier.

### 11.5 City shape archetypes

The generator can choose a shape based on activity style:

- **Linear city:** activity concentrated in a few repositories over time
- **Cluster city:** several equally important repositories
- **Hub-and-spoke:** one dominant repository with related side projects
- **Archipelago:** many separate experiments and prototypes
- **Grid city:** consistent, balanced contribution history
- **Old town plus expansion:** long account history with recent new focus

### 11.6 Terrain archetypes

Terrain should be mostly cosmetic and selected from a stable seed:

- coastal
- river valley
- forest edge
- island chain
- desert plateau
- snowy basin
- floating cyber city
- dark-space colony

A default neutral terrain should remain available for professional public profiles.

---

## 12. District System

### 12.1 One repository, one district

This is the clearest mental model. Each district has:

- name or privacy-safe alias
- icon
- primary language
- age
- activity level
- maintenance state
- collaboration level
- impact level
- district center
- boundary polygon
- visual theme

### 12.2 District size

Use a weighted formula rather than raw commit count.

Possible inputs:

- active months
- merged pull requests
- releases
- unique contribution days
- repository stars, log-scaled
- collaboration count
- recent activity decay

### 12.3 District density

Density represents depth of work:

- low density: exploratory repository
- medium density: sustained personal project
- high density: mature or frequently developed project

### 12.4 District height

Skyline height can represent maturity or impact rather than commit volume.

Possible signals:

- repository age
- releases
- merged pull requests
- stars with logarithmic scaling
- sustained activity across many months

### 12.5 District status states

- **Active:** recent meaningful activity
- **Stable:** maintained but not changing frequently
- **Quiet:** no recent activity
- **Historic:** archived or old but significant
- **Experimental:** short-lived or low-depth repository
- **Collaborative:** multiple contributors or reviews
- **Launching:** recent release or deployment

### 12.6 Repository grouping

Users with many repositories need grouping to avoid visual clutter.

Options:

- show top 12 repositories as full districts
- group small repositories into an “Experiment Quarter”
- group by language
- group by organization
- group forks into a “Fork Harbor”
- group archived repositories into the “Old Code District”

### 12.7 Privacy-safe private districts

Private repositories can appear as abstract districts without names or metadata.

Examples:

- Private District A
- Confidential Workshop
- Hidden Research Block

Only aggregate activity should be shown publicly unless explicit consent is given.

---

## 13. Building System

### 13.1 Building categories

#### Residential buildings

Represent steady contribution activity.

- small house
- townhouse
- apartment block
- residential tower

#### Industrial buildings

Represent implementation and pull-request activity.

- workshop
- factory
- warehouse
- robotics plant
- construction yard

#### Civic buildings

Represent project health and collaboration.

- issue office
- review courthouse
- contributor hall
- community center
- city administration building

#### Knowledge buildings

Represent documentation and learning.

- library
- school
- archive
- research lab
- museum

#### Infrastructure buildings

Represent automation and quality.

- power station for CI
- water plant for test coverage
- transit depot for deployments
- communication tower for integrations
- maintenance center for dependency updates

#### Landmarks

Represent major milestones.

- release tower
- launch monument
- observatory
- central station
- bridge
- stadium
- orbital launchpad

### 13.2 Building levels

Each building archetype can have 4–6 levels.

Example workshop progression:

1. Workbench tent
2. Small workshop
3. Brick factory
4. Automated plant
5. Advanced research facility

### 13.3 Upgrade triggers

- additional active weeks
- merged pull requests
- release milestones
- collaboration growth
- issue-resolution milestones
- sustained maintenance

### 13.4 Construction animation

When new activity arrives:

1. A blueprint marker appears.
2. Construction fencing surrounds the tile.
3. A crane or scaffolding appears.
4. The building rises or changes form.
5. A short celebration animation plays.

For historical imports, the initial city can grow rapidly in a cinematic sequence.

### 13.5 Building inspect card

Clicking a building should show:

```text
Release Tower — Level 3
Generated from: 5 published releases
District: github-city
Active period: Feb 2026–Jul 2026
Last upgraded: Jul 18, 2026
```

Include a “Why this exists” section to maintain trust.

### 13.6 Building variation

Use deterministic variation based on:

- repository ID
- activity type
- event date
- building index
- city theme

Variation can affect:

- roof shape
- window layout
- orientation
- prop placement
- accent material
- surrounding vegetation

---

## 14. Roads, Parks, Water, and Infrastructure

### 14.1 Roads

Roads communicate relationships.

- main avenue connects the most important districts
- side roads connect smaller repositories
- bridges connect different organization or language clusters
- recently active districts have more traffic
- related repositories can share direct roads

### 14.2 Relationship rules

Two districts may connect when they share:

- primary language
- owner organization
- similar creation period
- shared contributors
- repository topics
- explicit monorepo or package relationship
- frequent activity during the same period

### 14.3 Parks

Parks create visual breathing space and can represent:

- rest periods
- documentation quality
- open-source community health
- completed milestones
- user-selected aesthetic upgrades

Do not portray rest as wasted space. Parks can be a positive symbol of balance.

### 14.4 Water

Water can represent time or separation.

- a river can flow chronologically from old to new districts
- islands can represent separate project categories
- a harbor can contain forks and external contributions

### 14.5 Transit

Transit can represent deployment and connectivity.

- rail lines: repeated deployments
- station: release pipeline
- metro: mature multi-repository ecosystem
- airport: international or large open-source collaboration
- port: packages or published artifacts

### 14.6 Utilities

- electricity: CI success or automation
- water: tests and project reliability
- internet towers: APIs and integrations
- recycling center: refactors and dependency maintenance

These should be optional metaphors because accurately inferring code quality from GitHub metadata is difficult.

---

## 15. Weather, Time, and Atmosphere

### 15.1 Weather should communicate mood, not judgment

Possible mappings:

| Condition | Meaning |
|---|---|
| Clear sky | recent steady activity |
| Sunrise | returning after a break |
| Light rain | quiet period |
| Fog | incomplete or unavailable data |
| Snow | seasonal theme or long-term preservation |
| Meteor shower | release or major milestone |
| Fireworks | achievement unlocked |
| Aurora | learning a new language or major diversification |

### 15.2 Day and night

Options:

- follow the user's local time
- use a fixed cinematic time for public profiles
- let users choose day, sunset, night, or dynamic mode

At night:

- building lights indicate recent activity
- traffic is reduced
- landmarks glow
- stars can represent repository stars, but only as a subtle effect

### 15.3 Seasonal changes

Seasonal themes can be based on real calendar seasons or user-selected aesthetics.

- spring: flowering parks
- summer: bright traffic and festivals
- autumn: warm historic districts
- winter: quiet city and snow lights

### 15.4 City pulse

A low-frequency ambient pulse can indicate synchronization:

- construction sounds after new activity
- train arrival after deployment
- bell or light animation after release
- soft window illumination based on active repositories

---

## 16. Progression and Economy

GitHub City should use a **cosmetic progression system**, not a competitive resource grind.

### 16.1 City XP

City XP can be derived from diversified contribution points. Use diminishing returns per activity type and per day.

XP unlocks:

- visual themes
- landmark skins
- terrain styles
- decorative props
- share-card layouts
- ambient music packs
- camera paths

### 16.2 Materials

Optional cosmetic resources:

- stone from sustained maintenance
- glass from releases
- steel from merged pull requests
- knowledge points from documentation
- community tokens from reviews and collaboration

Avoid requiring users to spend these to keep the city functioning.

### 16.3 City level

A city level provides a simple progress summary, but should not dominate the experience.

Example level curve:

```text
requiredXP(level) = 100 × level^1.45
```

Use normalized XP inputs and cap daily gains to reduce incentive for spam.

### 16.4 Prestige system

Not recommended for MVP. A later “new era” system could allow users to preserve an old city and begin a new visual chapter for a new career phase.

---

## 17. Achievements and Quests

### 17.1 Achievement categories

#### Builder achievements

- First Foundation — create the first repository district
- Growing Block — contribute on seven unique days
- City Planner — maintain five active repositories
- Skyline — reach a major district level

#### Collaboration achievements

- Code Neighbor — merge a collaborative pull request
- Reviewer — submit meaningful reviews
- Open Gates — receive an external contribution
- Community District — collaborate with several contributors

#### Shipping achievements

- First Departure — publish a first release
- Train Schedule — ship three releases
- Launch Week — release multiple projects in one week
- Long-Term Support — maintain a project over a year

#### Learning achievements

- New Materials — use a new primary language
- Polyglot Quarter — build substantial projects in three languages
- Documentation Library — create sustained documentation activity

#### Reflection achievements

- Archaeologist — revisit an old repository
- Preservationist — archive a completed project
- Restoration — revive a quiet district

### 17.2 Quest principles

Quests should encourage healthy software practices, not commit volume.

Good quests:

- write a project README
- close an old issue
- review a pull request
- publish a release note
- revisit an unfinished project
- add a license to an open-source repository
- add basic tests

Bad quests:

- make ten commits today
- maintain a daily streak at all costs
- create unnecessary repositories

### 17.3 Optional weekly city bulletin

```text
This week in your city

• The Portfolio District completed a new tower.
• Two roads opened between Next.js and Supabase projects.
• The Old Code District received its first activity in 148 days.
• Suggested quest: add release notes to one active project.
```

---

## 18. Timeline and Time Travel

The timeline is one of the strongest differentiators.

### 18.1 Timeline scrubber

The user can drag through:

- days
- weeks
- months
- years

The city reconstructs its state at that point in time.

### 18.2 Growth playback

Playback modes:

- 15-second summary
- 60-second cinematic
- one-year recap
- full account history

### 18.3 Timeline events

Show pins for:

- repository creation
- first merged pull request
- first external contributor
- release
- major star milestone
- archive event
- project revival
- new language adoption

### 18.4 Historical snapshots

Store monthly or event-driven city snapshots rather than regenerating every frame from scratch.

### 18.5 Comparison mode

Possible later feature:

- compare January and December
- compare two years
- compare two selected repositories
- compare city before and after a major project

---

## 19. Social and Sharing Features

### 19.1 Public city profile

Example URL:

```text
city.example.com/khathathorn
```

Public profile components:

- interactive city
- user avatar and GitHub link
- city age
- featured districts
- selected achievements
- privacy-safe statistics
- timeline preview

### 19.2 Share card formats

- square social card
- landscape Open Graph card
- vertical story card
- developer passport
- city skyline banner
- annual recap poster

### 19.3 Animated exports

Later:

- GIF city loop
- MP4 skyline pan
- growth timelapse
- release celebration clip

### 19.4 Embeddable widget

A lightweight repository or profile widget:

```html
<iframe src="https://city.example.com/embed/khathathorn" />
```

Or a static image badge for README files.

### 19.5 Visiting other cities

Users can:

- explore public cities
- leave a non-spam reaction
- save favorite city designs
- compare visual styles
- visit a friend through a generated train route

Avoid global rankings based on contribution quantity.

### 19.6 City postcards

A user selects a district and generates a postcard:

```text
Greetings from the Portfolio District
Built with TypeScript, Next.js, and 14 months of iteration.
```

---

## 20. Main Screens and UX

### 20.1 Landing page

Sections:

1. Hero with an animated example city
2. “Connect GitHub” CTA
3. Explanation of GitHub-to-city mappings
4. Example cities
5. Privacy explanation
6. Technical credibility section
7. Footer and source links

### 20.2 City dashboard

Layout:

- full-screen city canvas
- minimal top navigation
- left city-status panel
- bottom timeline control
- right inspect drawer
- floating zoom and view controls

### 20.3 Explore mode

Actions:

- pan
- zoom
- rotate if 3D
- hover for summary
- click for detail
- filter by event type
- highlight active districts
- search repository

### 20.4 Profile page

Content:

- city identity and title
- featured screenshot
- activity overview
- top districts
- language architecture legend
- achievement cabinet
- public/private settings

### 20.5 District detail page

Content:

- repository identity
- district visual preview
- growth timeline
- milestone list
- language mix
- contribution categories
- GitHub link

### 20.6 Share studio

Controls:

- aspect ratio
- camera position
- time of day
- labels on/off
- privacy mode
- animation length
- template selection

### 20.7 Settings

- public profile toggle
- private contribution inclusion
- repository exclusions
- city theme
- weather behavior
- timezone
- reduced motion
- regenerate city
- disconnect GitHub
- delete data

---

## 21. Onboarding Flow

### Step 1: Landing

Message:

> Turn your GitHub history into a living city.

CTA:

> Build my city

### Step 2: GitHub authorization

Explain clearly:

- what data is requested
- why it is needed
- whether private activity is included
- that source code is not read

### Step 3: Privacy choices

Suggested options:

- Public activity only
- Include private contribution totals, hide repository details
- Keep my entire city private

### Step 4: Initial synchronization

Show meaningful progress states:

```text
Surveying repositories…
Mapping contribution history…
Planning districts…
Building roads…
Raising the skyline…
Turning on the lights…
```

### Step 5: City reveal

Use a short camera animation from empty terrain to the completed city.

### Step 6: Guided tour

Highlight:

- largest district
- newest district
- release landmark
- timeline control
- share button

### Step 7: First customization

Let the user choose one of three visual themes.

---

## 22. Visual Design Directions

### 22.1 Pixel-art isometric city

**Advantages**

- distinctive and charming
- relatively lightweight
- readable at small sizes
- easy to export as images
- supports tile-based generation

**Challenges**

- requires consistent asset creation
- may look like a game rather than a professional profile

### 22.2 Clean vector isometric city

**Advantages**

- modern and portfolio-friendly
- scalable SVG assets
- easier theme recoloring
- strong readability

**Challenges**

- can feel generic without excellent art direction

### 22.3 Low-poly 3D city

**Advantages**

- impressive and cinematic
- supports camera flyovers
- strong visual depth

**Challenges**

- performance complexity
- asset and lighting work
- mobile limitations
- harder deterministic layout debugging

### 22.4 Cyberpunk holographic city

**Advantages**

- fits developer culture
- easy to represent data as light and geometry
- can use procedural assets

**Challenges**

- common aesthetic
- may reduce readability
- can become visually noisy

### 22.5 Blueprint city

**Advantages**

- highly “developer” feeling
- can show city construction logic
- good for early prototype without many assets

**Challenges**

- less emotionally warm
- may feel unfinished

### 22.6 Minimal monochrome city

**Advantages**

- elegant and portfolio-safe
- low asset complexity
- allows accent colors from languages

**Challenges**

- harder to communicate rich states

---

## 23. Recommended MVP Visual Direction

Use **clean isometric 2.5D with restrained pixel-art influence**.

### Visual characteristics

- dark charcoal or soft neutral background
- muted city materials
- language colors used as accents, not full surfaces
- subtle shadows
- small animated vehicles and lights
- crisp labels and tooltips
- minimal glass UI panels
- limited bloom
- no excessive neon

### Why this is recommended

- easier than full 3D
- more memorable than a standard chart dashboard
- supports procedural tile placement
- performs well on mid-range laptops and mobile devices
- share cards look good
- city objects can later be reused in 3D or converted to sprites

### Suggested art scale

- base tile: 64×32 pixels for classic isometric projection
- buildings: multiples of tile width
- viewport: full-screen canvas
- internal logical grid: 100×100 or dynamically sized

### Suggested camera behavior

- click-and-drag pan
- wheel or pinch zoom
- double-click to focus district
- “home” button to frame entire city
- optional cinematic auto-pan

---

## 24. GitHub Data Integration

### 24.1 Recommended authentication approach

For a fast MVP, GitHub OAuth is simpler. For a production integration with repository-level permissions and webhooks, a GitHub App is usually the stronger long-term choice.

Recommended path:

1. Start with GitHub OAuth for sign-in and user-level GraphQL queries.
2. Request the minimum scopes required.
3. Use scheduled synchronization for the MVP.
4. Migrate to or add a GitHub App when repository webhooks and fine-grained installation permissions become important.

### 24.2 Data sources

#### GitHub GraphQL API

Best for:

- contribution calendar
- contribution totals
- repositories
- pull requests
- issues
- reviews
- repository languages
- stars and forks
- account-level aggregation

#### GitHub REST API

Useful for:

- endpoints not conveniently exposed through GraphQL
- releases and tags
- repository events
- selected metadata
- webhook management

#### Webhooks

Best for near-real-time updates after the MVP:

- push
- pull request
- issues
- release
- repository
- workflow events

### 24.3 Data that should not be fetched

Unless a future feature truly requires it, do not fetch:

- source-code contents
- secret files
- environment variables
- private issue text
- commit message bodies for public display
- sensitive organization details

### 24.4 Rate limits

At the time this document was prepared, GitHub documents:

- 60 REST requests per hour for unauthenticated requests
- 5,000 REST requests per hour for typical authenticated user requests
- 5,000 GraphQL points per hour for typical authenticated users

These limits can change. Always inspect rate-limit response headers and design synchronization around caching, pagination, backoff, and webhooks.

### 24.5 Synchronization model

#### Initial import

- fetch profile
- fetch contribution calendar for selected years
- fetch repository summary data
- fetch major repository milestones
- normalize data
- generate city
- store snapshot

#### Incremental sync

- sync recent contribution window
- update changed repositories
- process webhook events when enabled
- create a new city revision only when meaningful state changes

#### Manual refresh

Allow manual refresh with cooldown and clear rate-limit feedback.

### 24.6 Freshness strategy

- city dashboard: refresh in background on login
- public profile: serve cached city snapshot
- weekly report: use scheduled aggregation
- webhook events: queue and coalesce before regenerating

### 24.7 Why not build directly from the public events feed

Public event feeds are useful but may be incomplete for historical reconstruction and should not be treated as the only source of truth. Use contribution collections and repository aggregates for history, then events/webhooks for incremental updates.

---

## 25. Data Normalization

GitHub activity varies enormously across users. Raw values need normalization.

### 25.1 Normalize by time

Possible windows:

- daily activity for weather
- weekly activity for construction
- monthly activity for district growth
- yearly activity for city eras

### 25.2 Normalize by repository

A repository with 500 commits should not consume the whole city. Use logarithmic or square-root scaling.

```text
normalized = log(1 + rawValue) / log(1 + referenceMax)
```

### 25.3 Normalize by activity type

Different activity types need different weights and caps.

Example daily caps:

| Activity | Base points | Daily cap |
|---|---:|---:|
| Commit contribution | 1 | 8 |
| Pull request opened | 4 | 12 |
| Pull request merged | 8 | 24 |
| Pull request review | 5 | 20 |
| Issue opened | 2 | 8 |
| Issue closed | 4 | 16 |
| Release published | 20 | 40 |
| New repository | 8 | 16 |

These numbers are product-tuning starting points, not objective measures of developer value.

### 25.4 Diversity bonus

Reward a balanced mix of activity:

```text
diversityBonus = 1 + min(uniqueActivityTypes × 0.05, 0.25)
```

### 25.5 Sustained effort bonus

Reward active weeks rather than consecutive days:

```text
sustainedBonus = 1 + min(activeWeeksInQuarter × 0.015, 0.20)
```

### 25.6 Collaboration bonus

Use reviews, merged collaborative pull requests, and contributor diversity. Cap the bonus to avoid favoring only large projects.

### 25.7 Star scaling

Use logarithmic scaling:

```text
impactScore = log10(stars + 1)
```

Stars should affect decoration, visitors, and landmark prestige more than core city size.

### 25.8 Recency decay

Recent activity can affect current animation without erasing historical significance.

```text
recencyWeight = e^(-daysSinceActivity / halfLife)
```

Suggested half-life:

- 30 days for traffic and lights
- 120 days for “active district” status
- no decay for historical building existence

---

## 26. Contribution Scoring

### 26.1 Repository importance score

One possible formula:

```text
repositoryScore =
  0.25 × normalizedActiveMonths
+ 0.20 × normalizedMergedPRs
+ 0.15 × normalizedUniqueContributionDays
+ 0.15 × normalizedReleases
+ 0.10 × normalizedReviews
+ 0.05 × normalizedIssuesClosed
+ 0.05 × normalizedStarsLog
+ 0.05 × normalizedCollaborators
```

### 26.2 District footprint

```text
footprint = minFootprint + round(repositoryScore × footprintRange)
```

### 26.3 District height

```text
heightScore =
  0.35 × maturity
+ 0.30 × releases
+ 0.20 × sustainedActivity
+ 0.15 × impact
```

### 26.4 Current activity intensity

```text
activityIntensity = clamp(
  recentContributionPoints / expectedMonthlyPoints,
  0,
  1
)
```

### 26.5 City health dimensions

Do not produce one moralized “developer score.” Instead show separate dimensions:

- building
- shipping
- collaboration
- maintenance
- learning
- consistency

### 26.6 Anti-spam design

- cap daily commit points
- count unique contribution days
- weight merged work more than opened work
- use active months
- avoid rewarding repository creation volume
- allow users to exclude generated or mirrored repositories
- never rank users globally by raw contribution score

---

## 27. Deterministic Procedural Generation

### 27.1 Why deterministic generation matters

Without deterministic generation:

- the city changes layout after refresh
- screenshots become inconsistent
- timeline transitions look chaotic
- debugging is difficult
- users lose attachment to specific places

### 27.2 Seed design

```text
seed = hash(
  githubUserId +
  cityThemeId +
  generatorVersion
)
```

District seed:

```text
districtSeed = hash(seed + repositoryId)
```

Building seed:

```text
buildingSeed = hash(districtSeed + activityType + buildingIndex)
```

### 27.3 Generator versioning

Store `generator_version` with each city. If the algorithm changes:

- existing cities remain stable
- users may preview a new generation
- users explicitly choose to migrate

### 27.4 Stable growth

New activity should expand existing areas instead of rebuilding everything.

Approach:

1. Keep existing district anchors fixed.
2. Reserve expansion rings around districts.
3. Add buildings to available plots in deterministic order.
4. Extend roads only when necessary.
5. Move objects only during explicit city regeneration.

### 27.5 Collision handling

- spatial hash grid for quick occupancy tests
- minimum spacing by building class
- landmark priority placement
- deterministic fallback positions
- district boundary expansion when no valid tile exists

### 27.6 Layout algorithms to consider

- weighted Voronoi districts
- force-directed repository graph
- grid packing
- Poisson-disc sampling
- Hilbert-curve chronological placement
- radial hub-and-spoke placement

Recommended MVP:

- coarse isometric grid
- radial district placement by importance
- rectangular or organic masks
- A* road routing between anchors

---

## 28. System Architecture

### 28.1 High-level architecture

```text
Browser
  ├─ Next.js UI
  ├─ City renderer
  └─ Share studio

Next.js server
  ├─ Authentication
  ├─ GitHub API client
  ├─ City API
  ├─ Public profile API
  └─ Image generation endpoint

Background jobs
  ├─ Initial GitHub import
  ├─ Incremental synchronization
  ├─ City generation
  ├─ Snapshot generation
  └─ Weekly summaries

Supabase
  ├─ PostgreSQL
  ├─ Row Level Security
  ├─ Storage
  ├─ Realtime, optional
  └─ Scheduled functions or queue integration

GitHub
  ├─ OAuth or GitHub App
  ├─ GraphQL API
  ├─ REST API
  └─ Webhooks
```

### 28.2 Separate normalized data from rendered city state

Do not render directly from GitHub API responses.

Use three layers:

1. **Raw imported events and aggregates**
2. **Normalized domain metrics**
3. **Generated city snapshot**

This makes algorithms testable and future migrations possible.

### 28.3 Event pipeline

```text
GitHub event/data
→ validate
→ deduplicate
→ store raw record
→ normalize contribution
→ update repository aggregate
→ determine affected city area
→ generate city patch
→ save city revision
→ invalidate public cache
```

### 28.4 Full generation versus patches

- initial import: full generation
- normal updates: city patch
- theme change: visual-only regeneration
- generator upgrade: explicit full regeneration
- privacy change: public snapshot regeneration

---

## 29. Recommended Technology Stack

### Application

- Next.js with App Router
- TypeScript with strict mode
- Tailwind CSS
- accessible component primitives such as Radix UI or shadcn/ui

### Authentication

- Auth.js with GitHub provider, or Supabase Auth with GitHub
- encrypted server-side token storage

### Data

- Supabase PostgreSQL
- Drizzle ORM or direct typed Supabase client
- Zod for validation

### GitHub integration

- Octokit REST client
- GraphQL request client or Octokit GraphQL
- GitHub App webhooks for later real-time updates

### Rendering choices

#### Recommended MVP

- PixiJS for WebGL-accelerated 2D/isometric rendering

#### Simpler prototype

- HTML Canvas with custom renderer

#### Advanced 3D version

- Three.js with React Three Fiber
- drei helpers
- postprocessing used carefully

### State management

- React server state where possible
- TanStack Query for synchronized client data
- Zustand for camera, selection, filters, and renderer UI state

### Background processing

Possible options:

- Supabase Edge Functions plus scheduled jobs
- Inngest
- Trigger.dev
- Cloudflare Queues and Workers
- a small Node worker service

### Storage

- Supabase Storage or Cloudflare R2 for generated images and animations

### Observability

- Sentry
- structured logs
- job-status table
- API rate-limit telemetry

### Testing

- Vitest
- React Testing Library
- Playwright
- deterministic snapshot tests for generation

---

## 30. Database Design

The following schema is a starting point and should be adapted to the chosen auth solution.

### 30.1 Core tables

```sql
create table profiles (
  id uuid primary key,
  github_user_id bigint unique not null,
  github_login text unique not null,
  display_name text,
  avatar_url text,
  city_slug text unique not null,
  city_visibility text not null default 'private',
  include_private_totals boolean not null default false,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table github_connections (
  user_id uuid primary key references profiles(id) on delete cascade,
  encrypted_access_token text not null,
  token_scopes text[] not null default '{}',
  connection_type text not null default 'oauth',
  github_installation_id bigint,
  last_synced_at timestamptz,
  rate_limit_remaining integer,
  rate_limit_reset_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table repositories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  github_repository_id bigint not null,
  owner_login text not null,
  name text,
  public_alias text,
  visibility text not null,
  is_private boolean not null default false,
  is_fork boolean not null default false,
  is_archived boolean not null default false,
  primary_language text,
  languages jsonb not null default '{}',
  topics text[] not null default '{}',
  stars_count integer not null default 0,
  forks_count integer not null default 0,
  watchers_count integer not null default 0,
  created_at_github timestamptz,
  pushed_at_github timestamptz,
  imported_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, github_repository_id)
);

create table contribution_days (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  contribution_date date not null,
  commit_count integer not null default 0,
  pull_request_count integer not null default 0,
  review_count integer not null default 0,
  issue_count integer not null default 0,
  restricted_count integer not null default 0,
  normalized_points numeric not null default 0,
  raw_payload jsonb,
  unique(user_id, contribution_date)
);

create table repository_metrics (
  repository_id uuid primary key references repositories(id) on delete cascade,
  commit_contributions integer not null default 0,
  unique_contribution_days integer not null default 0,
  active_weeks integer not null default 0,
  active_months integer not null default 0,
  pull_requests_opened integer not null default 0,
  pull_requests_merged integer not null default 0,
  reviews_submitted integer not null default 0,
  issues_opened integer not null default 0,
  issues_closed integer not null default 0,
  release_count integer not null default 0,
  contributor_count integer not null default 0,
  repository_score numeric not null default 0,
  activity_intensity numeric not null default 0,
  updated_at timestamptz not null default now()
);
```

### 30.2 City tables

```sql
create table cities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references profiles(id) on delete cascade,
  seed text not null,
  theme_id text not null default 'isometric-neutral',
  generator_version integer not null default 1,
  city_level integer not null default 1,
  city_xp bigint not null default 0,
  city_tier text not null default 'camp',
  current_weather text not null default 'clear',
  generated_at timestamptz,
  updated_at timestamptz not null default now()
);

create table city_districts (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references cities(id) on delete cascade,
  repository_id uuid references repositories(id) on delete set null,
  district_key text not null,
  district_type text not null,
  center_x integer not null,
  center_y integer not null,
  footprint jsonb not null,
  level integer not null default 1,
  status text not null default 'quiet',
  style jsonb not null default '{}',
  metadata jsonb not null default '{}',
  unique(city_id, district_key)
);

create table city_objects (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references cities(id) on delete cascade,
  district_id uuid references city_districts(id) on delete cascade,
  object_key text not null,
  object_type text not null,
  archetype text not null,
  level integer not null default 1,
  grid_x integer not null,
  grid_y integer not null,
  grid_z integer not null default 0,
  rotation integer not null default 0,
  source_type text,
  source_id text,
  built_at timestamptz,
  upgraded_at timestamptz,
  properties jsonb not null default '{}',
  unique(city_id, object_key)
);

create table city_revisions (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references cities(id) on delete cascade,
  revision_number bigint not null,
  reason text not null,
  snapshot jsonb not null,
  source_cursor jsonb,
  generated_at timestamptz not null default now(),
  unique(city_id, revision_number)
);

create table city_timeline_events (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references cities(id) on delete cascade,
  repository_id uuid references repositories(id) on delete set null,
  event_type text not null,
  occurred_at timestamptz not null,
  title text not null,
  description text,
  is_public boolean not null default true,
  source_url text,
  payload jsonb not null default '{}'
);
```

### 30.3 Sync and webhook tables

```sql
create table sync_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  job_type text not null,
  status text not null default 'queued',
  progress integer not null default 0,
  current_step text,
  attempt_count integer not null default 0,
  error_code text,
  error_message text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table github_webhook_deliveries (
  id uuid primary key default gen_random_uuid(),
  delivery_id text unique not null,
  event_name text not null,
  action text,
  installation_id bigint,
  repository_github_id bigint,
  signature_valid boolean not null,
  payload jsonb not null,
  processing_status text not null default 'pending',
  received_at timestamptz not null default now(),
  processed_at timestamptz
);
```

### 30.4 User customization tables

```sql
create table city_customizations (
  user_id uuid primary key references profiles(id) on delete cascade,
  selected_theme text not null default 'isometric-neutral',
  terrain_style text not null default 'plains',
  time_mode text not null default 'dynamic',
  labels_enabled boolean not null default true,
  traffic_enabled boolean not null default true,
  reduced_motion boolean not null default false,
  hidden_repository_ids uuid[] not null default '{}',
  featured_district_ids uuid[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table achievements (
  id text primary key,
  title text not null,
  description text not null,
  category text not null,
  rarity text not null,
  criteria jsonb not null
);

create table user_achievements (
  user_id uuid not null references profiles(id) on delete cascade,
  achievement_id text not null references achievements(id),
  unlocked_at timestamptz not null default now(),
  progress jsonb not null default '{}',
  primary key(user_id, achievement_id)
);
```

---

## 31. API Design

### Authentication and user

```text
GET    /api/me
POST   /api/auth/github
POST   /api/auth/disconnect
DELETE /api/account
```

### Synchronization

```text
POST   /api/sync
GET    /api/sync/:jobId
GET    /api/sync/status
POST   /api/webhooks/github
```

### City

```text
GET    /api/city
GET    /api/city/snapshot
GET    /api/city/revisions
GET    /api/city/revisions/:revision
POST   /api/city/regenerate
PATCH  /api/city/settings
```

### Districts

```text
GET    /api/city/districts
GET    /api/city/districts/:districtId
PATCH  /api/city/districts/:districtId
```

### Public profile

```text
GET    /api/public/:slug
GET    /api/public/:slug/city
GET    /api/public/:slug/timeline
```

### Sharing

```text
POST   /api/share/image
POST   /api/share/video
GET    /api/og/:slug
```

### Design principles

- use idempotency keys for sync and generation requests
- include generator version in city responses
- return rate-limit state where useful
- cache public endpoints aggressively
- avoid returning GitHub access tokens to clients
- validate all customization payloads

---

## 32. GitHub GraphQL Query Example

This is an illustrative query. Confirm fields and permissions against the current GitHub GraphQL schema before implementation.

```graphql
query GitHubCityProfile(
  $login: String!
  $from: DateTime!
  $to: DateTime!
  $repositoryCursor: String
) {
  user(login: $login) {
    id
    login
    name
    avatarUrl
    createdAt

    contributionsCollection(from: $from, to: $to) {
      totalCommitContributions
      totalIssueContributions
      totalPullRequestContributions
      totalPullRequestReviewContributions
      restrictedContributionsCount

      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }

      commitContributionsByRepository(maxRepositories: 100) {
        contributions {
          totalCount
        }
        repository {
          id
          name
          nameWithOwner
          isPrivate
          isFork
          isArchived
          createdAt
          pushedAt
          stargazerCount
          forkCount
          primaryLanguage {
            name
            color
          }
        }
      }
    }

    repositories(
      first: 50
      after: $repositoryCursor
      ownerAffiliations: OWNER
      orderBy: { field: PUSHED_AT, direction: DESC }
    ) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        name
        nameWithOwner
        visibility
        isPrivate
        isFork
        isArchived
        createdAt
        pushedAt
        stargazerCount
        forkCount
        primaryLanguage {
          name
          color
        }
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          totalSize
          edges {
            size
            node {
              name
              color
            }
          }
        }
        releases(first: 10, orderBy: { field: CREATED_AT, direction: DESC }) {
          totalCount
          nodes {
            id
            name
            tagName
            createdAt
            publishedAt
          }
        }
        pullRequests(first: 1) {
          totalCount
        }
        issues(first: 1) {
          totalCount
        }
      }
    }
  }

  rateLimit {
    cost
    remaining
    resetAt
  }
}
```

### Query strategy

- query one year at a time for contribution history
- paginate repositories
- request only fields needed for the current stage
- split expensive nested queries
- store cursors and sync checkpoints
- inspect `rateLimit` and response headers

---

## 33. TypeScript Domain Models

```ts
export type ActivityKind =
  | "commit"
  | "pull_request_opened"
  | "pull_request_merged"
  | "pull_request_review"
  | "issue_opened"
  | "issue_closed"
  | "release"
  | "repository_created"
  | "repository_archived";

export interface NormalizedContribution {
  id: string;
  userId: string;
  repositoryId: string | null;
  kind: ActivityKind;
  occurredAt: string;
  rawCount: number;
  normalizedPoints: number;
  isPrivate: boolean;
  sourceId?: string;
}

export interface RepositoryMetrics {
  repositoryId: string;
  activeDays: number;
  activeWeeks: number;
  activeMonths: number;
  commitContributions: number;
  pullRequestsOpened: number;
  pullRequestsMerged: number;
  reviewsSubmitted: number;
  issuesOpened: number;
  issuesClosed: number;
  releases: number;
  collaborators: number;
  stars: number;
  forks: number;
  score: number;
  activityIntensity: number;
}

export interface GridPoint {
  x: number;
  y: number;
  z?: number;
}

export interface DistrictFootprint {
  tiles: Array<{ x: number; y: number }>;
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface CityDistrict {
  id: string;
  repositoryId: string | null;
  key: string;
  type: "repository" | "experiments" | "historic" | "forks";
  name: string;
  center: GridPoint;
  footprint: DistrictFootprint;
  level: number;
  status: "active" | "stable" | "quiet" | "historic" | "experimental";
  primaryLanguage?: string;
  style: DistrictStyle;
  score: number;
}

export interface DistrictStyle {
  paletteKey: string;
  architectureKey: string;
  density: number;
  maxBuildingLevel: number;
  vegetation: number;
}

export type CityObjectType =
  | "building"
  | "landmark"
  | "road"
  | "park"
  | "water"
  | "vehicle"
  | "decoration";

export interface CityObject {
  id: string;
  key: string;
  districtId?: string;
  type: CityObjectType;
  archetype: string;
  level: number;
  position: GridPoint;
  rotation: 0 | 90 | 180 | 270;
  source?: {
    type: ActivityKind | "repository_metric";
    id?: string;
    explanation: string;
  };
  properties: Record<string, unknown>;
}

export interface CitySnapshot {
  cityId: string;
  userId: string;
  seed: string;
  generatorVersion: number;
  generatedAt: string;
  themeId: string;
  bounds: {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
  };
  districts: CityDistrict[];
  objects: CityObject[];
  environment: {
    terrain: string;
    weather: string;
    timeOfDay: string;
    activityIntensity: number;
  };
}
```

---

## 34. City Generation Pseudocode

```ts
function generateCity(input: CityGenerationInput): CitySnapshot {
  const seed = hash(
    `${input.githubUserId}:${input.themeId}:${input.generatorVersion}`,
  );

  const rng = createSeededRandom(seed);
  const normalizedRepositories = input.repositories
    .map(normalizeRepository)
    .filter((repository) => !repository.isExcluded);

  const ranked = rankRepositories(normalizedRepositories);
  const grouped = groupSmallRepositories(ranked, {
    fullDistrictLimit: 12,
    groupForks: true,
    groupArchived: true,
  });

  const cityBounds = estimateCityBounds(grouped);
  const districtAnchors = placeDistrictAnchors(grouped, cityBounds, rng);

  const districts = grouped.map((repositoryGroup, index) => {
    const districtSeed = hash(`${seed}:${repositoryGroup.key}`);
    const districtRng = createSeededRandom(districtSeed);
    const anchor = districtAnchors[index];

    return generateDistrict({
      repositoryGroup,
      anchor,
      rng: districtRng,
      reservedGrowth: calculateGrowthReservation(repositoryGroup),
    });
  });

  const roadGraph = buildRelationshipGraph(districts);
  const roads = routeRoads(roadGraph, districts, cityBounds, rng);
  const landmarks = placeLandmarks(districts, input.milestones, rng);
  const environment = generateEnvironment(input, districts, rng);
  const decorations = fillOpenSpace(districts, roads, environment, rng);

  const objects = sortForIsometricRendering([
    ...roads,
    ...districts.flatMap((district) => district.objects),
    ...landmarks,
    ...decorations,
  ]);

  validateNoCriticalCollisions(objects);

  return {
    cityId: input.cityId,
    userId: input.userId,
    seed,
    generatorVersion: input.generatorVersion,
    generatedAt: new Date().toISOString(),
    themeId: input.themeId,
    bounds: cityBounds,
    districts: districts.map(stripInternalObjects),
    objects,
    environment,
  };
}
```

### Stable incremental upgrade pseudocode

```ts
function applyCityPatch(
  previous: CitySnapshot,
  changeSet: NormalizedChangeSet,
): CitySnapshot {
  const next = structuredClone(previous);

  for (const repositoryChange of changeSet.repositories) {
    const district = findDistrict(next, repositoryChange.repositoryId);

    if (!district) {
      addNewDistrict(next, repositoryChange);
      continue;
    }

    const desiredState = deriveDesiredDistrictState(repositoryChange.metrics);
    upgradeDistrictInStablePlots(next, district, desiredState);
  }

  updateRoadTraffic(next, changeSet.currentActivity);
  updateWeather(next, changeSet.currentActivity);
  addTimelineEvents(next, changeSet.milestones);
  next.generatedAt = new Date().toISOString();

  return next;
}
```

---

## 35. Rendering Architecture

### 35.1 Scene layers

Recommended order:

1. terrain
2. water
3. ground decoration
4. roads
5. district ground tiles
6. buildings and landmarks
7. vehicles and residents
8. effects and weather
9. labels
10. selection overlays
11. UI panels

### 35.2 Isometric coordinate conversion

```ts
function gridToScreen(
  x: number,
  y: number,
  tileWidth: number,
  tileHeight: number,
) {
  return {
    x: (x - y) * (tileWidth / 2),
    y: (x + y) * (tileHeight / 2),
  };
}
```

### 35.3 Draw sorting

For a basic isometric grid:

```text
sortKey = gridX + gridY + gridZOffset
```

Complex tall buildings may need bounding-box or dependency-based sorting.

### 35.4 Interaction model

- renderer performs hit testing
- selected object ID is stored in UI state
- inspect drawer loads metadata separately
- hover uses lightweight local data
- camera state is independent from city data

### 35.5 Asset manifest

```json
{
  "workshop": {
    "levels": [
      "/assets/buildings/workshop-l1.webp",
      "/assets/buildings/workshop-l2.webp",
      "/assets/buildings/workshop-l3.webp"
    ],
    "footprint": { "width": 2, "height": 2 },
    "anchor": { "x": 0.5, "y": 0.82 }
  }
}
```

### 35.6 Asset strategy

Start with a deliberately small kit:

- 6 basic building archetypes
- 3 upgrade levels each
- 3 landmark types
- 4 road tiles
- 2 park tiles
- 1 water set
- 8 decorative props
- 3 vehicle sprites

Strong consistency is more important than asset count.

---

## 36. Performance Strategy

### 36.1 Rendering

- batch sprites by texture atlas
- use object pooling for vehicles and particles
- cull off-screen objects
- reduce animation frequency for distant objects
- use mipmaps or resolution-specific assets
- avoid individual React components for every building
- keep simulation logic outside React render cycles

### 36.2 Data

- serve a compact city snapshot
- avoid sending raw GitHub payloads to the browser
- compress JSON responses
- lazy-load inspect details
- cache public cities at the edge

### 36.3 Large cities

- level of detail by zoom
- replace distant buildings with district silhouettes
- limit visible residents and traffic
- chunk spatial data
- stream district details only when selected

### 36.4 Mobile fallback

- fewer particles
- reduced traffic
- static weather
- capped pixel ratio
- optional static city poster for unsupported devices

### 36.5 Performance targets

Suggested MVP targets:

- first meaningful page content under 2.5 seconds on a normal connection
- city interactive under 4 seconds for a cached profile
- stable 45–60 FPS on a modern laptop
- stable 30 FPS on a mid-range phone
- public snapshot payload under 1 MB compressed

---

## 37. Privacy and Security

### 37.1 Minimum permissions

Request only permissions required to build the selected city mode.

### 37.2 Token handling

- store tokens server-side only
- encrypt tokens at rest
- never write tokens to logs
- never expose tokens to the browser
- rotate application secrets when necessary
- provide disconnect and delete controls

### 37.3 Webhook verification

- validate GitHub webhook signatures
- reject missing or invalid signatures
- deduplicate delivery IDs
- process payloads asynchronously
- store minimal payload data where possible

### 37.4 Private repositories

Recommended default:

- private contribution totals may affect city size only after opt-in
- private names are hidden
- private event descriptions are hidden
- source URLs are never exposed publicly

### 37.5 Public profile preview

Before publishing, show exactly what a visitor will see.

### 37.6 Data deletion

Users should be able to:

- disconnect GitHub
- delete imported activity
- delete generated city snapshots
- remove share images
- delete the account

### 37.7 Row Level Security

Use database policies so users can read and modify only their own private records. Public city data should be exposed through a deliberately filtered view or server endpoint.

### 37.8 Security headers and web basics

- Content Security Policy
- secure cookies
- CSRF protection for state-changing operations
- OAuth state validation
- rate limiting for generation endpoints
- input validation
- safe URL handling

---

## 38. Accessibility

The city cannot rely only on visual interpretation.

### 38.1 Alternative list view

Provide an accessible city explorer as a structured list:

- districts
- buildings
- milestones
- activity state

### 38.2 Keyboard controls

- arrow keys to move selection
- Enter to inspect
- Escape to close panels
- plus/minus to zoom
- shortcuts documented in a help dialog

### 38.3 Screen reader descriptions

Example:

```text
Portfolio District, active, level 4. Primarily TypeScript.
Contains 12 buildings and one release landmark.
```

### 38.4 Color

- do not rely on language color alone
- use patterns, icons, and labels
- test color contrast
- offer color-blind-safe palettes

### 38.5 Motion

Reduced-motion mode should:

- disable camera flyovers
- reduce traffic
- disable weather particles
- replace construction animation with a fade
- stop automatic timeline playback

---

## 39. Mobile Experience

### Mobile layout

- city fills the screen
- bottom sheet replaces right inspect drawer
- one-thumb zoom controls
- simplified timeline
- search and filters in a modal sheet

### Touch gestures

- one-finger pan
- pinch zoom
- tap to select
- double tap to focus
- long press for quick building explanation

### Share-first mobile mode

Many users may arrive from a shared link. Public mobile mode should load a beautiful framed city quickly before loading advanced controls.

---

## 40. Error and Empty States

### New GitHub account

Do not show an empty dashboard. Show a small starter settlement and explain how it can grow.

```text
Your first workshop is ready.
Create or contribute to a repository and the city will begin expanding.
```

### No public repositories

Offer a private city mode or a demo using contribution totals.

### API rate limit reached

```text
City survey paused
GitHub's API limit has been reached. Your existing city is safe and still available. Synchronization will resume after the displayed reset time.
```

### Partial GitHub data

Use fog as a visual metaphor but also provide a direct explanation.

### Failed generation

- preserve last successful city
- allow retry
- log generation version and error
- never replace a valid snapshot with a broken one

### GitHub disconnected

Keep the city as a frozen archive until the user reconnects or deletes it.

---

## 41. Testing Strategy

### 41.1 Unit tests

- normalization formulas
- score caps
- seed generation
- district ranking
- coordinate conversion
- collision checks
- privacy filtering

### 41.2 Determinism tests

Given the same normalized input, theme, and generator version:

- snapshot hashes should match
- district positions should match
- building keys should match
- object ordering should match

### 41.3 Property-based tests

Generate random repository sets and verify:

- no critical overlaps
- all districts remain within bounds
- every building belongs to a valid district
- no NaN coordinates
- public snapshots contain no private names

### 41.4 Integration tests

- GitHub OAuth callback
- GraphQL pagination
- token encryption/decryption
- sync job retries
- webhook signature validation
- city snapshot persistence

### 41.5 End-to-end tests

- new user onboarding
- city reveal
- district inspection
- timeline playback
- privacy settings
- public sharing
- account deletion

### 41.6 Visual regression tests

Use fixed fixtures:

- new developer
- student with many small projects
- open-source maintainer
- high-star single repository
- private-heavy account
- inactive historical account

Capture deterministic city screenshots and compare changes deliberately.

---

## 42. Analytics and Success Metrics

### North-star candidate

**Monthly users who return to view a meaningfully changed city.**

### Activation

- GitHub connection completion rate
- initial city generation success rate
- percentage reaching city reveal
- time to first city

### Engagement

- district inspections per session
- timeline interactions
- return after new city change
- customization usage

### Sharing

- public profile creation rate
- share-card generation rate
- shared-link visits
- visitor-to-sign-up conversion

### Quality

- sync failure rate
- generation failure rate
- average render FPS
- API points per sync
- public page load time

### Trust

- private-data incident count: target zero
- GitHub disconnection rate after permission screen
- percentage of users who understand data mappings

### Avoid vanity metrics

Raw sign-ups matter less than users who successfully generate, understand, and revisit their city.

---

## 43. MVP Scope

### Must have

- GitHub sign-in
- public activity import
- contribution history for a limited period, such as the last year
- repository list and primary language
- deterministic city generation
- one repository-to-district mapping
- 5–6 building archetypes
- isometric city canvas
- pan and zoom
- building/district inspect panel
- simple timeline by month
- one share image
- privacy controls
- cached public city link

### Should have

- release landmarks
- active/quiet district state
- day/night mode
- basic achievements
- repository exclusion
- mobile support
- city regeneration with versioning

### Could have

- private contribution totals
- weekly city report
- animated traffic
- city themes
- GitHub App webhooks
- growth playback

### Not in MVP

- multiplayer
- full 3D walkable city
- organization cities
- marketplace
- complex economy
- AI-generated building assets
- live code-quality analysis
- video rendering

---

## 44. Development Roadmap

### Phase 0 — Concept prototype

Goal: prove that GitHub data can produce a visually interesting city.

Build:

- local fixture data
- deterministic seed utility
- 10×10 isometric grid
- 3 building types
- one district per fixture repository
- pan and zoom

Exit criteria:

- two different fixtures create visibly different cities
- refreshing does not change layout

### Phase 1 — Data prototype

Build:

- GitHub OAuth
- GraphQL profile query
- repository import
- contribution-calendar import
- normalized metrics
- city JSON generation

Exit criteria:

- a real user can generate a city from public activity

### Phase 2 — Polished MVP

Build:

- onboarding
- loading story
- city reveal
- inspect drawer
- timeline
- public profile
- share card
- settings and privacy

Exit criteria:

- the product is safe and impressive enough to share publicly

### Phase 3 — Retention

Build:

- incremental sync
- weekly construction summary
- achievements
- themes
- city change log

### Phase 4 — Real-time growth

Build:

- GitHub App
- webhook pipeline
- city patches
- near-real-time construction

### Phase 5 — Expansion

Build:

- organization cities
- animated exports
- city visits
- embeddable profiles
- annual recaps

---

## 45. Prioritized Product Backlog

### P0 — Foundation

1. GitHub authentication
2. User profile storage
3. Repository import
4. Contribution calendar import
5. Normalization service
6. Deterministic random generator
7. Repository scoring
8. District placement
9. Basic isometric renderer
10. Camera pan and zoom
11. Selection and hit testing
12. Inspect panel
13. City snapshot persistence
14. Privacy-safe public snapshot
15. Error handling

### P1 — Product quality

16. Initial generation progress UI
17. City reveal animation
18. Repository exclusion
19. Language legend
20. Active/quiet district styles
21. Release landmark
22. Monthly timeline
23. Public city URL
24. Open Graph image
25. Responsive layout
26. Reduced-motion mode
27. Cached public rendering
28. Manual synchronization
29. Rate-limit display
30. Delete-account flow

### P2 — Retention

31. Weekly city bulletin
32. City revision history
33. New-construction notification
34. Achievement system
35. Theme unlocks
36. Day/night mode
37. Weather states
38. City XP
39. Featured districts
40. City title customization
41. Share studio
42. Year recap

### P3 — Rich simulation

43. Vehicles
44. Residents
45. Transit lines
46. Parks from rest periods
47. Construction cranes
48. Release fireworks
49. Dynamic windows
50. Ambient audio
51. Seasonal themes
52. District status transitions
53. Project relationship roads
54. Collaboration buildings
55. Documentation libraries
56. CI utility buildings

### P4 — Social

57. Visit public city
58. City reactions
59. Friend train route
60. City postcards
61. Compare two public cities
62. Featured city gallery
63. README embed
64. Profile badge
65. City passport

### P5 — Advanced

66. GitHub App installation
67. Webhook updates
68. Organization city
69. Team districts
70. Animated MP4 export
71. Full history playback
72. 3D skyline mode
73. VR exploration experiment
74. Procedural music
75. Open-source asset marketplace

### Additional feature ideas

76. Search a repository by name
77. Filter by language
78. Filter by year
79. Heat-map overlay
80. Collaboration overlay
81. Release-only mode
82. “What changed?” diff mode
83. Before/after screenshot
84. Personal annotations on milestones
85. Pin a favorite building
86. Rename privacy-safe districts
87. Generate portfolio text from city history
88. Export city data as JSON
89. Import a saved city fixture
90. Developer archetype summary
91. City map poster
92. Weekly email image
93. Public API for city cards
94. Browser wallpaper mode
95. Desktop screensaver mode
96. Stream overlay
97. Conference badge QR city
98. Hackathon temporary district
99. Graduation city snapshot
100. Career-era archives

---

## 46. Possible Monetization

The core city should remain useful for free.

### Free

- one city
- public GitHub data
- standard theme
- monthly sync
- public profile
- basic share card

### Pro

- more themes
- private contribution totals
- faster synchronization
- advanced timeline
- annual video export
- high-resolution posters
- custom domain
- hidden branding
- advanced profile analytics

### Team or organization

- organization city
- team districts
- historical engineering timeline
- branded exports
- private internal sharing

### Cosmetic marketplace

Later possibility:

- creator-made themes
- landmark packs
- terrain packs
- camera paths

Avoid selling progression advantages. Monetize presentation, customization, exports, and team features.

---

## 47. Launch and Growth Strategy

### 47.1 Build in public

Share development milestones:

- first generated road
- first real GitHub city
- before/after screenshots
- deterministic generation demo
- timeline growth video

### 47.2 Launch assets

Prepare:

- 20-second hero video
- three example cities with different profiles
- architecture diagram
- privacy explanation
- public demo mode
- Product Hunt or developer-community post
- GitHub repository if open source

### 47.3 Viral loop

1. User generates city.
2. User creates a share card.
3. Visitor opens public city.
4. Visitor clicks “Build your city.”
5. Visitor signs in and generates their own version.

### 47.4 Community challenges

Healthy challenge examples:

- show your oldest district
- show your most unusual skyline
- city before and after a hackathon
- annual city recap

### 47.5 Portfolio distribution

- personal portfolio embed
- GitHub profile README badge
- LinkedIn project post
- developer Discord communities
- university programming groups

---

## 48. Risks and Mitigations

### Risk: It rewards contribution spam

Mitigation:

- capped daily points
- unique-day and active-month signals
- diversified activity weighting
- no global contribution leaderboard

### Risk: Cities look too similar

Mitigation:

- terrain archetypes
- repository graph shape
- language architecture
- district status
- landmark variation
- stable seeded decoration

### Risk: Cities become unreadable for large accounts

Mitigation:

- top-repository districts
- grouped experiment quarter
- level of detail
- search and filters
- district clustering

### Risk: GitHub API limits

Mitigation:

- GraphQL field discipline
- caching
- incremental synchronization
- webhooks
- backoff
- saved cursors

### Risk: Private data leaks

Mitigation:

- privacy-safe public snapshot layer
- opt-in private totals
- automated public-payload tests
- no private names by default

### Risk: Asset creation becomes expensive

Mitigation:

- small modular asset kit
- palette swaps
- upgrade levels built from shared components
- procedural props
- community asset contributions later

### Risk: 3D performance blocks progress

Mitigation:

- start with isometric 2.5D
- separate domain model from renderer
- add 3D only after the data system works

### Risk: The city feels decorative but meaningless

Mitigation:

- inspect explanations
- explicit legend
- timeline
- meaningful district metrics
- “why this exists” metadata

### Risk: Inactivity creates guilt

Mitigation:

- peaceful weather and parks
- no decay of earned structures
- celebrate return rather than punish absence
- avoid streak-first messaging

---

## 49. Naming and Branding Ideas

### Direct names

- GitHub City
- Commit City
- Repo City
- Code City
- Dev City
- Contribution City

### More brandable names

- Commitopia
- RepoRealm
- Devscape
- Codeborough
- Stacktown
- Buildhaven
- Branchland
- Mergeville
- Source City
- Gitropolis
- Commitropolis
- CodeAtlas
- DevDistrict
- Skyline.dev
- City of Code

### More premium names

- Foundry
- Borough
- Atlas of Work
- Built in Public
- The Developer Map
- Sourceworld
- Construct

### Suggested final naming direction

For a portfolio or open-source MVP, **GitHub City** is instantly understandable. For a commercial product, consider **Devscape**, **Commitopia**, or **CodeAtlas** after checking domain and trademark availability.

### Taglines

- Watch your code become a world.
- Every repository leaves a place behind.
- Build software. Grow a city.
- Your developer history, made visible.
- A living map of everything you build.
- From commits to city blocks.
- Your work has a skyline.

---

## 50. Landing Page Copy

### Hero

**Your code has been building a city.**

Connect GitHub and transform your repositories, contributions, pull requests, and releases into a living city that grows with your developer journey.

Primary CTA:

> Build my city

Secondary CTA:

> Explore a demo

### How it works

#### Repositories become districts

Every project receives a neighborhood shaped by its language, age, activity, and milestones.

#### Contributions drive construction

Meaningful activity adds buildings, upgrades infrastructure, and brings the streets to life.

#### Your history becomes explorable

Travel through time, revisit major releases, and watch years of development grow in seconds.

### Privacy section

**Your source code stays on GitHub.**

GitHub City uses selected account and contribution metadata to generate your city. Private details remain hidden unless you explicitly choose otherwise.

### Closing CTA

**See what you have been building all along.**

> Generate your GitHub City

---

## 51. Demo Script

A strong 60–90 second demo:

1. Open the landing page with an animated city.
2. Click “Build my city.”
3. Show GitHub authorization and privacy choice.
4. Display the city-generation progress messages.
5. Reveal the complete city with a camera pan.
6. Click the largest district and explain that it maps to a major repository.
7. Click a release landmark.
8. Open the timeline and scrub back one year.
9. Play the city's growth animation.
10. Generate a share card.
11. End on the public profile URL.

Suggested narration:

> GitHub tells you how much you contributed. GitHub City shows you what that history feels like. Every repository becomes a district, releases become landmarks, and years of development become a place you can explore.

---

## 52. Portfolio and Interview Value

This project can demonstrate much more than UI design.

### Technical talking points

- designed a deterministic procedural-generation engine
- normalized uneven third-party activity data
- built a GraphQL import and pagination pipeline
- handled API rate limits and incremental synchronization
- separated raw data, normalized metrics, and render state
- designed privacy-safe handling for private contributions
- optimized a WebGL or canvas scene
- implemented city revision history and timeline playback
- created a public sharing pipeline

### Product talking points

- avoided rewarding commit spam
- designed gamification around healthy behavior
- made complex analytics understandable through metaphor
- balanced personalization, privacy, and shareability
- scoped a 2.5D MVP instead of overbuilding 3D

### Interview story structure

1. **Problem:** GitHub history is useful but visually flat.
2. **Insight:** Spatial metaphors make long-term activity memorable.
3. **Constraint:** Raw contributions are uneven and easy to game.
4. **Decision:** Normalize activity and generate deterministic districts.
5. **Tradeoff:** Chose isometric 2.5D over 3D for quality and performance.
6. **Result:** A shareable city that also functions as an explorable development history.

---

## 53. Future Expansion Ideas

### 53.1 Organization city

- repositories as districts
- teams as boroughs
- shared infrastructure
- releases as city-wide events
- onboarding and project history visualization

### 53.2 Open-source world map

Public projects become cities in a shared world. Dependency links form roads or shipping routes.

### 53.3 Package ecosystem map

npm, PyPI, crates.io, or Maven packages become trade networks.

### 53.4 Career chapters

Separate city eras:

- student years
- first internship
- first job
- open-source era
- startup era

### 53.5 AI city guide

An optional assistant can answer:

- “Which district grew most this year?”
- “When did I start using Rust?”
- “Show projects I abandoned after one month.”
- “Create a portfolio summary from my three strongest districts.”

The AI should operate on normalized metadata, not private source code.

### 53.6 Physical products

- printed city poster
- acrylic city map
- desk mat
- annual developer passport

### 53.7 IDE integration

A small extension can show the building or district currently affected by the active repository.

### 53.8 Live wallpaper

The user's city changes lighting, traffic, and construction based on recent activity.

### 53.9 Conference mode

Attendees scan a QR code to visit each other's cities.

### 53.10 Education mode

A course cohort becomes a world of student cities, emphasizing milestones and reflection rather than rankings.

---

## 54. Suggested Repository Structure

```text
github-city/
├─ apps/
│  ├─ web/
│  │  ├─ app/
│  │  ├─ components/
│  │  ├─ features/
│  │  │  ├─ auth/
│  │  │  ├─ city-explorer/
│  │  │  ├─ onboarding/
│  │  │  ├─ profile/
│  │  │  ├─ settings/
│  │  │  ├─ share-studio/
│  │  │  └─ timeline/
│  │  ├─ lib/
│  │  └─ public/
│  └─ worker/
│     ├─ jobs/
│     ├─ github/
│     └─ city-generation/
├─ packages/
│  ├─ city-domain/
│  │  ├─ src/models/
│  │  ├─ src/scoring/
│  │  ├─ src/normalization/
│  │  └─ src/privacy/
│  ├─ city-generator/
│  │  ├─ src/layout/
│  │  ├─ src/districts/
│  │  ├─ src/buildings/
│  │  ├─ src/roads/
│  │  ├─ src/environment/
│  │  └─ src/validation/
│  ├─ city-renderer/
│  │  ├─ src/camera/
│  │  ├─ src/layers/
│  │  ├─ src/assets/
│  │  ├─ src/input/
│  │  └─ src/performance/
│  ├─ github-client/
│  │  ├─ src/graphql/
│  │  ├─ src/rest/
│  │  ├─ src/webhooks/
│  │  └─ src/rate-limit/
│  ├─ database/
│  ├─ ui/
│  ├─ config/
│  └─ test-fixtures/
├─ supabase/
│  ├─ migrations/
│  ├─ functions/
│  └─ seed.sql
├─ docs/
│  ├─ product.md
│  ├─ architecture.md
│  ├─ city-generation.md
│  ├─ privacy.md
│  └─ asset-guide.md
├─ scripts/
├─ tests/
└─ README.md
```

### Architectural boundary recommendation

The `city-generator` package should not import React, PixiJS, or Three.js. It should accept normalized data and return serializable city JSON. This allows:

- unit testing
- server-side generation
- future renderer replacement
- static share-image rendering
- CLI generation

---

## 55. Environment Variables

```bash
# Application
NEXT_PUBLIC_APP_URL=
APP_ENCRYPTION_KEY=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# GitHub OAuth
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Optional GitHub App
GITHUB_APP_ID=
GITHUB_APP_PRIVATE_KEY=
GITHUB_WEBHOOK_SECRET=
GITHUB_APP_CLIENT_ID=
GITHUB_APP_CLIENT_SECRET=

# Jobs
JOB_SIGNING_SECRET=
CRON_SECRET=

# Storage / rendering
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=

# Observability
SENTRY_DSN=
```

Never expose secrets through `NEXT_PUBLIC_` variables.

---

## 56. Definition of Done

The MVP is done when:

- a new user can connect GitHub successfully
- requested permissions are clearly explained
- the app imports public account activity
- the app generates a deterministic city
- refreshing preserves the same layout
- repositories appear as recognizable districts
- users can inspect why objects exist
- the city works on desktop and mobile
- private data is absent from public payloads by default
- users can publish or unpublish a city
- users can generate a share image
- synchronization failures preserve the last working city
- users can disconnect GitHub and delete their data
- core generation logic has deterministic tests
- public city pages are cached and load quickly

---

## 57. Recommended First Build Order

Do not begin with OAuth, a giant asset library, or full 3D. Prove the city first.

### Step 1: Create three JSON fixtures

Create profiles representing:

1. one large long-running repository
2. many small student projects
3. a collaborative open-source developer

### Step 2: Build normalization functions

Convert each fixture into repository scores and activity intensity.

### Step 3: Build deterministic layout

- seed utility
- district anchors
- district footprints
- stable building plots

### Step 4: Render simple shapes

Use colored isometric blocks before creating art assets.

### Step 5: Add inspect explanations

Every generated object must include its source reason.

### Step 6: Test whether the three cities feel meaningfully different

If they do not, improve the mapping before adding more UI.

### Step 7: Add GitHub integration

Replace fixtures with real imported and normalized data.

### Step 8: Create a small polished asset kit

Only after the generator produces good layouts.

### Step 9: Add onboarding and reveal

Make first use emotionally satisfying.

### Step 10: Add public sharing

The project becomes naturally distributable once cities can be shared.

### The smallest impressive prototype

A strong first prototype can contain only:

- a text field for GitHub username
- public repository fetch
- 6 generated districts
- simple isometric buildings
- repository labels
- click-to-inspect
- downloadable screenshot

That is enough to validate the core idea before building authentication and long-term synchronization.

---

## 58. Sources and Official Documentation

Implementation details should always be checked against the current GitHub documentation.

- GitHub GraphQL API reference: https://docs.github.com/en/graphql/reference
- GitHub GraphQL rate and query limits: https://docs.github.com/en/graphql/overview/rate-limits-and-query-limits-for-the-graphql-api
- GitHub REST API rate limits: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- GitHub OAuth app scopes: https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps
- About creating GitHub Apps: https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/about-creating-github-apps
- GitHub webhook events and payloads: https://docs.github.com/en/webhooks/webhook-events-and-payloads
- GitHub REST events endpoints: https://docs.github.com/en/rest/activity/events

---

# Final Recommendation

Build GitHub City first as a **deterministic isometric visualization product**, not as a full city-building game.

The first version should answer three questions exceptionally well:

1. **What projects shaped this developer's history?**
2. **How did those projects grow over time?**
3. **Can the result be shared as something beautiful and personal?**

The highest-risk part is not authentication or rendering. It is the mapping from uneven GitHub activity to a city that feels meaningful, fair, and visually distinct. Prototype that mapping with fixtures first. Once the city generator works, GitHub synchronization, achievements, themes, social features, and even a future 3D renderer can grow around a stable core.


---

## 59. MVP User Stories and Acceptance Criteria

### Story 1 — Connect GitHub

**As a developer, I want to connect my GitHub account so the application can generate a city from my activity.**

Acceptance criteria:

- The user can start authentication from the landing page.
- The application validates the OAuth state value.
- The application requests only documented, necessary permissions.
- The permission screen explains what is and is not accessed.
- A failed or cancelled connection returns the user to a recoverable state.
- Access tokens never appear in browser storage or client-visible responses.

### Story 2 — Choose privacy level

**As a developer, I want to control how private activity is represented so I can safely use and share my city.**

Acceptance criteria:

- The user can choose public activity only.
- The user can keep the entire city private.
- Private repository names and URLs are never included in public snapshots by default.
- The user can preview the exact public version before publishing.
- Changing privacy settings regenerates the public snapshot.

### Story 3 — Generate the first city

**As a new user, I want to see my development history transformed into a city so I immediately understand the product's value.**

Acceptance criteria:

- The application displays progress through understandable generation stages.
- A successful generation creates a persisted city snapshot.
- The city uses a stable seed and generator version.
- Re-running generation with unchanged inputs produces the same layout.
- The last valid city remains available if a later generation fails.

### Story 4 — Recognize repositories as districts

**As a user, I want my important repositories to appear as distinct districts so the city reflects my actual work.**

Acceptance criteria:

- Important repositories receive their own districts.
- Small repositories are grouped according to documented rules.
- District size is based on normalized metrics rather than raw commit count alone.
- Each district has a visible language or architecture identity.
- The user can exclude a repository and regenerate the city.

### Story 5 — Understand generated objects

**As a user, I want to know why each building exists so the city feels trustworthy rather than random.**

Acceptance criteria:

- Hovering or tapping shows a concise object summary.
- Selecting an object opens an inspect panel.
- The panel contains a “Why this exists” explanation.
- The panel identifies the activity category and relevant time range.
- Private source details are filtered according to privacy rules.

### Story 6 — Explore the city

**As a user, I want smooth navigation so I can inspect the city without fighting the interface.**

Acceptance criteria:

- Desktop users can pan and zoom.
- Touch users can pan and pinch to zoom.
- A home control frames the full city.
- Selecting a district can focus the camera without excessive motion.
- Reduced-motion mode replaces cinematic camera movement with immediate transitions.

### Story 7 — Travel through time

**As a user, I want to view earlier city states so I can understand how my developer journey changed.**

Acceptance criteria:

- The user can select a month within the supported history window.
- The city displays the correct saved or reconstructed state.
- Major milestones appear on the timeline.
- Returning to “Now” restores the latest revision.
- Timeline state can be shared through a stable URL only when privacy allows it.

### Story 8 — Synchronize new activity

**As a returning user, I want recent GitHub activity to update the city so it remains alive.**

Acceptance criteria:

- The application performs an incremental sync rather than repeating the entire import when possible.
- Duplicate GitHub records do not create duplicate city objects.
- The user can see the last successful synchronization time.
- Rate-limit failures show the reset time when available.
- The sync job can retry safely.

### Story 9 — Publish a city

**As a user, I want a public city URL so I can include the project in my portfolio.**

Acceptance criteria:

- Public publishing is opt-in.
- The user chooses or confirms a unique slug.
- The public endpoint serves only filtered public data.
- The page includes useful metadata and an Open Graph image.
- Unpublishing makes the public profile inaccessible without deleting the private city.

### Story 10 — Generate a share card

**As a user, I want to generate a polished image so I can share my city on social media.**

Acceptance criteria:

- The user can select at least one supported aspect ratio.
- The generated image uses a deterministic camera composition.
- The image contains no hidden private labels.
- The export works without requiring the city renderer to remain open.
- The image contains a small product attribution in the free version.

### Story 11 — Use the product accessibly

**As a keyboard or screen-reader user, I want a non-canvas representation so I can understand and navigate my city.**

Acceptance criteria:

- Districts are available in a semantic list view.
- Each district includes a meaningful accessible description.
- Core actions are keyboard accessible.
- Focus is visible and managed correctly when drawers open.
- Information is not communicated by color alone.

### Story 12 — Delete data

**As a user, I want to remove my account and imported GitHub data so I retain control over my information.**

Acceptance criteria:

- The delete flow explains what will be removed.
- Revocable GitHub credentials are invalidated or disconnected where supported.
- Database records and generated assets are queued for deletion.
- Public links stop working immediately.
- The application confirms completion without retaining sensitive imported payloads.

### Technical acceptance criteria for the generator

- All random choices use a seeded random generator.
- Generation never calls `Math.random()` directly.
- Every city object has a stable object key.
- Every object either has a source explanation or is marked purely decorative.
- Generator input and output are validated by schemas.
- The output is serializable JSON.
- The generator has no dependency on React or a rendering library.
- Fixed input fixtures produce stable snapshot hashes.
- Critical object collisions cause generation failure rather than silent corruption.
- A new generator version never silently rearranges existing published cities.

### Technical acceptance criteria for public privacy

A public city payload must not include:

- access tokens
- refresh tokens
- GitHub installation secrets
- private repository names
- private repository URLs
- private issue or pull-request titles
- raw webhook payloads
- private commit messages
- unfiltered GitHub API responses
- internal database identifiers when a public opaque identifier can be used

---

## 60. Master Vibe-Coding Implementation Prompt

The following prompt can be given to Codex, OpenCode, Claude Code, or another coding agent. It intentionally focuses on a local-data prototype first so the core city-generation idea is proven before authentication and API complexity are added.

```text
You are a senior full-stack engineer, product designer, and procedural-generation engineer. Build a polished MVP named “GitHub City”: an application that turns a developer's GitHub activity into a deterministic isometric city.

Read the product specification in this Markdown file before making implementation decisions. Treat it as the primary product source, but keep the first build tightly scoped.

CORE PRODUCT IDEA
- One GitHub user owns one city.
- Important repositories become districts.
- Aggregated contribution activity creates and upgrades buildings.
- Pull requests, reviews, issues, and releases use distinct building or landmark archetypes.
- Programming languages influence district architecture and accent materials.
- Recent activity changes lights, traffic, and atmosphere without destroying historical progress.
- Every generated object must explain which metric or activity caused it to exist.
- The same input, theme, and generator version must always create exactly the same city.

IMPORTANT PRODUCT RULES
- Do not create one building per commit.
- Do not reward commit spam.
- Use capped and normalized activity values.
- Do not punish inactivity; quiet periods should only alter atmosphere.
- Do not expose private repository details.
- Do not begin with a fully navigable 3D world.
- Do not couple city-generation logic to React or the renderer.
- Do not use Math.random() inside generation code.

TECH STACK
- Next.js with App Router
- TypeScript in strict mode
- Tailwind CSS
- PixiJS for the isometric renderer
- Zustand for camera and selection state
- Zod for runtime schemas
- Vitest for unit and deterministic snapshot tests
- Playwright for basic end-to-end tests
- Use local fixture JSON in the first milestone; do not implement GitHub OAuth until the fixture-generated experience is strong.

VISUAL DIRECTION
- Clean isometric 2.5D city with restrained pixel-art influence.
- Dark charcoal or soft neutral background.
- Muted buildings with language-based accent colors.
- Crisp typography and minimal glass panels.
- Subtle animated lights and vehicles only after the static experience works.
- Avoid excessive neon, gradients, bloom, and generic space aesthetics.
- The city must remain readable as a portfolio project, not only as a game.

FIRST MILESTONE: LOCAL PROCEDURAL PROTOTYPE
Build a complete local prototype using three fixture developer profiles:
1. A developer with one dominant long-running repository.
2. A student with many small projects in several languages.
3. An open-source contributor with reviews, pull requests, releases, and collaborators.

The application must include:
- A landing/demo selection screen.
- A full-screen isometric city view.
- Deterministic district placement.
- One district for each important repository.
- Grouped “Experiments” district for small repositories.
- At least six object archetypes: house, workshop, factory, library, collaboration hall, and release tower.
- Three building levels where relevant.
- Roads connecting district anchors.
- Parks or open areas to prevent visual crowding.
- Pan, zoom, focus, and reset-camera controls.
- Hover and click selection.
- A right-side inspect drawer on desktop and bottom sheet on mobile.
- A “Why this exists” explanation for every non-decorative object.
- Repository search.
- Language legend.
- A basic monthly timeline using fixture snapshots.
- A reduced-motion setting.
- A button that exports or captures a shareable city image.

ARCHITECTURE
Create separate packages or clear modules for:
1. city-domain — schemas and domain types
2. city-normalization — raw fixture data to normalized metrics
3. city-generator — deterministic serializable city snapshot generation
4. city-renderer — PixiJS rendering and interaction
5. web-ui — Next.js routes, panels, settings, and demo flow

The city generator must accept a typed input and return a serializable CitySnapshot. The generator must not import React, DOM APIs, PixiJS, or Next.js.

DATA MODEL
Include types for:
- DeveloperProfile
- RepositoryInput
- RepositoryMetrics
- NormalizedContribution
- CityGenerationInput
- CitySnapshot
- CityDistrict
- CityObject
- TimelineEvent
- GeneratorVersion

Each generated object must have:
- stable id or key
- object type
- archetype
- level
- grid position
- rotation
- district id when applicable
- source explanation
- decorative flag
- serializable properties

DETERMINISTIC GENERATION
- Create a seeded PRNG utility.
- Seed the city from developer ID, theme ID, and generator version.
- Seed districts from city seed and repository ID.
- Seed buildings from district seed, source type, and stable index.
- Preserve stable district anchors.
- Use deterministic fallback placement when a preferred plot is occupied.
- Include collision validation.
- Write tests proving identical inputs produce identical snapshot hashes.

NORMALIZATION
Implement explicit, documented formulas with caps and diminishing returns.
- Cap commit contribution points per day.
- Use unique active days, active weeks, and active months.
- Weight merged pull requests and releases more than raw commits.
- Use logarithmic scaling for stars and forks.
- Use a diversified contribution bonus with a cap.
- Keep historical building existence permanent.
- Use recency only for current lights, traffic, weather, and district status.

LAYOUT
Use an isometric logical grid.
- Rank repositories by normalized score.
- Place the largest district near the center.
- Place other districts radially with deterministic spacing.
- Reserve expansion space around every district.
- Route roads between district anchors using a simple deterministic algorithm.
- Ensure labels and landmarks do not overlap critically.
- Group low-score repositories into an Experiments district.

RENDERING
- Render sprites or clean placeholder vector/isometric blocks from a small asset manifest.
- Do not render each building as a React component.
- Use texture atlases or shared textures where possible.
- Implement off-screen culling.
- Keep camera state separate from snapshot data.
- Sort objects correctly for isometric depth.
- Add a debug overlay that can show grid coordinates, district bounds, object keys, and collision boxes.

UX
Main route behavior:
- `/` presents the product and fixture demos.
- `/city/[fixture]` opens an interactive city.
- The city view includes a minimal top bar, city status panel, renderer, bottom timeline, and inspect drawer.
- Clicking a district focuses it.
- Clicking a building opens its explanation.
- Timeline selection changes to a deterministic historical snapshot.
- The interface must work on desktop and mobile.
- Provide useful empty and error states.

ACCESSIBILITY
- Add a semantic list view of districts and generated objects.
- Add keyboard navigation for core actions.
- Provide visible focus states.
- Do not rely only on color to identify programming languages.
- Support prefers-reduced-motion.

TESTING
Add tests for:
- normalization caps
- repository scoring
- seeded random output
- deterministic city snapshot hash
- district placement within bounds
- collision prevention
- public-data privacy filtering
- isometric coordinate conversion
- timeline snapshot selection

Add one Playwright flow that:
1. opens the landing page
2. selects a fixture
3. opens the city
4. selects a district
5. inspects a building
6. changes the timeline month
7. returns to the latest state

DELIVERY STANDARD
- Produce production-quality code, not a single giant prototype component.
- Keep modules small and named by responsibility.
- Include comments only where algorithms are non-obvious.
- Avoid `any`.
- Avoid placeholder TODOs in core flows.
- Include a clear README with setup, scripts, architecture, fixture format, generation rules, and future GitHub integration plan.
- Include a short `docs/city-generation.md` explaining seeds, scoring, placement, and stability guarantees.
- Run lint, type-check, unit tests, and the production build before considering the milestone complete.

IMPLEMENTATION ORDER
1. Inspect the existing repository and preserve useful conventions.
2. Create domain schemas and fixture data.
3. Implement normalization and tests.
4. Implement seeded generation and tests.
5. Render simple isometric blocks before creating detailed assets.
6. Add camera and object selection.
7. Add inspect explanations and list view.
8. Add timeline fixtures.
9. Add responsive UI and reduced motion.
10. Add image export.
11. Polish visual design.
12. Run all checks and document the result.

Do not implement GitHub OAuth in the first milestone. At completion, provide:
- a concise summary of what was built
- the major architecture decisions
- exact commands to run the project
- test/build results
- known limitations
- the recommended next milestone for real GitHub GraphQL integration
```

### Recommended second coding-agent prompt

After the local fixture prototype is polished, the next prompt should focus only on replacing fixture input with a secure GitHub import pipeline. It should not redesign the renderer or generator unless real data reveals a specific problem.

Key second-milestone goals:

- GitHub authentication
- minimal permissions
- GraphQL pagination
- one-year initial history
- API rate-limit handling
- raw-to-normalized import adapters
- persisted city snapshots
- privacy-safe public snapshots
- incremental synchronization
- clear disconnect and deletion controls

---
