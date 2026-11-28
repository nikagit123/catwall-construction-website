# CATWALL Data Model Specification

This document details all 22 entities in the Prisma schema, their field definitions, data types, constraints, and relational mappings.

## 1. Authentication & Users

### User
Internal administrators and editorial staff.
- `id`: String (UUID / CUID), Primary Key
- `email`: String, Unique, Not Null
- `passwordHash`: String, Not Null
- `name`: String, Not Null
- `role`: Enum (`ADMIN`, `EDITOR`), Default `ADMIN`
- `isActive`: Boolean, Default `true`
- `lastLoginAt`: DateTime, Nullable
- `createdAt`: DateTime, Default `now()`
- `updatedAt`: DateTime, UpdatedAt
- *Relations:*
  - `articles`: Article[]
  - `auditLogs`: AuditLog[]
  - `enquiryNotes`: EnquiryNote[]

## 2. Configuration & Site Settings

### Setting
Global site settings stored as key-value pairs or structured fields.
- `id`: String, Primary Key (e.g., "global")
- `businessName`: String, Default "CATWALL"
- `tagline`: String, Default "Build Your Dreams"
- `phone`: String, Not Null (`[PLACEHOLDER]`)
- `whatsappNumber`: String, Not Null (`[PLACEHOLDER]`)
- `whatsappMessage`: String, Default "Hello CATWALL, I am interested in your construction and interior services. I would like to discuss a project."
- `email`: String, Not Null (`[PLACEHOLDER]`)
- `officeAddress`: String, Not Null (`[PLACEHOLDER]`)
- `operatingLocations`: String (JSON array or comma-delimited districts)
- `socialLinks`: String (JSON: facebook, instagram, linkedin)
- `calculatorDisclaimer`: String (Default disclaimer text)
- `unitConversionFactor`: Float, Default 10.7639 (sq m to sq ft)
- `updatedAt`: DateTime, UpdatedAt

### HeroSlide
Full-bleed carousel slides managed by admin.
- `id`: String, Primary Key
- `headline`: String, Default "Building Spaces. Creating Legacies."
- `subtitle`: String, Nullable
- `imageUrl`: String, Not Null
- `altText`: String, Not Null
- `ctaPrimaryText`: String, Default "Explore Our Projects"
- `ctaPrimaryLink`: String, Default "/projects"
- `ctaSecondaryText`: String, Default "Start Your Project"
- `ctaSecondaryLink`: String, Default "/contact"
- `sortOrder`: Int, Default 0
- `isActive`: Boolean, Default true
- `createdAt`: DateTime, Default `now()`
- `updatedAt`: DateTime, UpdatedAt

## 3. Services & Content

### Service
The 5 core service offerings.
- `id`: String, Primary Key
- `title`: String, Unique, Not Null
- `slug`: String, Unique, Not Null
- `shortDescription`: String, Not Null
- `fullDescription`: String, Not Null (Text)
- `scopeBullets`: String (JSON array of strings)
- `imageUrl`: String, Not Null
- `iconName`: String, Nullable
- `sortOrder`: Int, Default 0
- `isActive`: Boolean, Default true
- `createdAt`: DateTime, Default `now()`
- `updatedAt`: DateTime, UpdatedAt

## 4. Projects, Case Studies & Media

### ProjectCategory
Categories for portfolio filtering.
- `id`: String, Primary Key
- `name`: String, Unique (e.g. "Residential", "Commercial", "Interior", "Renovation")
- `slug`: String, Unique
- `description`: String, Nullable
- *Relations:*
  - `projects`: Project[]

### Project
Completed or ongoing portfolio works.
- `id`: String, Primary Key
- `title`: String, Not Null
- `slug`: String, Unique, Not Null
- `categoryId`: String, Foreign Key -> ProjectCategory.id
- `coverImageUrl`: String, Not Null
- `provinceId`: String, Nullable -> Province.id
- `districtId`: String, Nullable -> District.id
- `locationArea`: String, Not Null (e.g. "Jhamsikhel, Lalitpur")
- `completionYear`: Int, Not Null
- `areaValue`: Float, Not Null
- `areaUnit`: String, Default "sq ft"
- `servicesProvided`: String (JSON array of strings)
- `overview`: String, Not Null (Text)
- `clientRequirements`: String, Nullable (Text)
- `designPlanning`: String, Nullable (Text)
- `executionProcess`: String, Nullable (Text)
- `finalOutcome`: String, Nullable (Text)
- `featured`: Boolean, Default false
- `published`: Boolean, Default false
- `createdAt`: DateTime, Default `now()`
- `updatedAt`: DateTime, UpdatedAt
- *Relations:*
  - `category`: ProjectCategory
  - `province`: Province
  - `district`: District
  - `images`: ProjectImage[]
  - `caseStudy`: CaseStudy?

### ProjectImage
Gallery images for project detail and lightbox.
- `id`: String, Primary Key
- `projectId`: String, Foreign Key -> Project.id (onDelete Cascade)
- `imageUrl`: String, Not Null
- `caption`: String, Nullable
- `altText`: String, Not Null
- `sortOrder`: Int, Default 0

### CaseStudy
Detailed case study with before/after comparisons attached to a Project.
- `id`: String, Primary Key
- `projectId`: String, Unique, Foreign Key -> Project.id (onDelete Cascade)
- `challenge`: String, Not Null (Text)
- `solution`: String, Not Null (Text)
- `results`: String, Not Null (Text)
- `beforeImageUrl`: String, Nullable
- `afterImageUrl`: String, Nullable
- `beforeLabel`: String, Default "Before"
- `afterLabel`: String, Default "After"
- `createdAt`: DateTime, Default `now()`
- `updatedAt`: DateTime, UpdatedAt

### Media
Central media library uploads.
- `id`: String, Primary Key
- `fileName`: String, Not Null
- `storedKey`: String, Unique, Not Null
- `fileUrl`: String, Not Null
- `mimeType`: String, Not Null
- `sizeBytes`: Int, Not Null
- `altText`: String, Not Null
- `uploadedBy`: String, Nullable
- `createdAt`: DateTime, Default `now()`

## 5. Blog & Insights

### BlogCategory
- `id`: String, Primary Key
- `name`: String, Unique, Not Null
- `slug`: String, Unique, Not Null
- *Relations:*
  - `articles`: Article[]

### Article
Educational articles for `/insights`.
- `id`: String, Primary Key
- `title`: String, Not Null
- `slug`: String, Unique, Not Null
- `categoryId`: String, Foreign Key -> BlogCategory.id
- `coverImageUrl`: String, Not Null
- `excerpt`: String, Not Null (max 300 chars)
- `content`: String, Not Null (Markdown or sanitized HTML)
- `readingTimeMinutes`: Int, Default 5
- `seoTitle`: String, Nullable
- `seoDescription`: String, Nullable
- `authorId`: String, Nullable -> User.id
- `published`: Boolean, Default false
- `publishedAt`: DateTime, Nullable
- `createdAt`: DateTime, Default `now()`
- `updatedAt`: DateTime, UpdatedAt
- *Relations:*
  - `category`: BlogCategory
  - `author`: User

## 6. Pricing & Cost Calculator

### PricingCategory
Matches calculator services (e.g., Residential Construction, Commercial Construction, Interior Design, Renovation).
- `id`: String, Primary Key
- `name`: String, Unique, Not Null
- `slug`: String, Unique, Not Null
- `isActive`: Boolean, Default true
- `sortOrder`: Int, Default 0
- *Relations:*
  - `tiers`: PricingTier[]
  - `rates`: PricingRate[]
  - `calculatorFields`: CalculatorField[]

### PricingTier
Quality tiers (Standard, Premium, Luxury).
- `id`: String, Primary Key
- `name`: String, Not Null (e.g. "Standard", "Premium", "Luxury")
- `slug`: String, Not Null
- `description`: String, Nullable
- `sortOrder`: Int, Default 0
- *Relations:*
  - `rates`: PricingRate[]

### PricingRate
Base rate per square foot for a given Category and Tier.
- `id`: String, Primary Key
- `categoryId`: String, Foreign Key -> PricingCategory.id
- `tierId`: String, Foreign Key -> PricingTier.id
- `ratePerSqFt`: Float, Default 0.0 (Flagged needs_review)
- `spread`: Float, Default 0.10 (e.g., +/- 10% range)
- `needsReview`: Boolean, Default true
- `version`: Int, Default 1
- `updatedAt`: DateTime, UpdatedAt
- *Unique Constraint:* `[categoryId, tierId, version]`

### AdditionalCharge
Option items (e.g. False ceiling, Premium paint, Structural lift).
- `id`: String, Primary Key
- `name`: String, Not Null
- `code`: String, Unique, Not Null
- `chargeType`: Enum (`PER_SQFT`, `FIXED_LUMP_SUM`, `PERCENTAGE`)
- `value`: Float, Default 0.0
- `isActive`: Boolean, Default true
- `needsReview`: Boolean, Default true

### CalculatorField
Dynamic questions presented in Step 4 of the Calculator Wizard.
- `id`: String, Primary Key
- `categoryId`: String, Foreign Key -> PricingCategory.id
- `label`: String, Not Null
- `fieldKey`: String, Not Null
- `fieldType`: Enum (`SELECT`, `NUMBER`, `BOOLEAN`, `RADIO`)
- `options`: String, Nullable (JSON options with additional charges)
- `defaultValue`: String, Nullable
- `sortOrder`: Int, Default 0
- `isRequired`: Boolean, Default false

### EstimateRecord
Persisted record of every computed estimate for administrative audit and quotation handoff.
- `id`: String, Primary Key (UUID)
- `referenceCode`: String, Unique, Not Null (e.g. "EST-2026-XXXX")
- `categoryId`: String, Foreign Key -> PricingCategory.id
- `tierId`: String, Foreign Key -> PricingTier.id
- `areaInput`: Float, Not Null
- `areaUnit`: String, Not Null
- `areaSqFt`: Float, Not Null
- `selectedOptions`: String (JSON of selected add-ons)
- `ratePerSqFt`: Float, Not Null
- `baseEstimateNpr`: Float, Not Null
- `additionalCostNpr`: Float, Not Null
- `totalEstimateNpr`: Float, Not Null
- `minRangeNpr`: Float, Not Null
- `maxRangeNpr`: Float, Not Null
- `rateVersion`: Int, Not Null
- `createdAt`: DateTime, Default `now()`
- *Relations:*
  - `enquiries`: Enquiry[]

## 7. Enquiries & Leads

### Enquiry
Lead submissions from `/contact` and `/cost-calculator`.
- `id`: String, Primary Key (UUID)
- `referenceNumber`: String, Unique, Not Null (e.g. "CAT-2026-XXXX")
- `projectType`: String, Not Null
- `provinceId`: String, Nullable -> Province.id
- `districtId`: String, Nullable -> District.id
- `locationArea`: String, Not Null
- `areaValue`: Float, Nullable
- `areaUnit`: String, Nullable
- `projectStatus`: String, Not Null
- `description`: String, Not Null (Text)
- `preferredStyle`: String, Nullable
- `budgetRange`: String, Nullable
- `expectedStartDate`: String, Nullable
- `floorsCount`: Int, Nullable
- `fullName`: String, Not Null
- `email`: String, Not Null
- `phone`: String, Not Null
- `company`: String, Nullable
- `preferredContactMethod`: Enum (`PHONE`, `WHATSAPP`, `EMAIL`), Default `PHONE`
- `status`: Enum (`NEW`, `CONTACTED`, `CONSULTATION_SCHEDULED`, `ESTIMATION_IN_PROGRESS`, `PROPOSAL_SENT`, `CONVERTED`, `CLOSED`), Default `NEW`
- `estimateRecordId`: String, Nullable, Foreign Key -> EstimateRecord.id
- `ipAddress`: String, Nullable
- `userAgent`: String, Nullable
- `createdAt`: DateTime, Default `now()`
- `updatedAt`: DateTime, UpdatedAt
- *Relations:*
  - `estimateRecord`: EstimateRecord?
  - `attachments`: EnquiryAttachment[]
  - `notes`: EnquiryNote[]

### EnquiryAttachment
Uploaded plan documents, images, or drawings.
- `id`: String, Primary Key
- `enquiryId`: String, Foreign Key -> Enquiry.id (onDelete Cascade)
- `originalFileName`: String, Not Null
- `storedKey`: String, Not Null
- `fileUrl`: String, Not Null
- `mimeType`: String, Not Null
- `sizeBytes`: Int, Not Null
- `createdAt`: DateTime, Default `now()`

### EnquiryNote
Internal CRM commentary by admins.
- `id`: String, Primary Key
- `enquiryId`: String, Foreign Key -> Enquiry.id (onDelete Cascade)
- `authorId`: String, Foreign Key -> User.id
- `content`: String, Not Null (Text)
- `createdAt`: DateTime, Default `now()`

## 8. Nepal Geography

### Province
- `id`: String, Primary Key (e.g. "PR-01" to "PR-07")
- `name`: String, Unique, Not Null (e.g. "Koshi", "Bagmati")
- `nepaliName`: String, Nullable
- `sortOrder`: Int, Default 0
- *Relations:*
  - `districts`: District[]

### District
- `id`: String, Primary Key
- `provinceId`: String, Foreign Key -> Province.id
- `name`: String, Unique, Not Null (e.g. "Kathmandu", "Lalitpur", "Kaski")
- `nepaliName`: String, Nullable
- *Relations:*
  - `province`: Province

## 9. System & Audit

### AuditLog
Administrative action tracking for compliance.
- `id`: String, Primary Key
- `userId`: String, Foreign Key -> User.id
- `action`: String, Not Null (e.g. "CREATE_PROJECT", "UPDATE_PRICING", "DELETE_ENQUIRY")
- `entityType`: String, Not Null
- `entityId`: String, Not Null
- `details`: String, Nullable (JSON delta)
- `ipAddress`: String, Nullable
- `createdAt`: DateTime, Default `now()`
