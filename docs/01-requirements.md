# CATWALL Requirements Specification (Part A)

## A1. What was changed from the original brief
- **Contradictions resolved:** The calculator is required "within Services" and as a key feature. It now has its own route (`/cost-calculator`), embedded on Services and promoted on Home. The five primary nav items stay five.
- **Hero timing fixed:** Autoplay is 4 seconds, pausable (WCAG 2.2.2), and disabled when the visitor prefers reduced motion.
- **Vague items made testable:** Every module now has a route, a data entity and an acceptance check.
- **Tech stack chosen:** Next.js App Router, TypeScript strict, Tailwind CSS, Prisma, PostgreSQL (SQLite for local dev), Auth.js credentials, Zod, React Hook Form, Nodemailer, sharp, Vitest, Playwright smoke tests.
- **No-invention rule made explicit:** No fake projects, statistics, certifications, years in business, team size, prices or testimonials. Placeholders are labelled `[PLACEHOLDER]` and shown in the admin as "needs real content".
- **Phase-gated delivery added:** Small verifiable phases suit a lower-capability model.
- **Missing items added:** 404 and error pages, privacy policy and terms pages, cookie-light analytics, backups, admin audit basics, rate limiting, file upload limits, a Nepali-numbering option, and an empty-state design for each list.

## A2. Brand and design system
- **Positioning:** Semi-luxury to luxury residential and commercial construction and interiors. It should read as an architectural brand, not a contractor template.
- **Design tokens** (defined in `tailwind.config.ts` and `globals.css`):
  - `background`: `#FFFFFF`
  - `foreground`: `#000000`
  - `surface`: `#F7F7F5`
  - `muted text`: `#777777` (use `#666666` for body text to guarantee WCAG 2.2 AA contrast)
  - `border`: `#E7E7E7`
- **Fonts:** Josefin Sans for headings (weights 300 to 500, wide letter-spacing on small caps labels) and Montserrat for body (400 and 500). Load through `next/font` with `display: swap`.
- **Layout:** 12-column grid, large vertical rhythm (96 to 160px section spacing on desktop, 56px+ on mobile), image-led, square or near-square corners (radius 0 to 2px), 1px hairline borders.
- **Motion:** Fade and slide-up scroll reveals (400 to 600ms, once only), image hover scale at most 1.03, page fade transitions. All motion respects `prefers-reduced-motion`.
- **Avoid:** Glassmorphism, gradients, floating cards, heavy rounding, 3D graphics, stock illustrations, bold or playful fonts.
- **Logo:** The supplied file goes in `public/brand/`. Until it is supplied, use a text wordmark "CATWALL" in Josefin Sans with wide tracking, flagged `[PLACEHOLDER: replace with supplied logo]`.
- **Photography:** Real CATWALL photos are the priority. Until supplied, use neutral grey placeholder blocks with a label. Do not hotlink random stock photos.

## A3. Sitemap and routes
- **Primary navigation (five items):** Home, About, Services, Projects, Contact. A persistent "Start Your Project" button is allowed as a CTA, not as a nav page.
- **Route Table:**
  - `/`: Home
  - `/about`: About
  - `/services`: Services (with calculator section)
  - `/services/[slug]`: Optional per-service detail anchors or pages
  - `/projects`: Portfolio with category filters
  - `/projects/[slug]`: Project detail with integrated case study
  - `/contact`: Contact and detailed enquiry form
  - `/cost-calculator`: Full calculator experience
  - `/insights`: Blog listing (footer, homepage, related links only)
  - `/insights/[slug]`: Article
  - `/privacy`, `/terms`: Legal
  - `/admin/*`: Private admin (separate layout, noindex)
  - `/sitemap.xml`, `/robots.txt`: SEO

## A4. Page specifications
- **Home (in order):**
  1. Hero carousel
  2. Brand introduction
  3. Services overview (five image-led rows, not cards)
  4. Featured projects (name, category, location, link)
  5. Our approach (Consultation, Planning, Estimation, Execution, Handover)
  6. Calculator promo ("Estimate Your Project Cost")
  7. Insights preview (3 latest articles)
  8. Closing CTA ("Let's Build Something Exceptional")
- **Hero:** Full-bleed, 3 to 5 slides from admin-managed images, fade transition, 4 second autoplay, pause/play button, previous/next arrows, dot indicators, keyboard accessible, `aria-roledescription="carousel"`. Headline "Building Spaces. Creating Legacies." Two CTAs: Explore Our Projects, Start Your Project. Show "Build Your Dreams" as a small tagline in the hero and in the footer and header lockup. Only the first slide image is priority-loaded.
- **About:** Company introduction; mission and vision; construction expertise; interior design philosophy; project execution approach; why choose CATWALL; closing CTA. Copy is qualitative only (quality, design, transparency, professional execution). No numbers, awards or certifications unless supplied.
- **Services:** Five services, each with a detailed description, bullet scope, photo and an enquiry CTA that preselects the project type on `/contact`. Calculator section embedded after the services.
  - *Residential Construction:* complete house construction, new residential buildings, structural and finishing work, turnkey construction, project coordination.
  - *Commercial Construction:* commercial buildings, offices, retail, business premises, project execution.
  - *Interior Design & Execution:* residential and commercial interiors, living rooms and bedrooms, kitchens and bathrooms, custom furniture and fittings, space planning and finishing.
  - *Renovation & Remodeling:* complete house, room, kitchen and bathroom, commercial renovation, interior upgrades.
  - *Project Management & Consultation:* initial consultation, budget planning, cost estimation, design coordination, construction supervision, quality control.
- **Projects:** Filter by Residential, Commercial, Interior, Renovation (URL query `?category=`). Image-led masonry or two-column grid. Project fields: name, slug, cover image, gallery, province/district/area, category, completion year, area (value and unit), services provided, description, status (draft/published).
- **Project detail:** Hero image; overview; client requirements; design and planning; execution process; final outcome; gallery with lightbox; related projects (same category); enquiry CTA. The case study is part of this page (challenges, solution, results) and supports an optional before/after slider. Sections without content are hidden, not shown empty.
- **Contact:** Phone, WhatsApp, email, address, operating locations, social links (all from General Settings), plus the enquiry form (A6).
- **Insights (blog):** Featured article, category filter, cover image, date, reading time, related articles, SEO fields, Article JSON-LD. Categories: Construction Guides, Interior Design, Architecture, Home Planning, Renovation, Materials & Finishes, Commercial Spaces.
- **Persistent WhatsApp button:** Fixed bottom-right, 52px circle on mobile and 56px on desktop, offset above any mobile sticky bar and above the cookie/consent notice, hidden on `/admin`. Link `https://wa.me/<number>?text=<encoded message>`. Number and message from General Settings. Message default: "Hello CATWALL, I am interested in your construction and interior services. I would like to discuss a project." Has `aria-label`, hover lift only.

## A5. Cost calculator
- Six-step wizard with a progress indicator; all state kept in a single typed object and mirrored to `sessionStorage` so the visitor can go back without losing input.
- Step 1: Category (Residential Construction, Commercial Construction, Interior Design, Renovation, Other).
- Step 2: Area and unit (sq ft or sq m).
- Step 3: Specification (Standard, Premium, Luxury).
- Step 4: Category-specific extras (floors, rooms, interior scope, structure, materials, finishes), defined as data in the database, not in components.
- Step 5: Review inputs.
- Step 6: Result: service, area, specification, pricing basis, estimated range, additional costs, assumptions and exclusions, in NPR with Nepali digit grouping (e.g., NPR 1,25,00,000).
- CTA "Get a Detailed Quotation" goes to `/contact?from=calculator&ref=<id>` with the form prefilled and the estimate attached to the enquiry.
- Formula: `estimate = area_in_base_unit x rate(category, tier) + sum(additional charges)`, with range `[estimate x (1 - spread), estimate x (1 + spread)]`, where spread is admin-configurable.
- Rules:
  - All calculation runs on the server (`POST /api/estimate`). The browser never receives the rate table.
  - Rates come from the database. Seed values are zero with `needs_review` flag; public calculator shows "Estimate unavailable, please request a quotation" for any category with zero or disabled rate.
  - Unit conversion factor is a setting (default 1 sq m = 10.7639 sq ft).
  - Disclaimer shown on result and stored in settings: "All displayed amounts are indicative estimates based on the information provided. Final project costs are subject to detailed assessment, specifications, materials and an official quotation from CATWALL."
  - Every estimate shown is saved (`inputs`, `outputs`, `rateVersion`) so admin can review it later.

## A6. Enquiry form
- Multi-section form (stepper on mobile, single page on desktop).
- **Project details:** type (Full House Construction, Commercial Construction, Interior Design, Renovation, Remodeling, Other); location (Province, District/City, Municipality or local area, optional address); area (number and unit); status (Planning Stage, Land Available, Design Ready, Construction Started, Existing Property / Renovation).
- **Requirements:** description, preferred style, estimated budget (NPR range select), expected start date, floors (shown only for construction types), additional requirements.
- **Contact:** full name, email, phone (+977 prefix fixed, validated with mobile pattern `^9[78]\d{8}$`), company (optional), preferred contact method (Phone, WhatsApp, Email).
- **Attachments (optional):** PDF, JPG, PNG, WebP, DWG optional, max 10 MB per file, max 5 files. Extension and MIME checks, random stored filenames, never executed or served with original name.
- **Behaviour:** Zod validation on client and server; honeypot field (`website`), time-to-submit check (minimum 3 seconds), rate limit (5 per IP per hour) plus Cloudflare Turnstile when keys exist; save to database with `createdAt`; email notification to business address; confirmation email to visitor (if SMTP configured); success screen with reference number; admin status workflow: New, Contacted, Consultation Scheduled, Estimation in Progress, Proposal Sent, Converted, Closed. A failed email never loses the enquiry.

## A7. Admin dashboard
- Path `/admin`, email and password login (Auth.js credentials, bcrypt hashing), roles ADMIN and EDITOR, session timeout, login rate limiting, CSRF protection, `noindex`.
- Modules:
  - **General Settings:** business info, phone, WhatsApp number and message, email, address, operating locations, social links, logo, hero slides, calculator disclaimer.
  - **Pricing:** categories (enable/disable), rates per tier, additional charges, spread, unit conversion, assumptions and exclusions text, version history.
  - **Projects:** CRUD, image upload and ordering, categories, case-study fields, before/after images, publish/unpublish.
  - **Blog:** articles, categories, cover image, SEO title and description, publish/schedule/unpublish.
  - **Enquiries:** list with filters, detail view, attachments download, linked calculator estimate, status change, internal notes, CSV export.
  - **Media library:** uploaded files with alt text.

## A8. Nepal requirements
- NPR with Nepali digit grouping (`Intl.NumberFormat('en-NP', { style: 'currency', currency: 'NPR', maximumFractionDigits: 0 })`).
- Phone +977 with mobile pattern `^9[78]\d{8}$` and landline pattern with area code.
- Seeded list of 7 provinces (Koshi, Madhesh, Bagmati, Gandaki, Lumbini, Karnali, Sudurpashchim) with their 77 districts and a free-text municipality field.
- `lang="en"` with `en-NP` locale for dates and numbers.
- Nepal local business schema.
- No single-city assumption (service coverage is an admin settings list).

## A9. SEO, performance, accessibility
- Unique title and description per page via `generateMetadata`; canonical URLs; Open Graph and Twitter cards; `sitemap.ts`; `robots.ts`; JSON-LD (`HomeAndConstructionBusiness` or `GeneralContractor`, `Article`, `BreadcrumbList`).
- Images through `next/image`, AVIF/WebP, correct sizes, alt text required in admin, uploads resized with `sharp` to max 2400px.
- Targets: Lighthouse mobile Performance 90+, Accessibility 95+, SEO 95+; LCP under 2.5s; CLS under 0.1.
- Accessibility: WCAG 2.2 AA, visible focus rings, skip link, labelled form fields with inline error messages, keyboard-operable carousel, lightbox and calculator, contrast checked (#666666 for muted body text).

## A10. Technical stack and architecture
- Next.js (App Router) with TypeScript (strict), Tailwind CSS, Prisma ORM, PostgreSQL (SQLite allowed in local development), Auth.js, Zod, React Hook Form, Nodemailer (SMTP), sharp, Vitest, Playwright (smoke tests only).
- Server Actions or route handlers for all writes. Public pages are server-rendered with revalidation on admin change.
- File storage behind a `StorageProvider` interface (local disk in dev, S3-compatible in production).
- Environment variables only for secrets; `.env.example` committed, `.env` ignored.
- Seed script creates: one admin, Nepal provinces and districts, five services, four project categories, blog categories, placeholder pricing (zero, flagged), and default settings.

## A11. Data model (Prisma entities)
- `User`, `Setting`, `HeroSlide`, `Service`, `ProjectCategory`, `Project`, `ProjectImage`, `CaseStudy`, `BlogCategory`, `Article`, `PricingCategory`, `PricingTier`, `PricingRate`, `AdditionalCharge`, `CalculatorField`, `EstimateRecord`, `Enquiry`, `EnquiryNote`, `EnquiryAttachment`, `Media`, `Province`, `District`, `AuditLog`.

## A12. Content rules
- Never fabricate facts about CATWALL.
- Allowed: qualitative statements drawn from this document.
- Not allowed: years of experience, project counts, awards, certifications, client names, testimonials, team size, prices.
- Every placeholder is prefixed `[PLACEHOLDER]` and listed in `docs/PLACEHOLDERS.md`.
- Tone: confident, calm, precise. Short sentences. British spelling.

## A13. Copy deck (approved text)
- `brand.tagline`: "Build Your Dreams"
- `hero.headline`: "Building Spaces. Creating Legacies."
- `hero.body`: "From complete residential and commercial construction to thoughtfully designed interiors, CATWALL brings your vision to life through craftsmanship, precision and considered design."
- `hero.cta1 / cta2`: "Explore Our Projects" / "Start Your Project"
- `intro.heading`: "More Than Construction. A Commitment to Excellence."
- `approach.steps`: "Consultation, Planning, Estimation, Execution, Handover"
- `calc.cta`: "Estimate Your Project Cost"
- `calc.quote.cta`: "Get a Detailed Quotation"
- `closing.heading`: "Let's Build Something Exceptional."
- `form.submit`: "Send Project Enquiry"
- `whatsapp.message`: "Hello CATWALL, I am interested in your construction and interior services. I would like to discuss a project."

## A14. Acceptance criteria
1. Exactly five primary nav items on desktop and mobile.
2. Hero autoplays every 4 seconds, pauses on user request, hover and focus, and does not autoplay under reduced motion.
3. `/projects` filters by four categories; each project has a working detail route with integrated case study and optional before/after.
4. `/insights` and `/insights/[slug]` work and appear in footer, homepage and related links, not in the primary nav.
5. Calculator returns server-computed NPR estimates from admin-managed rates; no rates exist in frontend bundles.
6. "Get a Detailed Quotation" opens the enquiry form prefilled and saves the linked estimate.
7. Enquiry form validates, saves, emails, shows a reference number and appears in admin with a changeable status and notes.
8. WhatsApp button is visible on every public page, configurable, and never covers form buttons or mobile nav.
9. Admin can manage settings, pricing, projects, case studies, blog and enquiries; unauthenticated access to `/admin` and admin APIs is rejected.
10. SEO items in A9 are present; Lighthouse targets are met on Home, Projects and one project page.
11. `npm run lint`, `npm run typecheck`, `npm run test` and `npm run build` all pass.
12. No fabricated company facts anywhere; placeholders are listed.

## A15. Open items the client must supply
- Logo files
- Real photography
- Actual pricing rates, formulas and tier definitions
- Business phone, WhatsApp, email, address, operating locations, social links
- Company introduction facts (certifications, registrations, achievements if claimed)
- Hosting and domain
- SMTP credentials
- Turnstile keys
- Analytics preference
