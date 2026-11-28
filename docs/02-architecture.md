# Architecture & System Design

## 1. Technology Stack
- **Framework:** Next.js 14+ (App Router) with TypeScript (Strict mode enabled).
- **Styling:** Tailwind CSS with custom brand design tokens; no third-party UI component suites (custom accessible headless components).
- **Database & ORM:** Prisma ORM with SQLite (local development) and PostgreSQL (production).
- **Authentication:** Auth.js (NextAuth v5 / Credentials Provider) with bcrypt password hashing.
- **Validation:** Zod schemas shared between client forms and server route handlers / actions.
- **Form Handling:** React Hook Form with `@hookform/resolvers/zod`.
- **Media Processing:** `sharp` for image resizing, format conversion (WebP/AVIF), and thumbnail generation.
- **Email Notifications:** Nodemailer supporting custom SMTP or transactional email providers.
- **Testing:**
  - Unit tests: Vitest (`tests/unit/`).
  - E2E smoke journeys: Playwright (`tests/e2e/`).

## 2. Directory Structure

```text
catwall-web/
├── .agent/
│   ├── rules/
│   │   └── catwall-rules.md
│   └── skills/
│       └── catwall-builder/
│           └── SKILL.md
├── docs/
│   ├── 01-requirements.md
│   ├── 02-architecture.md
│   ├── 03-data-model.md
│   ├── 04-routes-and-pages.md
│   ├── 05-design-system.md
│   ├── 06-calculator-spec.md
│   ├── 07-enquiry-spec.md
│   ├── 08-admin-spec.md
│   ├── 09-seo-performance-a11y.md
│   ├── 10-test-plan.md
│   └── PLACEHOLDERS.md
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── seed-data/
│       └── provinces-districts.json
├── public/
│   ├── brand/
│   ├── placeholders/
│   └── uploads/ (gitignored in production)
├── scripts/
│   └── feature-check.mjs
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── cost-calculator/page.tsx
│   │   │   ├── insights/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   └── terms/page.tsx
│   │   ├── admin/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── settings/page.tsx
│   │   │   ├── pricing/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── case-studies/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── enquiries/page.tsx
│   │   │   └── media/page.tsx
│   │   ├── api/
│   │   │   ├── estimate/route.ts
│   │   │   ├── enquiries/route.ts
│   │   │   ├── upload/route.ts
│   │   │   └── auth/[...nextauth]/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── admin/
│   │   ├── blog/
│   │   ├── calculator/
│   │   ├── forms/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── projects/
│   │   ├── services/
│   │   └── ui/
│   ├── content/
│   │   └── copy.ts
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── data/
│   │   ├── db.ts
│   │   ├── email/
│   │   ├── format.ts
│   │   ├── nepal/
│   │   ├── pricing/
│   │   ├── rate-limit.ts
│   │   ├── seo/
│   │   ├── storage/
│   │   └── validation/
│   └── types/
├── tests/
│   ├── e2e/
│   └── unit/
├── .env.example
├── .gitignore
├── DOCUMENTATION.md
├── FEATURES.md
├── package.json
├── PRD.md
├── PROGRESS.md
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```

## 3. Data Flow Architecture

### 3.1 Public Content Reads
```
[User Browser]
       │
       ▼ (Server Request)
[Next.js Server Component]
       │
       ▼ (calls typed function)
[src/lib/data/*.ts]
       │
       ▼ (queries Prisma with published filter)
[Database (PostgreSQL / SQLite)]
```
- **Key Principles:**
  - Public pages are React Server Components (RSC).
  - Data queries execute via `src/lib/data/*.ts` with explicit TypeScript types.
  - Public queries strictly enforce `where: { published: true }`.
  - Revalidation is enabled via `revalidateTag()` upon administrative mutation.

### 3.2 Public Cost Estimation
```
[User Browser: Calculator Wizard UI]
       │
       │ (Step 1-4 collected in client state)
       ▼ POST { categoryId, area, unit, tierId, selectedAddons }
[POST /api/estimate]
       │
       ├─► [Zod Validation]
       ├─► [src/lib/pricing/estimate.ts]
       │       │
       │       ├─► Fetch active rates & multipliers from DB
       │       ├─► Calculate Base = Area * Rate
       │       ├─► Add Option Charges
       │       ├─► Calculate Range = [Total * (1 - Spread), Total * (1 + Spread)]
       │       └─► Format NPR with Nepali numbering
       │
       ├─► Save EstimateRecord (UUID, inputs, breakdown, rateVersion)
       ▼
[Response JSON: { estimateId, range, breakdown, assumptions, disclaimer }]
```
- **Security:** Rates never cross over to the client browser. Zero-rate configurations fail safely.

### 3.3 Enquiry Submission
```
[User Browser: Enquiry Form]
       │
       │ POST FormData / JSON
       ▼
[POST /api/enquiries]
       │
       ├─► [Honeypot & Time-to-Submit Verification]
       ├─► [In-Memory / KV Rate Limiter] (max 5/hr per IP)
       ├─► [Zod Schema Validation (src/lib/validation/enquiry.ts)]
       ├─► [Database Transaction: Create Enquiry + Attachments]
       ├─► [Asynchronous Email Trigger (Admin Notice + User Acknowledgment)]
       ▼
[Response JSON: { success: true, referenceNumber: "CAT-YYYYMM-XXXX" }]
```

## 4. Security Model

1. **Authentication:**
   - Role-Based Access Control (`ADMIN`, `EDITOR`).
   - Session tokens signed with HMAC / JWT secret.
   - Credentials hashed using `bcrypt` (minimum 10 salt rounds).
2. **Authorization & Route Protection:**
   - Edge Middleware (`src/middleware.ts`) protects all `/admin/*` routes (except `/admin/login`).
   - Secondary guard: In-handler authentication checks in every admin API route and Server Action.
3. **Data Protection & Sanitization:**
   - SQL Injection prevented via Prisma parameterized queries.
   - XSS mitigated by React JSX escaping and DOMPurify on any rich-text rendering.
   - CSRF mitigated through Next.js built-in Server Action action IDs and SameSite cookies.
4. **File Upload Security:**
   - Whitelist MIME types: `application/pdf`, `image/jpeg`, `image/png`, `image/webp`.
   - Max file size: 10 MB per file, max 5 files.
   - Files are stored with cryptographically random UUID names; original file names are stored in metadata only.
   - Storage outside the public web root in production, or served via sandboxed media handler.
5. **Rate Limiting & Spam Prevention:**
   - Public form rate limit: 5 requests per hour per IP.
   - Minimum submission time: 3 seconds.
   - Honeypot input `website` hidden via CSS; rejected if populated.

## 5. Storage Provider Abstraction
```typescript
export interface StorageProvider {
  uploadFile(file: Buffer, mimeType: string, originalName: string): Promise<{ key: string; url: string }>;
  deleteFile(key: string): Promise<boolean>;
  getDownloadUrl(key: string): Promise<string>;
}
```
- In development: `LocalStorageProvider` writes to `public/uploads/` (gitignored).
- In production: `S3StorageProvider` (AWS S3, Cloudflare R2, or MinIO).

## 6. Nepal Localization Strategy
- **Currency:** NPR (Nepalese Rupee) formatted with Lakhs and Crores digit grouping (e.g. `NPR 1,25,00,000`).
- **Phone:** Nepal country code `+977`. Mobile regex: `^9[78]\d{8}$`. Landline regex with district area codes.
- **Administrative Divisions:** 7 Provinces seeded with 77 official districts.
- **Locale:** `en-NP` for dates and numbers; `lang="en"` with UTF-8 encoding.
