# CATWALL Web Platform

> Premium construction and luxury interiors brand, Nepal.
> Tagline: **Build Your Dreams**

---

## 1. Overview
CATWALL is a bespoke architectural construction and interior design web application built for the Nepalese market. The platform features an interactive cost estimation wizard, lead acquisition pipeline, portfolio with integrated case studies, architectural insights blog, and an administrative CMS.

## 2. Technology Stack
- **Framework:** Next.js 14+ (App Router, React Server Components)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS (Custom brand tokens, zero gradients/glassmorphism)
- **ORM & Database:** Prisma with SQLite (local development) and PostgreSQL (production)
- **Authentication:** Auth.js (Credentials provider with bcrypt password hashing)
- **Validation:** Zod schemas shared between client and server
- **Forms:** React Hook Form with `@hookform/resolvers/zod`
- **Email:** Nodemailer (SMTP / transactional provider)
- **Image Processing:** Sharp
- **Testing:** Vitest (Unit) and Playwright (E2E Smoke Tests)

## 3. Governance and Feature Gate
The project follows strict phase-gated governance via `FEATURES.md`, `PROGRESS.md`, and `DOCUMENTATION.md`.

### Core Workflow Commands:
- `npm run feature:check` - Validates the complete feature registry.
- `npm run feature:next` - Displays the next pending feature.
- `npm run feature:gate -- F-0XX` - Verifies that check criteria and files are defined before implementing code.
- `npm run feature:verify -- F-0XX` - Executes the automated check command for a feature.

## 4. Development Setup

### Prerequisites
- Node.js v18+ (tested on Node v20/v24)
- npm or pnpm

### Quickstart
1. Clone the repository:
   ```bash
   git clone <repo-url> catwall-web
   cd catwall-web
   ```
2. Copy environment template:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Initialize database and seed data:
   ```bash
   npx prisma migrate dev --name init
   npm run db:seed
   ```
5. Start development server:
   ```bash
   npm run dev
   ```

## 5. Build & Test Commands
- `npm run lint` - Static code analysis.
- `npm run typecheck` - TypeScript strict compiler verification (`tsc --noEmit`).
- `npm run test` - Unit tests with Vitest.
- `npm run test:e2e` - Playwright smoke tests.
- `npm run build` - Production bundle build.

## 6. Project Documentation
Detailed specifications reside in the `docs/` folder:
- [01-requirements.md](docs/01-requirements.md): Master specification and acceptance criteria.
- [02-architecture.md](docs/02-architecture.md): System data flow and security model.
- [03-data-model.md](docs/03-data-model.md): Detailed Prisma entities and relations.
- [04-routes-and-pages.md](docs/04-routes-and-pages.md): Route table and page breakdowns.
- [05-design-system.md](docs/05-design-system.md): Tokens, typography, and motion rules.
- [06-calculator-spec.md](docs/06-calculator-spec.md): Estimation formula and API contract.
- [07-enquiry-spec.md](docs/07-enquiry-spec.md): Form validation, statuses, and email triggers.
- [08-admin-spec.md](docs/08-admin-spec.md): CMS modules and permissions.
- [09-seo-performance-a11y.md](docs/09-seo-performance-a11y.md): Accessibility, SEO, and CWV standards.
- [10-test-plan.md](docs/10-test-plan.md): Test matrix and manual checklists.
- [PLACEHOLDERS.md](docs/PLACEHOLDERS.md): Pending client assets and real data.
