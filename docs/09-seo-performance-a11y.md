# SEO, Performance & Accessibility Specification

## 1. Search Engine Optimization (SEO)

### 1.1 Metadata Architecture
- Implemented via Next.js App Router `generateMetadata` and static metadata objects.
- **Title Template:** `%s | CATWALL - Premium Construction & Interiors Nepal`
- **Default Description:** "CATWALL is Nepal's premier construction and interior design firm, delivering bespoke residential homes, commercial landmarks, and architectural interiors with uncompromising craftsmanship."
- **Canonical URLs:** Explicit `alternates: { canonical: 'https://catwall.com.np/...' }` on every route.
- **Open Graph & Twitter Cards:** Configured with dynamic preview images, article tags, and brand attribution.

### 1.2 Structured Data (JSON-LD)
Schema generators residing in `src/lib/seo/jsonld.ts`:
1. **LocalBusiness / GeneralContractor:**
   - Type: `HomeAndConstructionBusiness` or `GeneralContractor`
   - Name: CATWALL
   - Address: Kathmandu, Nepal (`PostalAddress`)
   - Geo Coordinates: Nepal bounding coordinates
   - PriceRange: `$$$$`
   - OpeningHoursSpecification
2. **Article Schema:**
   - For `/insights/[slug]`
   - Headline, datePublished, dateModified, author, publisher, image.
3. **BreadcrumbList:**
   - Structured hierarchy on `/projects/[slug]`, `/insights/[slug]`, `/services`.

### 1.3 Sitemap & Robots
- `src/app/sitemap.ts`: Dynamic generator indexing all active public pages, published projects, and blog articles.
- `src/app/robots.ts`: Allows full public indexing while strictly disallowing `/admin/` and `/api/`.

---

## 2. Web Performance Standards

### 2.1 Core Web Vitals Targets
- **Largest Contentful Paint (LCP):** < 2.5 seconds (Desktop & Mobile 4G).
- **Cumulative Layout Shift (CLS):** < 0.1.
- **First Input Delay (FID) / Interaction to Next Paint (INP):** < 200 milliseconds.
- **Lighthouse Scores Target:**
  - Performance: 90+
  - Accessibility: 95+
  - Best Practices: 95+
  - SEO: 95+

### 2.2 Optimization Techniques
1. **Image Optimization:**
   - Powered by `next/image` with WebP and AVIF formats.
   - Fixed aspect ratios preventing layout shift (`16:9` hero, `4:5` project cards, `3:2` galleries).
   - Only the first slide of the Hero Carousel has `priority={true}`; all subsequent slides and lower sections use `loading="lazy"`.
2. **Font Optimization:**
   - Loaded via `next/font/google` (`Josefin_Sans` and `Montserrat`) with zero layout shift (`font-display: swap`).
3. **Bundle Minimization:**
   - Modular icons, no bulky third-party animation or component frameworks.

---

## 3. Web Accessibility (WCAG 2.2 AA)

### 3.1 Color Contrast
- Default text on white canvas: `#000000` on `#FFFFFF` (Contrast 21:1 - Pass AAA).
- Muted body text: `#666666` on `#FFFFFF` (Contrast 5.74:1 - Pass AA for normal text).
- Muted secondary text (`#777777`) is restricted to large headings or non-text decorative borders.

### 3.2 Keyboard Navigation & Focus Management
- Global Skip Link (`<SkipLink />`) targeting `#main-content`.
- Visible, high-contrast focus rings on all interactive elements:
  `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black`.
- Form inputs feature clear `<label>` associations and `aria-describedby` error bindings.

### 3.3 Component Accessibility Blueprints
1. **Hero Carousel:**
   - Container has `role="region"` and `aria-roledescription="carousel"`.
   - Slides have `role="group"` and `aria-roledescription="slide"`.
   - Prominent, keyboard-accessible Pause/Play toggle button.
   - Autoplay pauses automatically on hover and keyboard focus.
   - Live region (`aria-live="polite"`) is active only when manually navigated; suppressed during autoplay.
2. **Gallery Lightbox:**
   - Traps keyboard focus when opened.
   - `Escape` key closes the lightbox.
   - Left/Right arrow keys navigate gallery items.
3. **Reduced Motion:**
   - Respects `prefers-reduced-motion: reduce`: all transitions become instantaneous and carousels remain static.
