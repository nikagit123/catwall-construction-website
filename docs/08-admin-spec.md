# Admin Dashboard Specification

## 1. Authentication & Security
- **Path:** `/admin`
- **Login Route:** `/admin/login`
- **Protection Mechanism:**
  - Route-level middleware (`src/middleware.ts`) inspecting JWT session tokens.
  - Secondary verification in API route handlers and Server Actions.
  - Headers: `X-Robots-Tag: noindex, nofollow` on all admin responses.
- **Roles & Permissions:**
  - `ADMIN`: Full read/write access to Settings, Pricing, Projects, Blog, Enquiries, Media, and User management.
  - `EDITOR`: Read/write access to Projects, Blog, Enquiries, and Media; read-only access to Settings and Pricing.

---

## 2. Admin Modules Breakdown

### 2.1 Enquiries & Leads Module (`/admin/enquiries`)
- **Listing Screen:**
  - Search by client name, email, phone, or reference number.
  - Filter by Status (`NEW`, `CONTACTED`, `CONSULTATION_SCHEDULED`, etc.) and Project Type.
  - Sort by date descending.
  - Export to CSV functionality.
- **Detail Screen (`/admin/enquiries/[id]`):**
  - Complete lead dossier: contact details, location, requirements, uploaded files download links.
  - Linked Calculator Estimate breakdown (if originating from `/cost-calculator`).
  - Status dropdown selector (updates trigger audit log).
  - Internal Notes timeline: add private team comments with author stamp.

### 2.2 Pricing Management Module (`/admin/pricing`)
- **Categories & Tiers:**
  - Enable / disable pricing categories.
  - Configure base rates per sq ft per tier (Standard, Premium, Luxury).
  - Configure `spread` percentage (e.g. 0.10 for $\pm 10\%$).
  - Configure `needs_review` safety toggle: if checked, public calculator refuses calculation and advises manual quote.
- **Additional Charges:**
  - Manage dynamic options: Lump sum, Per Sq Ft, or Percentage add-ons.
- **Calculator Questions:**
  - Configure dynamic questions in Step 4 of the calculator wizard.

### 2.3 Projects & Portfolio Module (`/admin/projects`)
- **Listing Screen:**
  - Table of projects with cover thumbnail, category, location, completion year, and published status.
  - Bulk publish / unpublish actions.
- **Project Editor (`/admin/projects/[id]` or `/new`):**
  - Basic Info: Title, slug generator, category selector, location (Province, District, Area).
  - Scope: Area value & unit, services list, completion year.
  - Narrative Sections: Overview, Client Brief, Planning, Structural Execution, Final Outcome.
  - Gallery Manager: Multi-file uploader, drag-and-drop reordering, alt text fields.
  - Case Study Integration: Dedicated tab for Challenges, Engineered Solution, and Results.
  - Before / After image uploader with interactive comparison preview.

### 2.4 Blog / Insights Module (`/admin/blog`)
- **Article Manager:**
  - Title, slug, category selector, cover image.
  - Excerpt and rich text / Markdown content editor.
  - Estimated reading time calculator.
  - SEO metadata fields (custom title and meta description).
  - Publication status: Draft, Published, Scheduled.

### 2.5 General Settings Module (`/admin/settings`)
- **Company Information:** Business name, tagline ("Build Your Dreams"), office physical address, official email, phone numbers.
- **WhatsApp Integration:** WhatsApp business phone number, default initial message template.
- **Operating Regions:** Manage list of serviced districts in Nepal.
- **Hero Carousel Manager:**
  - Upload 3–5 slides, set headlines, secondary CTAs, priority order, and active toggles.
- **Legal & Disclaimers:** Official quotation disclaimer text, unit conversion factor (`sq_m` to `sq_ft`).

### 2.6 Media Library (`/admin/media`)
- **Asset Grid:** Visual preview of all uploaded assets with file size, dimensions, and MIME type.
- **Alt Text Management:** Accessibility requirement enforcing alt text on all media assets.
- **Asset Replacement:** Safe deletion and replacement checking for existing references in projects and blog.

---

## 3. UI/UX Standards for Admin Screens
- Data tables with pagination (20 items per page), search debounce (300ms), and empty state designs.
- Destructive actions (delete project, delete media) require explicit confirmation dialogs.
- Optimistic UI updates with toast notifications for success/error feedback.
- Audit trail logged on every mutation: `AuditLog` table stores user ID, action, timestamp, and entity ID.
