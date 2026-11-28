---
name: catwall-builder
description: Builds and maintains the CATWALL construction and interiors website for Nepal (Next.js, Prisma, admin CMS, cost calculator, enquiry system). Use when working in the catwall-web project, when asked about CATWALL pages, projects, pricing calculator, enquiries, blog, admin, design system or phased build progress.
---

# CATWALL Builder

## When to use this skill
Use for any task in the catwall-web repository. Always read docs/01-requirements.md and docs/PROGRESS.md before starting work.

## Operating procedure
1. Read docs/PROGRESS.md to find the current phase. Do only that phase.
2. Read the matching spec in docs/ (for example docs/06-calculator-spec.md for calculator work) before writing code.
3. Write a short plan (max 10 bullets) listing files you will create or change. Then implement.
4. Make small, focused changes. Keep files under about 250 lines; split components when larger.
5. Run in order: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`. Fix failures before continuing. If a command is missing, add the script.
6. Update docs/PROGRESS.md with: phase, files changed, checks run, open issues.
7. Stop and report. Do not start the next phase until the user says "Proceed to next phase".

## Non-negotiable rules
- **No invented facts.** Do not write years of experience, project counts, awards, certifications, client names, testimonials, team size or prices. Use `[PLACEHOLDER]` and add the item to docs/PLACEHOLDERS.md.
- **Pricing is server-side only.** Rates, tiers, charges and spread come from the database. Never import rates into client components. Never hardcode numbers in components. All estimates are computed in `POST /api/estimate` via `src/lib/pricing/`.
- **Unconfigured pricing fails safe.** A zero-rate or disabled category shows "Estimate unavailable, please request a quotation".
- **Five primary nav items only:** Home, About, Services, Projects, Contact. Blog lives at /insights and is linked from footer, homepage and related content.
- **Security:** validate every input with Zod on the server; hash passwords; protect /admin and admin APIs in middleware and again inside each handler; sanitise rich text; check upload MIME and extension, cap size, rename files randomly; rate limit public forms; never commit secrets.
- **Never lose an enquiry:** save to the database first, then send email. Email failure is logged, not fatal.

## Design rules
- Palette: #FFFFFF, #000000, #F7F7F5, #777777 (use #666666 for small body text), #E7E7E7. Use Tailwind theme tokens, never raw hex in components.
- Fonts: Josefin Sans headings (300 to 500), Montserrat body. Wide letter-spacing on small uppercase labels.
- Corners 0 to 2px. 1px hairline borders. Large whitespace. Image-led layouts.
- Do not use gradients, glassmorphism, floating cards, large rounded containers, 3D graphics, emoji, or stock illustrations.
- Motion: fade and slide-up reveals once, 400 to 600ms; always honour `prefers-reduced-motion`.

## Component recipes

**Hero carousel:** 4000ms interval; fade transition; pause/play button; pause on hover and focus; arrows and dots; `aria-roledescription="carousel"` and live region off while autoplaying; no autoplay under reduced motion; only first image priority.

**Calculator:** one typed state object; steps are separate components; extras defined from `CalculatorField` rows; result panel lists service, area, spec, basis, range, additional costs, assumptions, exclusions and the disclaimer; handoff URL `/contact?from=calculator&ref=<estimateId>`.

**Enquiry form:** schema in `src/lib/validation/enquiry.ts` shared by client and server; Nepal phone regex mobile `^9[78]\d{8}$`; honeypot field `website`; minimum time-to-submit 3 seconds; rate limit 5 per hour per IP.

**Admin lists:** table with search, filter, pagination; empty state; confirm before delete; publish toggle; audit log entry for create, update, delete.

**WhatsApp button:** fixed right, bottom offset respects mobile safe area and sticky bars; link built from settings; hidden in /admin.

## Formatting numbers and dates
Use `Intl.NumberFormat('en-NP', { style: 'currency', currency: 'NPR', maximumFractionDigits: 0 })`.
Dates with `en-NP` locale. Area shown with its unit.

## Definition of done for any task
- Lint, typecheck, tests and build pass.
- Works at 375, 768 and 1280 px.
- Keyboard operable with visible focus.
- Alt text and metadata present.
- No console errors.
- No invented content.
- PROGRESS.md updated.

## Output format when finishing a task
1. Files created or changed
2. Commands run and results
3. Acceptance checks: pass or fail
4. Blockers or items needed from the client

## Governance and feature gate (mandatory)

### Files you must maintain
- `PRD.md`: the consolidated spec. Change only when the user approves a scope change; log the change in its change log.
- `FEATURES.md`: the registry. Update the Status, Required files, Check and Evidence columns as you work.
- `PROGRESS.md`: completed, in-progress and remaining work, blockers, known issues. Update after every task.
- `DOCUMENTATION.md`: append-only activity log. Add an entry after every task using the entry format in the file.

### Commands
- `npm run feature:next` shows the next feature to work on.
- `npm run feature:gate -- F-0XX` must pass before you write feature code.
- `npm run feature:verify -- F-0XX` runs the feature's check.
- `npm run feature:check` validates the whole registry (run before ending every task).

### Task loop
Orient, Define checks, Gate, Implement, Verify, Record, Document, Checkpoint (git commit), Stop or continue within the phase.

### Evidence format
In the Evidence column write: `YYYY-MM-DD: <command> passed, <short result>`. Example: `2026-12-02: npm run test -- tests/unit/pricing.test.ts passed, 9 tests`.

### Reporting rule
Never say a feature is complete unless FEATURES.md shows Verified with evidence. If a check cannot run (missing environment variable, service or credential), set the status back to In-Progress, log a blocker in PROGRESS.md and tell the user exactly what is needed.

### Quality bar for design and data
Follow Part D7 of the requirements: design review checklist per page, server-side typed data functions in `src/lib/data/`, published-only public data, designed empty, loading and error states.

### Resuming after a break or quota reset
Read `.agent/rules/catwall-rules.md`, `PROGRESS.md`, run `npm run feature:next`, read that feature's row and spec, then continue the task loop. Do not rely on chat memory.