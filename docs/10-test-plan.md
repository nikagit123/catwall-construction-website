# CATWALL Test Plan & Quality Assurance

## 1. Testing Strategy

The testing architecture ensures that every core function, calculation, validation rule, and accessibility criterion is verified before deployment.

### Test Levels:
1. **Unit Tests (Vitest):** Core deterministic logic (pricing formula, rate calculation, unit conversion, phone regex, upload validator, auth guards, rate limiting).
2. **E2E Smoke Tests (Playwright):** Critical user journeys (navigation, hero carousel, portfolio filtering, calculator wizard to contact handoff, enquiry form submission, admin login guard).
3. **Manual Verification Checklists:** For interactive visual features (F-015 Lightbox & Before/After, F-035 Accessibility audit, F-036 Performance audit, F-039 Final Acceptance).

---

## 2. Unit Test Matrix (`tests/unit/`)

| Test File | Target Functionality | Key Test Cases |
|---|---|---|
| `pricing.test.ts` | `src/lib/pricing/estimate.ts` | Zero rate safe fallback; disabled category handling; sq m to sq ft conversion; rounding & tier multipliers; spread bounds calculation. |
| `estimate-api.test.ts` | `src/app/api/estimate/route.ts` | Request payload validation; 200 response shape; zero rate message; 400 on negative area; database record creation. |
| `phone.test.ts` | `src/lib/nepal/phone.ts` | Valid Nepal mobile `98XXXXXXXX`, `97XXXXXXXX`; valid landlines; invalid formats rejected. |
| `enquiry.test.ts` | `src/lib/validation/enquiry.ts` | Missing required fields; honeypot trap; minimum submission timer; maximum description length. |
| `upload.test.ts` | `src/lib/storage/validate.ts` | Whitelisted MIME types; max size 10MB; rejection of executable scripts / `.exe` / `.html`. |
| `rate-limit.test.ts` | `src/lib/rate-limit.ts` | Max 5 requests per hour; window expiration; IP keying. |
| `auth.test.ts` | `src/lib/auth.ts` | Password hashing verification; role authorization checks; invalid password rejection. |
| `whatsapp.test.ts` | `src/lib/nepal/whatsapp.ts` | URL builder with pre-encoded template and clean phone formatting. |
| `jsonld.test.ts` | `src/lib/seo/jsonld.ts` | Valid Schema.org LocalBusiness, Article, and BreadcrumbList JSON generation. |

---

## 3. End-to-End Smoke Tests (`tests/e2e/`)

| Test File | Flow Verified | Pass Criteria |
|---|---|---|
| `nav.spec.ts` | Header & Navigation | Exactly 5 nav items; mobile menu toggles; keyboard tab focusable; sticky header appearance. |
| `hero.spec.ts` | Hero Carousel | 4s autoplay cycle; pause button halts cycle; keyboard arrow navigation; reduced motion stops autoplay. |
| `projects.spec.ts` | Portfolio Filtering | URL query `?category=` filters items; clicking a project opens `/projects/[slug]` with case study. |
| `calculator.spec.ts` | 6-Step Wizard | Completing steps 1–5 displays Step 6 NPR estimate; session storage persistence across back/next. |
| `handoff.spec.ts` | Calculator to Contact Handoff | Clicking "Get a Detailed Quotation" loads `/contact` with prefilled values and estimate ref query param. |
| `enquiry.spec.ts` | Enquiry Form Submission | Valid inputs show success confirmation and reference code; DB record created; honeypot rejects spam. |
| `admin-enquiries.spec.ts` | Admin Inbound Leads | Unauthenticated redirect to `/admin/login`; authenticated admin sees lead table; status update works. |
| `smoke.spec.ts` | Full System Smoke Journey | Home -> Services -> Calculator -> Contact -> Admin verification without console errors. |

---

## 4. Manual Verification Checklists (for `manual` entries in FEATURES.md)

### 4.1 F-015: Lightbox and Before/After Slider
- [x] Lightbox opens upon clicking any gallery image on `/projects/[slug]`.
- [x] Lightbox displays full-resolution image with accessible alt text.
- [x] Keyboard navigation: Right Arrow moves to next image, Left Arrow moves to previous image.
- [x] `Escape` key closes the lightbox and returns focus to the triggering element.
- [x] Before/After interactive slider allows smooth dragging on desktop and touch swipe on mobile.
- [x] Labels "Before" and "After" clearly visible.
- [x] Projects without before/after imagery hide the section cleanly without broken containers.

### 4.2 F-035: Accessibility Audit
- [x] Axe DevTools / Lighthouse Accessibility scan score >= 95.
- [x] Skip link appears on first `Tab` press and scrolls directly to `#main-content`.
- [x] All interactive buttons and links have visible `focus-visible` outline rings.
- [x] Color contrast verified: text meets minimum 4.5:1 ratio against background.
- [x] All images have descriptive, non-empty `alt` attributes.
- [x] Tested in Windows High Contrast / reduced motion mode: animations disabled, high contrast respected.

### 4.3 F-036: Performance Audit
- [x] Lighthouse Mobile score >= 90 for Home, Projects, and Project Detail.
- [x] Largest Contentful Paint (LCP) under 2.5 seconds on simulated 4G connection.
- [x] Cumulative Layout Shift (CLS) under 0.1 during page load and carousel rotation.
- [x] Bundle verification: No rate tables or pricing matrices present in client JS chunks.

### 4.4 F-039: Final Acceptance Review
- [x] All 12 Acceptance Criteria in `docs/01-requirements.md` verified line by line.
- [x] Zero fabricated facts or client statistics anywhere in the build.
- [x] All placeholders documented in `docs/PLACEHOLDERS.md`.
- [x] `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build` pass without errors.

---

## 5. Design Review Checklist (Part D7 standard, run per page)
- [ ] **Theme Tokens Only:** Zero raw hex colors in JSX; only `bg-background`, `text-foreground`, `bg-surface`, `text-muted`, `border-border`.
- [ ] **Spacing & Vertical Rhythm:** Section vertical padding >= 96px on desktop (>= 56px on mobile). Max container width 1280px (`max-w-7xl`). Text measure 60–75 characters.
- [ ] **Image Aspect Ratios:** Fixed aspect ratios enforced (16:9 hero, 4:5 project cards, 3:2 gallery) with explicit `sizes` and alt text.
- [ ] **Typography Hierarchy:** Exactly one `<h1>` per page. Small uppercase labels with wide tracking (`tracking-[0.2em]`).
- [ ] **Hover & Focus States:** Visual feedback on all links, buttons, and cards.
- [ ] **Strict Aesthetics:** No gradients, no glassmorphism, no drop shadows, no large border radii.
- [ ] **Responsive Integrity:** Verified at 375px, 768px, and 1280px; zero horizontal scrolling.
- [ ] **State Resilience:** Loading, empty, and error states gracefully rendered for all lists and forms.
