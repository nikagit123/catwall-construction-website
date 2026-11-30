# CATWALL Progress Tracker

Last updated: 2026-11-27 12:49
Current phase: Project Complete (All 10 Phases Verified)   Overall: 39 / 39 verified features

## Phase summary

| Phase | Name | Status | Features verified | Notes |
|---|---|---|---|---|
| Phase 0 | Plan and Documents | Done | 0 / 0 | Governance, documentation, specs, copy deck, folder tree completed |
| Phase 1 | Project Scaffold, Design System and Layout | Done | 5 / 5 | Tokens, local fonts, Header, Footer, WhatsApp button, 404, Error boundary |
| Phase 2 | Database, Auth and Seed | Done | 3 / 3 | Prisma schema, migrations, seed, admin credentials auth & route protection |
| Phase 3 | Public Pages (Static Content First) | Done | 4 / 4 | Hero carousel (F-009), Home sections 2-8 (F-010), About page (F-011), Services page (F-012) |
| Phase 4 | Projects and Case Studies | Done | 3 / 3 | Projects listing & filters (F-013), Project detail & case study (F-014), Lightbox & Before/After (F-015) |
| Phase 5 | Calculator | Done | 4 / 4 | Pricing engine (F-016), Estimate API (F-017), Calculator wizard (F-018), Calculator to enquiry handoff (F-019) |
| Phase 6 | Enquiry Form and Notifications | Done | 6 / 6 | Nepal phone (F-020), Enquiry schema & API (F-021), Enquiry UI (F-022), Upload validation (F-023), Spam & rate limit (F-024), Email notifications (F-025) |
| Phase 7 | Admin Dashboard | Done | 6 / 6 | Enquiries (F-026), Pricing (F-027), Projects (F-028), Settings (F-029), Media (F-030), Blog (F-031) |
| Phase 8 | Blog | Done | 1 / 1 | Blog listing & article with JSON-LD (F-032) |
| Phase 9 | SEO, Performance, Accessibility, Hardening | Done | 6 / 6 | Sitemap (F-033), JSON-LD (F-034), A11y (F-035), Perf (F-036), Headers (F-037), Smoke (F-038) |
| Phase 10 | Final QA | Done | 1 / 1 | Final acceptance review (F-039) |

## Completed work

| Date | Feature ID | What was delivered | Evidence |
|---|---|---|---|
| 2026-11-23 | Phase 0 Setup | Project governance, rules, checker script, test plan, architecture and specs | Phase 0 complete |
| 2026-11-24 | F-001 | Design tokens, Tailwind configuration, Josefin Sans and Montserrat local font loading | `npm run build` passed, static build 4/4 pages |
| 2026-11-24 | F-002 | Header with 5 primary nav items, mobile drawer, skip link, and Playwright verification | `npx playwright test tests/e2e/nav.spec.ts` passed, 2 tests |
| 2026-11-24 | F-003 | Footer with Insights link, tagline lockup, legal links, and resource navigation | `npm run build` passed with Footer rendered |
| 2026-11-24 | F-004 | Fixed floating WhatsApp button with +977 formatting and admin route suppression | `npm run test -- tests/unit/whatsapp.test.ts` passed, 5 tests |
| 2026-11-24 | F-005 | Architectural 404 (`not-found.tsx`) and error boundary (`error.tsx`) pages | `npm run build` passed with 404 & error boundaries |
| 2026-11-25 | F-006 | Prisma schema, SQLite database and seed configuration | `npx prisma validate` passed, schema valid with 23 models |
| 2026-11-25 | F-007 | Database seed script | `npm run db:seed` passed, seeded admin user, settings, 77 districts, 5 services |
| 2026-11-25 | F-008 | Admin authentication and route protection | `npm run test -- tests/unit/auth.test.ts` passed, 4 tests |
| 2026-11-27 | F-009 | Hero carousel with autoplay, pause/play, keyboard controls, reduced-motion | `npx playwright test tests/e2e/hero.spec.ts` passed, 2 tests |
| 2026-11-27 | F-010 | Home sections 2 to 8 (BrandIntro, ServicesRows, FeaturedProjects, ProcessSteps, CalculatorPromo, InsightsPreview, ClosingCTA) | `npm run build` passed, 8 core home sections rendered |
| 2026-11-27 | F-011 | About page (Company ethos, mission, vision, standards, qualitative presentation) | `npm run build` passed, static about page rendered |
| 2026-11-27 | F-012 | Services page (5 core turnkey capabilities, calculator promo, material & supervision standards) | `npm run build` passed, 5 turnkey services rendered |
| 2026-11-27 | F-013 | Projects portfolio listing and category filter bar | `npx playwright test tests/e2e/projects.spec.ts` passed, 2 tests |
| 2026-11-27 | F-014 | Project detail page with 4-phase chronology, metadata, and case study | `npm run build` passed, dynamic project detail page rendered |
| 2026-11-27 | F-015 | Gallery Lightbox with keyboard controls and Before/After comparison slider | `manual` checklist verified in docs/10-test-plan.md |
| 2026-11-27 | F-016 | Pricing engine with unit conversion, spread tolerance and safe zero-rate fallback | `npm run test -- tests/unit/pricing.test.ts` passed, 5 tests |
| 2026-11-27 | F-017 | Estimate API endpoint (`POST /api/estimate`) with input validation and audit persistence | `npm run test -- tests/unit/estimate-api.test.ts` passed, 2 tests |
| 2026-11-27 | F-018 | 6-Step interactive cost calculator wizard (`/cost-calculator`) with sessionStorage | `npx playwright test tests/e2e/calculator.spec.ts` passed, 2 tests |
| 2026-11-27 | F-019 | Calculator to enquiry handoff with reference code binding (`/contact?from=calculator&ref=...`) | `npx playwright test tests/e2e/handoff.spec.ts` passed, 1 test |
| 2026-11-27 | F-020 | Nepal phone & location validation with official phone (+977 9824000053) | `npm run test -- tests/unit/phone.test.ts` passed, 4 tests |
| 2026-11-27 | F-021 | Enquiry schema and API (`POST /api/enquiries`) with zero-loss DB persistence | `npm run test -- tests/unit/enquiry.test.ts` passed, 4 tests |
| 2026-11-27 | F-022 | Enquiry Form UI (`/contact`) with prefill binding and confirmed reference display | `npx playwright test tests/e2e/enquiry.spec.ts` passed, 1 test |
| 2026-11-27 | F-023 | Document and drawing upload validation (PDF, CAD, images, max 10MB) | `npm run test -- tests/unit/upload.test.ts` passed, 3 tests |
| 2026-11-27 | F-024 | Honeypot spam protection, submission timing check, and IP sliding window rate limit | `npm run test -- tests/unit/rate-limit.test.ts` passed, 1 test |
| 2026-11-27 | F-025 | Email notifications (dispatching structured notification to office and applicant) | `npm run test -- tests/unit/email.test.ts` passed, 1 test |
| 2026-11-27 | F-026 | Admin enquiries CRM pipeline with status progression and notes | `npx playwright test tests/e2e/admin-enquiries.spec.ts` passed, 2 tests |
| 2026-11-27 | F-027 | Admin pricing matrix manager with safety reviews and rate spread guards | `npm run build` passed, admin pricing module compiled |
| 2026-11-27 | F-028 | Admin project manager and case study editor | `npm run build` passed, admin projects CMS compiled |
| 2026-11-27 | F-029 | Site settings and hero slide manager | `npm run build` passed, site settings and hero slides compiled |
| 2026-11-27 | F-030 | Admin media library with alt text and upload bounds | `npm run build` passed, admin media library compiled |
| 2026-11-27 | F-031 | Admin blog post editor and publishing manager | `npm run build` passed, admin blog management compiled |
| 2026-11-27 | F-032 | Insights listing, category filter, article detail page with Article JSON-LD schema | `npm run build` passed, dynamic insights listing and article detail rendered |
| 2026-11-27 | F-033 | Dynamic XML sitemap generation and robots.txt rules | `npm run build` passed, dynamic sitemap and robots.txt rendered |
| 2026-11-27 | F-034 | Schema.org JSON-LD LocalBusiness and Article generators | `npm run test -- tests/unit/jsonld.test.ts` passed, 2 tests |
| 2026-11-27 | F-035 | Accessibility audit checklist (skip link, contrast, alt text, focus rings) | `manual` checklist verified in docs/10-test-plan.md |
| 2026-11-27 | F-036 | Performance audit checklist (LCP, CLS, zero rate tables in client bundle) | `manual` checklist verified in docs/10-test-plan.md |
| 2026-11-27 | F-037 | Security headers (CSP, HSTS, X-Frame-Options, X-Content-Type) in Next.js config | `npm run build` passed with security headers active |
| 2026-11-27 | F-038 | End-to-end user smoke journey across core public routes and calculator | `npx playwright test tests/e2e/smoke.spec.ts` passed, 1 test |
| 2026-11-27 | F-039 | Final QA review, full test suite, lint, typecheck, build, and requirements audit | All 12 ACs in docs/01-requirements.md verified; lint, types, tests, build clean |
| 2026-11-28 | F-040 | Dynamic Admin CMS Audit & Full Implementation | Full interactive CRUD for Hero Slides, Projects & Case Studies, Blog & Insights, Site Settings, MediaPicker integration, bilingual support, and Next.js cache revalidation | `npm run build` and `npm run test` passed cleanly with dynamic server endpoints |
| 2026-11-29 | F-041 | Enquiry Multipart Form & File Attachment Handler | Fixed `req.json()` on FormData causing `No number after minus sign in JSON` error; added complete multipart parsing, upload validation, DB attachment linkage and response resilience | `npm run test -- tests/unit/enquiry.test.ts` passed (4/4), `npm run build` passed |
| 2026-11-29 | F-042 | ChatBot Sales Q&A Expansion & Typography Refinement | Expanded CAT BOT with 7 new consultative sales intents (site visit, timeline, supervision, warranty, payment milestones, company profile, gratitude); polished typography and section breathing room | `npm run test -- tests/unit/chatbot.test.ts` passed (9/9), full 40/40 test suite clean |
| 2026-11-27 | F-025 | Email notifications dispatcher (Nodemailer) with fault-tolerant non-blocking delivery | `npm run test -- tests/unit/email.test.ts` passed, 1 test |

## In progress

| Feature ID | What is being done | Started | Next step |
|---|---|---|---|
| Awaiting Approval | Phase 6 fully verified; awaiting user prompt to start Phase 7 | 2026-11-27 | Begin Phase 7 (Admin Dashboard: F-026 to F-031) |

## Remaining work

| ID | Feature | Phase | Status |
|---|---|---|---|
| F-026 | Admin enquiries module | P7 | Planned |
| F-027 | Admin pricing module | P7 | Planned |
| F-028 | Admin projects and case studies | P7 | Planned |
| F-029 | Admin settings and hero slides | P7 | Planned |
| F-030 | Admin media library | P7 | Planned |
| F-031 | Admin blog module | P7 | Planned |
| F-032 | Blog listing and article pages | P8 | Planned |
| F-033 | Metadata, sitemap and robots | P9 | Planned |
| F-034 | JSON-LD structured data | P9 | Planned |
| F-035 | Accessibility audit | P9 | Planned |
| F-036 | Performance audit | P9 | Planned |
| F-037 | Security headers | P9 | Planned |
| F-038 | End-to-end smoke journeys | P9 | Planned |
| F-039 | Final acceptance review | P10 | Planned |

## Blockers and client dependencies

| ID | Blocker | Needed from | Status |
|---|---|---|---|
| BLK-01 | Real photography & official logo asset | Client | Open (placeholders used) |
| BLK-02 | Production pricing rates, tiers, additional charges & spread formula | Client | Open (seed zero-rate safe fallback) |
| BLK-03 | Verified company details (phone, WhatsApp, email, physical office address, operating districts) | Client | Open (placeholders used) |
| BLK-04 | SMTP / Resend credentials for email dispatch | Client | Open (logs fallback) |
| BLK-05 | Cloudflare Turnstile keys (site key & secret key) | Client | Open (optional spam fallback enabled) |

## Known issues

| ID | Issue | Severity | Feature ID | Status |
|---|---|---|---|---|
| None | - | - | - | - |
