# Routes and Pages Specification

This specification documents all public and administrative routes, page hierarchy, component breakdowns, and per-page section structures.

## 1. Route Table

| Route | Layout | Auth Required | Cache / Revalidation | Description |
|---|---|---|---|---|
| `/` | Public | No | ISR (`revalidate: 3600`) | Homepage: 8 core sections including Hero Carousel |
| `/about` | Public | No | Static | Company ethos, craftsmanship, qualitative presentation |
| `/services` | Public | No | Static / ISR | 5 core services with embedded calculator preview |
| `/services/[slug]` | Public | No | Static / ISR | Deep-dive service details & specific enquiry handoff |
| `/projects` | Public | No | Dynamic (`revalidateTag('projects')`) | Portfolio listing with category filter (?category=) |
| `/projects/[slug]` | Public | No | Dynamic (`revalidateTag('projects')`) | Project detail with integrated case study & before/after |
| `/cost-calculator` | Public | No | Static shell + Client Wizard | Standalone multi-step project cost calculator |
| `/contact` | Public | No | Dynamic (prefilled params) | Contact information, office details, and enquiry form |
| `/insights` | Public | No | ISR (`revalidateTag('blog')`) | Architectural blog and construction guides |
| `/insights/[slug]` | Public | No | ISR (`revalidateTag('blog')`) | Individual article with Article JSON-LD |
| `/privacy` | Public | No | Static | Privacy policy & data protection terms |
| `/terms` | Public | No | Static | Terms of service and quotation disclaimers |
| `/admin/login` | Minimal | No | None (Dynamic) | Secure credentials authentication |
| `/admin` | Admin | Yes (`ADMIN`, `EDITOR`) | None (Dynamic) | Operational dashboard overview & quick stats |
| `/admin/settings` | Admin | Yes (`ADMIN`) | None | Business metadata, WhatsApp, and hero slide manager |
| `/admin/pricing` | Admin | Yes (`ADMIN`) | None | Pricing categories, rates, tiers, additional charges |
| `/admin/projects` | Admin | Yes | None | Portfolio CRUD, gallery ordering, case study editor |
| `/admin/case-studies` | Admin | Yes | None | Standalone case study & before/after image manager |
| `/admin/blog` | Admin | Yes | None | Articles manager, category editor, draft/publish |
| `/admin/enquiries` | Admin | Yes | None | Lead inbox, status pipeline, notes, CSV export |
| `/admin/media` | Admin | Yes | None | Central asset manager, image uploader, alt text editor |
| `/sitemap.xml` | Server XML | No | Dynamic (`revalidate: 86400`) | Dynamic XML sitemap for SEO |
| `/robots.txt` | Text | No | Static | Crawl instructions (disallows `/admin/`) |
| `/not-found` | Public | No | Static | 404 page adhering to brand styling |
| `/error` | Public | No | Client component | Error boundary fallback with retry option |

---

## 2. Public Page Section Breakdowns

### 2.1 Homepage (`/`)
1. **Hero Section (`<Hero />`):**
   - Full-bleed viewport slider (3–5 slides).
   - Headline: *"Building Spaces. Creating Legacies."*
   - Tagline: *"Build Your Dreams"*
   - Body copy deck.
   - Dual CTAs: *"Explore Our Projects"* (`/projects`) and *"Start Your Project"* (`/contact`).
   - Autoplay (4000ms), manual controls (pause/play button, arrows, indicators), `prefers-reduced-motion` compliance.
2. **Brand Introduction (`<BrandIntro />`):**
   - Heading: *"More Than Construction. A Commitment to Excellence."*
   - Qualitative overview of CATWALL's architectural focus, precision, and standards.
3. **Services Overview (`<ServicesRows />`):**
   - Five full-width alternating image-led rows (not generic cards):
     1. Residential Construction
     2. Commercial Construction
     3. Interior Design & Execution
     4. Renovation & Remodeling
     5. Project Management & Consultation
   - Scope bullets, high-resolution imagery, and direct enquiry links.
4. **Featured Projects (`<FeaturedProjects />`):**
   - Curated showcase of 3-4 landmark projects.
   - Clean metadata: Project Name, Category, District, Year.
   - Direct link to full portfolio.
5. **Our Approach (`<ProcessSteps />`):**
   - 5 structured delivery phases: *Consultation, Planning, Estimation, Execution, Handover*.
   - Architectural timeline styling with clear milestones.
6. **Cost Calculator Promo (`<CalculatorPromo />`):**
   - High-contrast banner: *"Estimate Your Project Cost"*.
   - Value proposition highlighting instant transparent indicative ranges.
   - Primary CTA linking to `/cost-calculator`.
7. **Insights Preview (`<InsightsPreview />`):**
   - 3 latest published articles from `/insights`.
   - Date, reading time, excerpt, and link.
8. **Closing CTA (`<ClosingCTA />`):**
   - Heading: *"Let's Build Something Exceptional."*
   - Direct link to contact and schedule initial consultation.

### 2.2 About Page (`/about`)
1. **Hero Header:** Architectural masthead with tagline.
2. **Company Ethos:** Quality, transparency, craftsmanship, structural integrity.
3. **Mission & Vision:** Elevating Nepalese construction and interior standards.
4. **Construction Expertise:** Structural engineering standards, materials quality control.
5. **Interior Philosophy:** Spatial harmony, natural lighting, premium bespoke finishes.
6. **Delivery Framework:** Transparent scheduling, milestone billing, rigorous supervision.
7. **Why Choose CATWALL:** Qualitative differentiators (no invented statistics).
8. **Closing Consultation CTA.**

### 2.3 Services Page (`/services`)
1. **Page Masthead:** Overview of full-cycle turnkey capabilities.
2. **Detailed Service Sections (5 offerings):**
   - Deep scope breakdown, turnkey deliverables, structural and decorative elements.
   - Link: "Enquire for this service" (preselects category on `/contact`).
3. **Interactive Calculator Embed:**
   - Streamlined preview of the cost calculator with immediate handoff.
4. **Quality & Material Standards:** Assurance on cement, steel, timber, and sanitary fixtures.

### 2.4 Projects Portfolio (`/projects` & `/projects/[slug]`)
1. **Listing Page (`/projects`):**
   - Filter bar: All, Residential, Commercial, Interior, Renovation (`?category=slug`).
   - Image-led 2-column masonry grid.
   - Project cards: 4:5 aspect ratio, clean typography, hover scale (max 1.03x).
2. **Detail Page (`/projects/[slug]`):**
   - Full-width hero masthead with metadata (Location, Area, Year, Category).
   - Executive Overview.
   - Client Brief & Requirements.
   - Design & Planning Phase.
   - Execution & Structural Milestones.
   - Final Delivery & Outcome.
   - **Case Study Section:** Challenges encountered, engineered solutions, measurable outcomes.
   - **Before/After Interactive Slider** (if assets exist).
   - **Gallery Lightbox:** High-resolution masonry with keyboard navigation.
   - **Related Projects:** 2-3 projects sharing the same category.
   - **Service Enquiry CTA.**

### 2.5 Cost Calculator (`/cost-calculator`)
1. **Masthead:** Clear explanation of indicative estimation and transparency.
2. **Six-Step Wizard Interface (`<CalculatorWizard />`):**
   - Step 1: Project Category selection.
   - Step 2: Total Floor Area and measurement unit (sq ft / sq m).
   - Step 3: Material & Specification Tier (Standard, Premium, Luxury).
   - Step 4: Category-specific Options (floors, interior finishes, structural upgrades).
   - Step 5: Input Summary & Confirmation.
   - Step 6: Server Calculation Result (Indicative NPR range, breakdown, assumptions, exclusions, official disclaimer).
3. **Quotation Handoff Button:** *"Get a Detailed Quotation"* transferring state to `/contact`.

### 2.6 Contact & Enquiry (`/contact`)
1. **Header & General Details:**
   - Official Phone, Email, Office Address, Operating Hours.
   - Interactive WhatsApp direct chat trigger.
   - Service coverage districts in Nepal.
2. **Multi-Section Enquiry Form (`<EnquiryForm />`):**
   - Section 1: Project Type, Location (Province, District, Area), Project Status.
   - Section 2: Detailed Requirements, Style Preference, Budget Range, Timeline.
   - Section 3: Contact Person (Full Name, Nepal Mobile Phone `+977`, Email).
   - Section 4: Document / Architectural Drawing Upload (PDF, JPG, PNG, max 10MB).
   - Prefill Listener: Automatically binds query params from calculator (`?from=calculator&ref=EST-...`).

### 2.7 Insights / Blog (`/insights` & `/insights/[slug]`)
1. **Listing Page (`/insights`):**
   - Featured Landmark Article.
   - Topic filter (Construction Guides, Interiors, Materials, Renovation, Architecture).
   - 3-column article grid with cover image, category badge, reading time, date.
2. **Article Page (`/insights/[slug]`):**
   - Clean typographic layout (60–75 char measure).
   - Author, published date, category tag.
   - Table of contents (for long-form guides).
   - Embedded Article JSON-LD structured schema.
   - Related reading recommendations.

---

## 3. Global Layout Components

1. **Header (`<Header />`):**
   - Five primary navigation links: **Home, About, Services, Projects, Contact**.
   - Persistent *"Start Your Project"* CTA button.
   - Wordmark logo: Josefin Sans with wide tracking.
   - Sticky scroll state with subtle border.
   - Accessible mobile sheet menu with keyboard trap.
2. **Footer (`<Footer />`):**
   - Architectural lockup: Brand name + Tagline *"Build Your Dreams"*.
   - Navigation links + Secondary links: **Insights**, Privacy Policy, Terms of Service.
   - Contact details, Operating districts, Social links.
   - Copyright notice.
3. **Persistent WhatsApp CTA (`<WhatsAppButton />`):**
   - Fixed bottom-right circular action button (52px mobile, 56px desktop).
   - Positioned above mobile sticky bars and cookies.
   - Configurable direct message text from settings.
   - Hidden automatically across all `/admin/*` routes.
4. **Skip to Content (`<SkipLink />`):**
   - Accessible keyboard link (`#main-content`) jumping past navigation.
