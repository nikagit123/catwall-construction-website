# Client Placeholders & Pending Assets

This document catalogs every placeholder item across the platform that requires verified assets, credentials, or factual content from the client (CATWALL Management). In accordance with project governance, no company facts, numbers, certifications, or prices have been fabricated.

| Item ID | Category | Current Placeholder Value | Description / Required Asset | Location in Codebase |
|---|---|---|---|---|
| `PL-01` | Brand Identity | Text wordmark "CATWALL" | Official brand logo (high-res SVG vector and transparent PNG for dark/light backgrounds) | `public/brand/logo.svg`, `public/brand/logo.png` |
| `PL-02` | Media / Photos | Neutral grey architectural placeholder blocks | High-resolution photography of completed residential and commercial projects | `public/placeholders/`, `Project.coverImageUrl`, `HeroSlide.imageUrl` |
| `PL-03` | Pricing Rates | `0.00` NPR per sq ft (flagged `needs_review: true`) | Official base rate tables per sq ft for Standard, Premium, and Luxury tiers across all 5 services | `prisma/seed.ts`, `PricingRate.ratePerSqFt` |
| `PL-04` | Pricing Add-ons | `0.00` NPR (flagged `needs_review: true`) | Approved pricing values and formulas for optional extras (false ceilings, elevators, custom cabinetry) | `prisma/seed.ts`, `AdditionalCharge.value` |
| `PL-05` | Pricing Spread | `0.10` ($\pm 10\%$) | Client-approved percentage tolerance for indicative cost ranges | `PricingRate.spread` |
| `PL-06` | Contact Details | `+977 1 XXXXXXX` / `98XXXXXXXX` | Official customer support and inquiry phone number in Nepal | `Setting.phone`, `copy.ts` |
| `PL-07` | WhatsApp Business | `+977 98XXXXXXXX` | Verified WhatsApp Business number receiving inbound client chats | `Setting.whatsappNumber`, `copy.ts` |
| `PL-08` | Office Address | `[PLACEHOLDER: Physical Office Address, Kathmandu, Nepal]` | Physical headquarters/office address for footer, contact page, and Schema.org LocalBusiness | `Setting.officeAddress`, `copy.ts`, `jsonld.ts` |
| `PL-09` | Official Email | `info@catwall.com.np` | Official general inquiry and administrative notification email address | `Setting.email`, `NOTIFICATION_EMAIL` |
| `PL-10` | Operating Districts | Kathmandu, Lalitpur, Bhaktapur | Official list of districts and municipalities where CATWALL currently operates | `Setting.operatingLocations`, `copy.ts` |
| `PL-11` | Social Links | Facebook, Instagram, LinkedIn placeholders | Official company social media profile URLs | `Setting.socialLinks`, `copy.ts` |
| `PL-12` | Company Credentials | Omitted (qualitative statements only) | Any specific engineering registrations, PEC affiliations, government licenses, or awards | `About` page, `PRD.md` |
| `PL-13` | Email Infrastructure | Simulated console logging | Production SMTP host, port, username, and password (or Resend API key) for dispatching lead emails | `.env`, `src/lib/email/send.ts` |
| `PL-14` | Cloudflare Turnstile | Bypassed if keys unset | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` for production bot protection | `.env`, `EnquiryForm.tsx` |
| `PL-15` | Domain & Hosting | `localhost:3000` | Target production domain name (e.g., `catwall.com.np`) for canonical URLs and sitemap | `.env`, `next.config.mjs`, `sitemap.ts` |
