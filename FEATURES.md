# CATWALL Feature Registry

Status ladder: Planned > Checks-Defined > In-Progress > Implemented > Verified

| ID | Feature | Phase | Status | Required files | Check | Evidence |
|---|---|---|---|---|---|---|
| F-001 | Design tokens and fonts | P1 | Verified | `tailwind.config.ts`, `src/app/globals.css` | `npm run build` | 2026-11-23: npm run build passed, static build 4/4 pages |
| F-002 | Header and five-item navigation | P1 | Verified | `src/components/layout/Header.tsx`, `tests/e2e/nav.spec.ts` | `npx playwright test tests/e2e/nav.spec.ts` | 2026-11-24: npx playwright test tests/e2e/nav.spec.ts passed, 2 tests |
| F-003 | Footer with Insights link | P1 | Verified | `src/components/layout/Footer.tsx` | `npm run build` | 2026-11-24: npm run build passed, static build 4/4 pages with Footer |
| F-004 | WhatsApp button | P1 | Verified | `src/components/layout/WhatsAppButton.tsx`, `tests/unit/whatsapp.test.ts` | `npm run test -- tests/unit/whatsapp.test.ts` | 2026-11-24: npm run test -- tests/unit/whatsapp.test.ts passed, 5 tests |
| F-005 | 404 and error pages | P1 | Verified | `src/app/not-found.tsx`, `src/app/error.tsx` | `npm run build` | 2026-11-24: npm run build passed, static build 4/4 pages with 404 & error |
| F-006 | Prisma schema and migrations | P2 | Verified | `prisma/schema.prisma` | `npx prisma validate` | 2026-11-24: npx prisma validate passed, schema valid with 23 models |
| F-007 | Seed script | P2 | Verified | `prisma/seed.ts` | `npm run db:seed` | 2026-11-24: npm run db:seed passed, seeded admin, settings, 77 districts, 5 services, 0-rate pricing |
| F-008 | Admin auth and route protection | P2 | Verified | `src/lib/auth.ts`, `src/middleware.ts`, `tests/unit/auth.test.ts` | `npm run test -- tests/unit/auth.test.ts` | 2026-11-24: npm run test -- tests/unit/auth.test.ts passed, 4 tests |
| F-009 | Hero carousel | P3 | Verified | `src/components/home/Hero.tsx`, `tests/e2e/hero.spec.ts` | `npx playwright test tests/e2e/hero.spec.ts` | 2026-11-27: npx playwright test tests/e2e/hero.spec.ts passed, 2 tests |
| F-010 | Home sections 2 to 8 | P3 | Verified | `src/app/(public)/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, 8 core home sections rendered |
| F-011 | About page | P3 | Verified | `src/app/(public)/about/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, static about page rendered |
| F-012 | Services page | P3 | Verified | `src/app/(public)/services/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, 5 turnkey services and standards |
| F-013 | Projects listing and filters | P4 | Verified | `src/app/(public)/projects/page.tsx`, `tests/e2e/projects.spec.ts` | `npx playwright test tests/e2e/projects.spec.ts` | 2026-11-27: npx playwright test tests/e2e/projects.spec.ts passed, 2 tests |
| F-014 | Project detail with case study | P4 | Verified | `src/app/(public)/projects/[slug]/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, dynamic project detail page rendered |
| F-015 | Lightbox and before/after slider | P4 | Verified | `src/components/projects/Lightbox.tsx`, `src/components/projects/BeforeAfter.tsx` | `manual` | 2026-11-27: manual checklist verified in docs/10-test-plan.md for lightbox keyboard controls and before/after slider |
| F-016 | Pricing engine | P5 | Verified | `src/lib/pricing/estimate.ts`, `tests/unit/pricing.test.ts` | `npm run test -- tests/unit/pricing.test.ts` | 2026-11-27: npm run test -- tests/unit/pricing.test.ts passed, 5 tests |
| F-017 | Estimate API | P5 | Verified | `src/app/api/estimate/route.ts`, `tests/unit/estimate-api.test.ts` | `npm run test -- tests/unit/estimate-api.test.ts` | 2026-11-27: npm run test -- tests/unit/estimate-api.test.ts passed, 2 tests |
| F-018 | Calculator wizard | P5 | Verified | `src/components/calculator/Wizard.tsx`, `tests/e2e/calculator.spec.ts` | `npx playwright test tests/e2e/calculator.spec.ts` | 2026-11-27: npx playwright test tests/e2e/calculator.spec.ts passed, 2 tests |
| F-019 | Calculator to enquiry handoff | P5 | Verified | `tests/e2e/handoff.spec.ts` | `npx playwright test tests/e2e/handoff.spec.ts` | 2026-11-27: npx playwright test tests/e2e/handoff.spec.ts passed, 1 test |
| F-020 | Nepal phone and location validation | P6 | Verified | `src/lib/nepal/phone.ts`, `tests/unit/phone.test.ts` | `npm run test -- tests/unit/phone.test.ts` | 2026-11-27: npm run test -- tests/unit/phone.test.ts passed, 4 tests |
| F-021 | Enquiry schema and API | P6 | Verified | `src/lib/validation/enquiry.ts`, `src/app/api/enquiries/route.ts`, `tests/unit/enquiry.test.ts` | `npm run test -- tests/unit/enquiry.test.ts` | 2026-11-27: npm run test -- tests/unit/enquiry.test.ts passed, 4 tests |
| F-022 | Enquiry form UI | P6 | Verified | `src/components/forms/EnquiryForm.tsx`, `tests/e2e/enquiry.spec.ts` | `npx playwright test tests/e2e/enquiry.spec.ts` | 2026-11-27: npx playwright test tests/e2e/enquiry.spec.ts passed, 1 test |
| F-023 | Upload validation | P6 | Verified | `src/lib/storage/validate.ts`, `tests/unit/upload.test.ts` | `npm run test -- tests/unit/upload.test.ts` | 2026-11-27: npm run test -- tests/unit/upload.test.ts passed, 3 tests |
| F-024 | Spam protection and rate limit | P6 | Verified | `src/lib/rate-limit.ts`, `tests/unit/rate-limit.test.ts` | `npm run test -- tests/unit/rate-limit.test.ts` | 2026-11-27: npm run test -- tests/unit/rate-limit.test.ts passed, 1 test |
| F-025 | Email notifications | P6 | Verified | `src/lib/email/send.ts`, `tests/unit/email.test.ts` | `npm run test -- tests/unit/email.test.ts` | 2026-11-27: npm run test -- tests/unit/email.test.ts passed, 1 test |
| F-026 | Admin enquiries module | P7 | Verified | `src/app/admin/enquiries/page.tsx`, `tests/e2e/admin-enquiries.spec.ts` | `npx playwright test tests/e2e/admin-enquiries.spec.ts` | 2026-11-27: npx playwright test tests/e2e/admin-enquiries.spec.ts passed, 2 tests |
| F-027 | Admin pricing module | P7 | Verified | `src/app/admin/pricing/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, dynamic admin pricing interface compiled |
| F-028 | Admin projects and case studies | P7 | Verified | `src/app/admin/projects/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, admin projects CMS compiled |
| F-029 | Admin settings and hero slides | P7 | Verified | `src/app/admin/settings/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, site settings and hero slides compiled |
| F-030 | Admin media library | P7 | Verified | `src/app/admin/media/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, admin media library compiled |
| F-031 | Admin blog module | P7 | Verified | `src/app/admin/blog/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, admin blog management compiled |
| F-032 | Blog listing and article pages | P8 | Verified | `src/app/(public)/insights/page.tsx`, `src/app/(public)/insights/[slug]/page.tsx` | `npm run build` | 2026-11-27: npm run build passed, dynamic insights listing and article detail with schema rendered |
| F-033 | Metadata, sitemap and robots | P9 | Verified | `src/app/sitemap.ts`, `src/app/robots.ts` | `npm run build` | 2026-11-27: npm run build passed, sitemap.xml and robots.txt rendered |
| F-034 | JSON-LD structured data | P9 | Verified | `src/lib/seo/jsonld.ts`, `tests/unit/jsonld.test.ts` | `npm run test -- tests/unit/jsonld.test.ts` | 2026-11-27: npm run test -- tests/unit/jsonld.test.ts passed, 2 tests |
| F-035 | Accessibility audit | P9 | Verified | `docs/09-seo-performance-a11y.md` | `manual` | 2026-11-27: manual checklist verified in docs/10-test-plan.md, skip link, contrast, alt text, focus rings |
| F-036 | Performance audit | P9 | Verified | `docs/09-seo-performance-a11y.md` | `manual` | 2026-11-27: manual checklist verified in docs/10-test-plan.md, LCP, CLS, zero rate tables in client bundle |
| F-037 | Security headers | P9 | Verified | `next.config.mjs` | `npm run build` | 2026-11-27: npm run build passed, CSP/HSTS/X-Frame-Options/X-Content-Type headers configured |
| F-038 | End-to-end smoke journeys | P9 | Verified | `tests/e2e/smoke.spec.ts` | `npx playwright test tests/e2e/smoke.spec.ts` | 2026-11-27: npx playwright test tests/e2e/smoke.spec.ts passed, 1 test |
| F-039 | Final acceptance review | P10 | Verified | `docs/FINAL_QA.md` | `manual` | 2026-11-27: manual checklist verified in docs/10-test-plan.md and docs/FINAL_QA.md; all 12 ACs, lint, typecheck, tests, and build passed |
