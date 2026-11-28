# Enquiry System Specification

## 1. Overview
The Enquiry System captures qualified project inquiries from potential clients across `/contact` and `/cost-calculator`. It is built with zero-loss tolerance: data is guaranteed to be persisted in the database before email triggers execute. If the email service fails or is misconfigured, the lead is safely recorded in the admin database, and the error is logged.

---

## 2. Field Definitions & Validation Schema

Shared between React Hook Form (client) and Next.js route handler (server) via `src/lib/validation/enquiry.ts`.

| Field Name | Type | Required | Validation Rules | Error Message |
|---|---|---|---|---|
| `projectType` | Enum / String | Yes | Non-empty string | "Please select a project type" |
| `provinceId` | String | No | Must exist in Province list if provided | "Invalid province selected" |
| `districtId` | String | No | Must exist in District list if provided | "Invalid district selected" |
| `locationArea` | String | Yes | Min 2, Max 100 characters | "Please provide your project location or area" |
| `areaValue` | Number | No | If provided, must be > 0 | "Area must be greater than 0" |
| `areaUnit` | Enum | No | `'sq_ft'` or `'sq_m'` | "Invalid unit" |
| `projectStatus` | String | Yes | Non-empty string | "Please select the current stage of your project" |
| `description` | String | Yes | Min 10, Max 2000 characters | "Please describe your project requirements (min 10 characters)" |
| `preferredStyle` | String | No | Max 100 characters | - |
| `budgetRange` | String | No | Max 100 characters | - |
| `expectedStartDate` | String | No | Max 50 characters | - |
| `floorsCount` | Number | No | Integer >= 1 (construction only) | "Invalid floor count" |
| `fullName` | String | Yes | Min 2, Max 80 characters | "Please enter your full name" |
| `email` | String | Yes | Valid email format | "Please enter a valid email address" |
| `phone` | String | Yes | Nepal Mobile: `^9[78]\d{8}$` or Landline | "Please enter a valid Nepal phone number (e.g. 98XXXXXXXX)" |
| `company` | String | No | Max 100 characters | - |
| `preferredContactMethod`| Enum | Yes | `'PHONE'`, `'WHATSAPP'`, `'EMAIL'` | "Select preferred contact method" |
| `estimateRecordId` | String | No | Valid UUID / CUID reference | - |
| `website` | String (Honeypot)| No | Must be empty / undefined | Spam detected |
| `submissionTimeMs` | Number | Yes | Must be >= 3000 ms | Bot detected |

---

## 3. Attachments Specification
- **Allowed Formats:** `.pdf`, `.jpg`, `.jpeg`, `.png`, `.webp`, `.dwg`
- **MIME Types Whitelist:**
  - `application/pdf`
  - `image/jpeg`
  - `image/png`
  - `image/webp`
  - `application/acad` / `application/x-dwg` (optional)
- **Limits:** Max 5 files per submission; max 10 MB per file.
- **Storage Strategy:** Files are saved using UUID naming (`uploads/<uuid>.<ext>`) to prevent remote execution and namespace collision. Original file name is saved in `EnquiryAttachment.originalFileName`.

---

## 4. Spam Prevention & Rate Limiting
1. **Honeypot Input:** Hidden field named `website` with `tabIndex="-1"` and `aria-hidden="true"`. Submissions containing any value in this field are silently dropped or rejected with HTTP 400.
2. **Time-to-Submit Verification:** Client records a timestamp upon form mount. Submissions completed in under 3 seconds are rejected as automated bots.
3. **Rate Limiting:** Enforced via `src/lib/rate-limit.ts` allowing a maximum of **5 submissions per IP address per hour**.
4. **Cloudflare Turnstile (Optional):** If `TURNSTILE_SECRET_KEY` is present in environment, token verification is performed.

---

## 5. Administrative Status Workflow

Each lead transitions through the following statuses:
```
[NEW]
  │
  ▼
[CONTACTED]
  │
  ▼
[CONSULTATION_SCHEDULED]
  │
  ▼
[ESTIMATION_IN_PROGRESS]
  │
  ▼
[PROPOSAL_SENT]
  │
  ├──► [CONVERTED] (Contract signed)
  └──► [CLOSED]    (Declined / Postponed)
```

Admins can attach timestamped internal notes (`EnquiryNote`) to each enquiry for CRM tracking.

---

## 6. Email Notifications Protocol

1. **Internal Notification (To CATWALL Management):**
   - Recipient: Configured business email (`settings.email` or `NOTIFICATION_EMAIL`).
   - Subject: `New Project Enquiry: [Reference Number] - [Client Name] ([Project Type])`
   - Content: Full lead details, location, phone number, linked estimate range (if available), list of attachments.
2. **Client Acknowledgment (To Visitor):**
   - Recipient: `client.email`
   - Subject: `Thank you for contacting CATWALL - Reference [Reference Number]`
   - Content: Formal qualitative confirmation, next steps (advisory team reviews within 24-48 business hours), office contact information.
3. **Fault Tolerance:**
   ```typescript
   try {
     await sendEmailNotification(enquiry);
   } catch (error) {
     console.error('[EMAIL_FAILURE] Failed to dispatch enquiry notification:', error);
     // Enquiry record remains safely stored in database.
   }
   ```
