# CATWALL Activity Documentation

## Entry format (copy for each activity)

### [YYYY-MM-DD HH:MM] Phase <n> | F-0XX | <short title>
- Action: what was done and why
- Files created or changed: list
- Commands run: list with pass or fail
- Decisions: choice made and the reason (and alternatives rejected)
- Problems and fixes: what failed and how it was solved
- Checks: feature:gate / feature:verify / lint / typecheck / build results
- Status change: from -> to
- Follow-ups: items for next task

## Setup log

### [2026-11-23 14:55] Phase 0 | Initial Setup | Governance, Rules, and Project Specifications
- Action: Initialized project governance, rules, feature checker script, feature registry, progress tracker, and comprehensive specifications for the CATWALL construction and interiors platform.
- Files created or changed:
  - `.agent/rules/catwall-rules.md`
  - `.agent/skills/catwall-builder/SKILL.md`
  - `scripts/feature-check.mjs`
  - `FEATURES.md`
  - `PROGRESS.md`
  - `DOCUMENTATION.md`
  - `PRD.md`
  - `docs/01-requirements.md`
  - `docs/02-architecture.md`
  - `docs/03-data-model.md`
  - `docs/04-routes-and-pages.md`
  - `docs/05-design-system.md`
  - `docs/06-calculator-spec.md`
  - `docs/07-enquiry-spec.md`
  - `docs/08-admin-spec.md`
  - `docs/09-seo-performance-a11y.md`
  - `docs/10-test-plan.md`
  - `docs/PLACEHOLDERS.md`
  - `src/content/copy.ts`
- Commands run:
  - `node scripts/feature-check.mjs` (passed)
- Decisions: Established strict phase-gated execution with feature checker. Pricing logic strictly server-side with zero-rate fail-safe; qualitative-only copy deck marked with [DRAFT COPY] and [PLACEHOLDER]; design system strictly limited to architectural elegance without glassmorphism or gradients.
- Problems and fixes: None.
- Checks: `feature:check` validated 39 features planned across 10 implementation phases.
- Status change: Phase 0 In Progress -> Complete
- Follow-ups: Await user approval "Proceed to next phase" before initiating Phase 1.

### [2026-11-23 15:52] Phase 1 | F-001 | Design tokens and fonts
- Action: Configured Tailwind design tokens, typography, local font loading for Josefin Sans & Montserrat, and base styles.
- Files created or changed:
  - `tailwind.config.ts`
  - `src/app/globals.css`
  - `src/app/layout.tsx`
  - `src/app/(public)/page.tsx`
  - `public/fonts/*`
- Commands run:
  - `npm run feature:gate -- F-001` (passed)
  - `npm run feature:verify -- F-001` (passed)
- Decisions: Downloaded Google Fonts locally to `public/fonts` and loaded via `next/font/local` to guarantee offline reproducibility in isolated sandbox builds without network fetches.
- Problems and fixes: Network failure on Google fonts CDN in sandbox resolved via local font caching.
- Checks: `npm run build` compiled 4/4 pages successfully.
- Status change: Planned -> Verified
- Follow-ups: Proceed to F-002 (Header and five-item navigation).

### [2026-11-24 16:17] Phase 1 | F-002 | Header and five-item navigation
- Action: Implemented accessible sticky Header with exactly five navigation items, mobile drawer with keyboard focus lock, brand lockup, SkipLink, and Playwright verification.
- Files created or changed:
  - `src/components/layout/Header.tsx`
  - `src/components/layout/SkipLink.tsx`
  - `src/app/layout.tsx`
  - `tests/e2e/nav.spec.ts`
  - `playwright.config.ts`
- Commands run:
  - `npm run feature:gate -- F-002` (passed)
  - `npm run feature:verify -- F-002` (passed, 2/2 tests passed in 7.9s)
- Decisions: Enforced architectural styling with 1px border, Josefin Sans wide-tracked brand lockup, exact five primary items (Home, About, Services, Projects, Contact), and verified exclusion of /insights from primary navigation.
- Problems and fixes: Installed missing Playwright Chromium headless shell.
- Checks: E2E Playwright test verified desktop 5-item count, exact labels, lack of /insights in nav, CTA presence, and mobile hamburger drawer toggling.
- Status change: In-Progress -> Verified
- Follow-ups: Proceed to F-003 (Footer with Insights link).

### [2026-11-24 16:20] Phase 1 | F-003 | Footer with Insights link
- Action: Implemented `<Footer />` component with 4-column layout, brand lockup, tagline "Build Your Dreams", primary nav links, resources containing the `/insights` link, legal links, and contact placeholders.
- Files created or changed:
  - `src/components/layout/Footer.tsx`
  - `src/app/layout.tsx`
- Commands run:
  - `npm run feature:gate -- F-003` (passed)
  - `npm run feature:verify -- F-003` (passed)
- Decisions: Anchored the Insights link to Footer navigation per acceptance criteria 4; integrated copy deck and placeholders without invented numbers.
- Checks: `npm run build` compiled 4/4 pages successfully with zero errors.
- Status change: In-Progress -> Verified
- Follow-ups: Proceed to F-004 (WhatsApp button).

### [2026-11-24 16:24] Phase 1 | F-004 | WhatsApp button
- Action: Implemented `<WhatsAppButton />` fixed floating button with +977 Nepal phone normalization, default inquiry message URL encoding, route-based hiding on `/admin`, and Vitest unit tests.
- Files created or changed:
  - `src/lib/nepal/whatsapp.ts`
  - `src/components/layout/WhatsAppButton.tsx`
  - `src/app/layout.tsx`
  - `tests/unit/whatsapp.test.ts`
  - `vitest.config.ts`
- Commands run:
  - `npm run feature:gate -- F-004` (passed)
  - `npm run feature:verify -- F-004` (passed, 5/5 tests passed)
- Decisions: Configured 56px circular floating button respecting safe area offsets; ensured it is completely suppressed across all `/admin/*` routes.
- Checks: Unit test suite validated 10-digit Nepal mobile prefixing, formatted symbols cleanup, URL encoding, and route hide logic.
- Status change: In-Progress -> Verified
- Follow-ups: Proceed to F-005 (404 and error pages).

### [2026-11-24 21:19] Phase 2 | F-006 | Prisma schema and migrations
- Action: Defined complete Prisma schema with all 23 database models spanning Auth, Settings, Services, Projects, Case Studies, Pricing, Enquiries, Nepal Geography, and Audit Logs.
- Files created or changed:
  - `prisma/schema.prisma`
  - `src/lib/db.ts`
- Commands run:
  - `npm run feature:gate -- F-006` (passed)
  - `npm run feature:verify -- F-006` (passed, `npx prisma validate` successful)
  - `npx prisma generate` (Prisma Client v5.22.0 generated)
  - `npx prisma db push` (Synchronized with local SQLite database `dev.db`)
- Decisions: Configured SQLite for local development and established Prisma Client singleton in `src/lib/db.ts`.
- Checks: `npx prisma validate` passed with 0 errors.
- Status change: In-Progress -> Verified
- Follow-ups: Proceed to F-007 (Seed script).

### [2026-11-24 21:24] Phase 2 | F-007 | Seed script
- Action: Implemented idempotent database seed script (`prisma/seed.ts`) populating administrator credentials, global brand settings, 3 hero slides, 5 core services, 4 portfolio categories, 7 blog categories, 77 Nepal districts across 7 provinces, and safe zero-rate pricing matrices.
- Files created or changed:
  - `prisma/seed.ts`
  - `prisma/seed-data/provinces-districts.json`
- Commands run:
  - `npm run feature:gate -- F-007` (passed)
  - `npm run feature:verify -- F-007` (passed, `prisma db seed` executed successfully)
- Decisions: Enforced zero-rate safe fallback with `needsReview: true` for all pricing matrices; seeded complete geography of Nepal for location selectors.
- Checks: Database verification showed successful population of all seed tables.
- Status change: In-Progress -> Verified
- Follow-ups: Proceed to F-008 (Admin auth and route protection).
