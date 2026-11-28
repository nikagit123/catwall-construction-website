# CATWALL Product Requirements Document (PRD)

## 1. Overview and Objectives
CATWALL is a premier architectural construction and luxury interior design brand based in Nepal. The primary objective of the CATWALL web platform is to establish an authoritative, elegant digital presence that educates high-net-worth homeowners, commercial developers, and hospitality clients, while converting qualified prospects through an interactive cost estimation engine and robust enquiry pipeline.

The platform emphasizes transparency, structural integrity, and architectural refinement, steering completely clear of generic contractor tropes.

---

## 2. Brand, Positioning and Design Principles
- **Positioning:** High-end architectural construction, bespoke residential design, turnkey commercial premises, and comprehensive project management in Nepal.
- **Visual Aesthetic:** Architectural restraint, large whitespace (96px–160px desktop vertical rhythm), hairline 1px borders (`#E7E7E7`), crisp corners (0px–2px radius), and neutral solid surfaces (`#FFFFFF`, `#F7F7F5`, `#000000`).
- **Strict Negative Constraints:** No gradients, no glassmorphism or blur effects, no floating cards or heavy drop shadows, no 3D illustrations, no playful emojis, no generic hotlinked stock photography.
- **Typography:** Josefin Sans for headings (weights 300 to 500, wide letter-spacing on small caps) and Montserrat for body (weights 400 and 500, relaxed leading).

---

## 3. Audience and Primary User Journeys

### Journey 1: Prospective Client (Discovery -> Cost Estimate -> Enquiry)
1. Arrives at `/` via search or referral, viewing the brand headline and 4-second hero carousel.
2. Browses the 5 core services on `/services` or curated portfolio on `/projects`.
3. Engages with the Cost Calculator on `/cost-calculator` (or embedded on `/services`), selecting project type, floor area, specification tier, and options.
4. Receives an instant, server-computed indicative cost range in NPR with lakhs/crores formatting.
5. Clicks "Get a Detailed Quotation", which transfers state to `/contact` with prefilled parameters and links the estimate reference code.
6. Submits the enquiry with optional floor plans / architectural drawings; receives an immediate confirmation with a unique reference number.

### Journey 2: Internal Admin (Lead Pipeline Management)
1. Authenticates at `/admin/login` with email and password.
2. Reviews new incoming leads at `/admin/enquiries` with filter by status (`NEW`, `CONTACTED`, etc.).
3. Views the full submission dossier, downloads architectural attachments, inspects the linked calculator estimate, updates status, and logs internal notes.

### Journey 3: Internal Admin (Pricing & Rate Governance)
1. Accesses `/admin/pricing`.
2. Adjusts base rates per sq ft for Standard, Premium, and Luxury tiers across services.
3. Updates option charge fees, spread tolerances, or marks unverified tiers as `needs_review`.
4. Saves updates; server cache revalidates instantly so public estimates use the latest rate version.

---

## 4. Sitemap and Routes
- `/`: Homepage (8 core sections)
- `/about`: Brand philosophy and craftsmanship
- `/services`: Turnkey service offerings and embedded calculator preview
- `/services/[slug]`: Optional individual service detail deep dives
- `/projects`: Filterable portfolio grid
- `/projects/[slug]`: Project case study with gallery lightbox and before/after slider
- `/cost-calculator`: 6-step interactive pricing wizard
- `/contact`: Contact details, WhatsApp trigger, and full enquiry form
- `/insights`: Architectural and construction knowledge base (blog)
- `/insights/[slug]`: Long-form article with Article JSON-LD
- `/privacy`: Privacy Policy
- `/terms`: Terms of Service & Quotation Disclaimers
- `/admin/*`: Secure administrative dashboard
- `/sitemap.xml`, `/robots.txt`: SEO crawling protocols

---

## 5. Functional Requirements (Grouped by Module)

### 5.1 Design System & Layout Foundation
- [F-001] Implement brand design tokens (background, foreground, surface, muted, border) in `tailwind.config.ts` and `globals.css` with Google Fonts Josefin Sans and Montserrat.
- [F-002] Build persistent responsive `<Header />` featuring exactly five primary navigation items (Home, About, Services, Projects, Contact), a "Start Your Project" CTA, accessible mobile drawer, and keyboard trap.
- [F-003] Build `<Footer />` featuring brand wordmark, tagline "Build Your Dreams", navigation links, legal links, operating districts, and the `/insights` blog link.
- [F-004] Implement persistent floating `<WhatsAppButton />` linking directly to wa.me with prefilled message, respecting mobile safe areas, hidden in `/admin`.
- [F-005] Provide custom brand-styled 404 (`not-found.tsx`) and error boundary (`error.tsx`) pages.

### 5.2 Data Layer & Access Control
- [F-006] Implement Prisma schema for all 22 entities and generate database migrations for PostgreSQL (SQLite for local dev).
- [F-007] Create database seed script (`prisma/seed.ts`) populating admin user, 7 provinces, 77 districts, 5 services, 4 project categories, blog categories, and zero-rate fallback pricing.
- [F-008] Implement Auth.js credentials provider, bcrypt password hashing, session cookies, and route guard middleware protecting `/admin/*`.

### 5.3 Public Presentation Pages
- [F-009] Implement full-bleed `<Hero />` carousel with 4-second autoplay, pause/play toggle, hover/focus pause, keyboard arrows, and reduced-motion fallback.
- [F-010] Implement sections 2 through 8 of the homepage (Brand Intro, 5 image-led Service rows, Featured Projects, 5-phase Approach, Calculator Promo, Insights preview, Closing CTA).
- [F-011] Implement `/about` page communicating craftsmanship, standards, and execution philosophy without invented statistics.
- [F-012] Implement `/services` page detailing 5 turnkey services with scope checklists and embedded calculator preview.

### 5.4 Portfolio & Case Studies
- [F-013] Implement `/projects` page with category filters (Residential, Commercial, Interior, Renovation) via URL query params and 2-column image grid.
- [F-014] Implement `/projects/[slug]` project detail page featuring structured case study narrative (Overview, Brief, Planning, Execution, Outcome).
- [F-015] Implement accessible keyboard-navigable image gallery `<Lightbox />` and interactive `<BeforeAfter />` image comparison slider.

### 5.5 Estimation & Pricing Engine
- [F-016] Build server-side pricing engine (`src/lib/pricing/estimate.ts`) computing base rates, option add-ons, spread range, unit conversion, and zero-rate safe fallback.
- [F-017] Implement `POST /api/estimate` endpoint validating inputs with Zod, executing pricing calculation, storing `EstimateRecord`, and returning formatted NPR response.
- [F-018] Implement 6-step `<CalculatorWizard />` on `/cost-calculator` with session storage synchronization.
- [F-019] Build seamless state handoff from calculator completion to `/contact` prefilling the enquiry form.

### 5.6 Enquiries & Lead Acquisition
- [F-020] Build Nepal phone validator (`src/lib/nepal/phone.ts`) enforcing `^9[78]\d{8}$` and administrative division selectors.
- [F-021] Build enquiry Zod schema and `POST /api/enquiries` endpoint with transactional database persistence.
- [F-022] Implement accessible multi-step `<EnquiryForm />` on `/contact` with inline validation and prefill listener.
- [F-023] Implement file upload security checks (`src/lib/storage/validate.ts`) validating MIME types, max 10MB limit, and randomized UUID storage.
- [F-024] Implement spam defenses: honeypot field, 3-second minimum submission timer, and IP-based rate limiting (5 per hour).
- [F-025] Implement email notification service (`src/lib/email/send.ts`) notifying management and sending client confirmation with fail-safe logging.

### 5.7 Administrative Dashboard
- [F-026] Build `/admin/enquiries` module with search, filter, CSV export, attachment downloads, and internal CRM notes.
- [F-027] Build `/admin/pricing` module to manage base rates, tier multipliers, option charges, and calculation spread.
- [F-028] Build `/admin/projects` module for portfolio CRUD, gallery ordering, and case study before/after editing.
- [F-029] Build `/admin/settings` module managing business contact info, WhatsApp defaults, operating districts, and hero slides.
- [F-030] Build `/admin/media` asset library with alt-text enforcement.
- [F-031] Build `/admin/blog` module for creating, editing, and publishing architectural articles.

### 5.8 Blog & Editorial
- [F-032] Implement `/insights` listing page with category filters and `/insights/[slug]` article pages with Article JSON-LD.

### 5.9 Optimization, Quality & Hardening
- [F-033] Implement dynamic `sitemap.ts`, `robots.ts`, canonical URLs, and metadata generation across all public pages.
- [F-034] Implement structured JSON-LD data generators (`HomeAndConstructionBusiness`, `Article`, `BreadcrumbList`).
- [F-035] Perform WCAG 2.2 AA accessibility audit verifying focus rings, keyboard navigation, contrast, and skip link.
- [F-036] Perform performance optimization ensuring Lighthouse Mobile >= 90 and LCP < 2.5s.
- [F-037] Configure production security headers (CSP, HSTS, X-Frame-Options, X-Content-Type-Options) in `next.config.mjs`.
- [F-038] Implement automated Playwright end-to-end smoke tests for key user journeys.
- [F-039] Complete final acceptance review against all requirements and deliver deployment handover documentation.

---

## 6. Calculator Specification Summary
- **Formula:** `Total = (AreaSqFt * Rate(Category, Tier)) + Sum(OptionCharges)`.
- **Range:** `[Total * (1 - Spread), Total * (1 + Spread)]` (default spread 0.10).
- **Security:** Rates exist purely on the server; public API returns rounded NPR with lakhs/crores formatting.
- **Fail-Safe:** Zero rate or disabled category triggers "Estimate unavailable, please request a quotation".

---

## 7. Enquiry Specification Summary
- **Input Fields:** Project type, location (province, district, area), area, stage, description, style, budget, full name, email, phone (+977 prefix), company, contact preference, optional attachments.
- **Verification:** Zod validation on client and server; honeypot check; minimum submission time (3s); rate limit (5/hr/IP).
- **Storage First:** Persisted to database before email dispatch; email failures do not interrupt client success acknowledgment.

---

## 8. Admin Specification Summary
- Dedicated `/admin` route protected by Auth.js middleware.
- Modules for Enquiries (with CRM notes), Pricing, Projects & Case Studies, Settings, Media Library, and Blog.
- Audit trail logging every administrative mutation.

---

## 9. Nepal-Specific Requirements
- Currency formatted as NPR with lakhs and crores grouping (`NPR 1,25,00,000`).
- Phone numbers validated against Nepal telecom standards (`98XXXXXXXX`, `97XXXXXXXX`).
- Seeded geography: 7 Provinces and 77 Districts.
- Locale set to `en-NP` with `lang="en"`.

---

## 10. SEO, Performance and Accessibility Targets
- Lighthouse: Performance 90+, Accessibility 95+, SEO 95+.
- LCP < 2.5s, CLS < 0.1.
- WCAG 2.2 AA compliance: visible focus rings, skip link, contrast verified (#666666 for muted text), accessible carousel controls.

---

## 11. Technical Architecture and Data Model Summary
- Next.js App Router (RSC for reads, Route Handlers/Server Actions for mutations).
- Prisma ORM connecting to SQLite in local dev, PostgreSQL in production.
- 22 distinct entities spanning Users, Settings, Services, Projects, Pricing, Enquiries, and Geography.

---

## 12. Non-Functional Requirements
- **Security:** Bcrypt password hashing, CSRF protection, sanitized HTML, strictly random file naming, no committed secrets.
- **Reliability:** Graceful error handling; guaranteed enquiry persistence.
- **Maintainability:** Modular components (<250 lines), TypeScript strict mode, shared Zod validation.

---

## 13. Content Rules and Copy Deck Reference
- Strictly qualitative statements regarding craftsmanship and structural engineering.
- Never invent years in business, awards, project statistics, client testimonials, or team sizes.
- All unsupplied client assets are marked `[PLACEHOLDER]` and documented in `docs/PLACEHOLDERS.md`.
- Copy deck resides in `src/content/copy.ts`.

---

## 14. Acceptance Criteria Mapping
1. Exactly five primary nav items (`F-002`).
2. 4-second pausable, accessible hero carousel (`F-009`).
3. Portfolio filterable by 4 categories with case studies (`F-013`, `F-014`, `F-015`).
4. `/insights` accessible from footer and homepage, not primary nav (`F-003`, `F-032`).
5. Server-side NPR estimation with zero rates in client bundles (`F-016`, `F-017`, `F-018`).
6. Calculator handoff prefilling `/contact` (`F-019`).
7. Enquiry validates, saves to DB, sends email, returns reference code (`F-021`, `F-022`, `F-025`).
8. Configurable floating WhatsApp button on all public pages (`F-004`).
9. Admin dashboard protecting settings, pricing, projects, blog, and leads (`F-008`, `F-026`–`F-031`).
10. SEO metadata, sitemap, robots, and JSON-LD present (`F-033`, `F-034`).
11. Lint, typecheck, tests, and build pass (`F-038`, `F-039`).
12. Zero fabricated facts; all placeholders cataloged (`F-039`).

---

## 15. Assumptions, Risks and Open Items for the Client
- Client must supply official logo vector/PNG, real project photography, verified pricing tables, official office address, and SMTP credentials.
- Full details documented in `docs/PLACEHOLDERS.md`.

---

## 16. Change Log
- **2026-11-23:** Initial PRD generated and aligned with master requirements specification.
