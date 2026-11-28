# Cost Calculator Specification

## 1. Overview & Objectives
The CATWALL Cost Calculator is an interactive, server-driven estimation tool designed to provide transparent, indicative project cost ranges for construction and interior projects in Nepal. 

### Mandatory Principles
1. **Server-Side Exclusivity:** Rate tables, tier multipliers, spread formulas, and additional charge percentages NEVER leak to the client bundle.
2. **Safe Fallback:** Zero-rate or unconfigured categories fail safely with the message: *"Estimate unavailable, please request a quotation"*.
3. **Audit Persistence:** Every calculated estimate is saved to the database (`EstimateRecord`) with input parameters, breakdown, and rate version for later reference when the user submits an enquiry.

---

## 2. Six-Step Wizard Architecture

The client wizard operates as a controlled multi-step component maintaining state in a single typed object synchronized with `window.sessionStorage`:

```typescript
export interface CalculatorState {
  categoryId: string;
  categoryName: string;
  areaInput: number;
  areaUnit: 'sq_ft' | 'sq_m';
  tierId: string;
  tierName: string;
  selectedAddons: Record<string, any>;
  step: number;
}
```

### Step 1: Category Selection
- Options:
  1. Residential Construction (`residential-construction`)
  2. Commercial Construction (`commercial-construction`)
  3. Interior Design & Execution (`interior-design`)
  4. Renovation & Remodeling (`renovation-remodeling`)
  5. Other (`other`)
- UI: Minimalist selectable tiles with hairline borders and subtle hover states.

### Step 2: Area and Measurement Unit
- Numerical input for area.
- Unit toggle:
  - `sq_ft` (Square Feet - default in Nepal)
  - `sq_m` (Square Meters)
- Client converts sq m to sq ft using setting `1 sq m = 10.7639 sq ft` for standard computation.

### Step 3: Material & Specification Tier
- Options:
  1. **Standard:** Solid durable specifications, quality domestic materials, standard finishes.
  2. **Premium:** Upgraded structural and architectural finishes, imported tile/sanitaryware, custom woodwork.
  3. **Luxury:** Bespoke architectural execution, imported marble, smart automation, luxury fittings.
- Includes descriptive bullet points per tier.

### Step 4: Category-Specific Extras
Dynamic fields fetched from database (`CalculatorField` table):
- *Residential / Commercial:* Number of floors, basement inclusion, elevator provision.
- *Interiors:* False ceiling scope, custom cabinetry, modular kitchen, smart lighting.
- *Renovation:* Structural modifications, plumbing rewiring, waterproofing.

### Step 5: Input Review & Confirmation
- Summary table showing all visitor selections before triggering server calculation.
- Back button retains all previous inputs from state.

### Step 6: Calculation Result Presentation
- Displayed data:
  - Selected Service & Specification Tier
  - Net Area in Sq Ft (and original input)
  - Indicative Cost Range (Min to Max in NPR)
  - Itemized Add-on Summary
  - Assumptions & Exclusions
  - Mandatory Legal Disclaimer:
    > "All displayed amounts are indicative estimates based on the information provided. Final project costs are subject to detailed assessment, specifications, materials and an official quotation from CATWALL."
- **Action CTA:** *"Get a Detailed Quotation"* -> navigates to `/contact?from=calculator&ref=<estimateId>`.

---

## 3. Calculation Formula & Pricing Logic

The pricing calculation is performed exclusively inside `src/lib/pricing/estimate.ts`.

### Mathematical Formula
1. **Area Normalization:**
   $$\text{AreaSqFt} = \begin{cases} \text{areaInput} & \text{if unit is 'sq\_ft'} \\ \text{areaInput} \times 10.7639 & \text{if unit is 'sq\_m'} \end{cases}$$

2. **Base Construction Cost:**
   $$\text{BaseCost} = \text{AreaSqFt} \times \text{RatePerSqFt}(\text{categoryId}, \text{tierId})$$

3. **Additional Option Charges:**
   $$\text{AddonCost} = \sum \text{Charge}(\text{addon}_i)$$
   Where each charge can be:
   - `PER_SQFT`: $\text{value} \times \text{AreaSqFt}$
   - `FIXED_LUMP_SUM`: $\text{value}$
   - `PERCENTAGE`: $\text{value} \times \text{BaseCost}$

4. **Total Indicative Estimate:**
   $$\text{TotalEstimate} = \text{BaseCost} + \text{AddonCost}$$

5. **Range with Spread:**
   $$\text{MinRange} = \text{TotalEstimate} \times (1 - \text{spread})$$
   $$\text{MaxRange} = \text{TotalEstimate} \times (1 + \text{spread})$$
   *(Default spread = 0.10, producing a $\pm 10\%$ range).*

6. **Nepal Digit Grouping:**
   All amounts are rounded to the nearest integer and formatted with `en-NP` locale using lakhs/crores formatting:
   Example: `12500000` -> `NPR 1,25,00,000`.

---

## 4. API Contract: `POST /api/estimate`

### 4.1 Request Payload
```json
{
  "categoryId": "cat_residential_01",
  "areaInput": 2500,
  "areaUnit": "sq_ft",
  "tierId": "tier_premium_02",
  "selectedAddons": {
    "floors": 3,
    "hasBasement": false,
    "falseCeiling": true
  }
}
```

### 4.2 Success Response (200 OK)
```json
{
  "success": true,
  "estimateId": "est_cm192k8f0001",
  "referenceCode": "EST-202611-0482",
  "available": true,
  "currency": "NPR",
  "data": {
    "categoryName": "Residential Construction",
    "tierName": "Premium",
    "areaSqFt": 2500,
    "baseEstimate": 15000000,
    "baseEstimateFormatted": "NPR 1,50,00,000",
    "addonsTotal": 1250000,
    "addonsTotalFormatted": "NPR 12,50,000",
    "totalEstimate": 16250000,
    "totalEstimateFormatted": "NPR 1,62,50,000",
    "range": {
      "min": 14625000,
      "max": 17875000,
      "minFormatted": "NPR 1,46,25,000",
      "maxFormatted": "NPR 1,78,75,000"
    },
    "breakdown": [
      { "item": "Base Structural & Finishing Works", "amountFormatted": "NPR 1,50,00,000" },
      { "item": "False Ceiling Integration", "amountFormatted": "NPR 12,50,000" }
    ],
    "assumptions": [
      "Standard soil bearing capacity and flat vehicular access",
      "Standard municipal municipal approval timeline"
    ],
    "exclusions": [
      "Government permit and liaison fees",
      "Loose luxury furniture and decorative artwork"
    ],
    "disclaimer": "All displayed amounts are indicative estimates based on the information provided. Final project costs are subject to detailed assessment, specifications, materials and an official quotation from CATWALL."
  }
}
```

### 4.3 Unconfigured / Zero-Rate Fallback (200 OK)
```json
{
  "success": true,
  "available": false,
  "message": "Estimate unavailable, please request a quotation",
  "disclaimer": "Pricing configuration for this service is currently undergoing review. Please submit your project details for an official customized quotation from CATWALL."
}
```

---

## 5. Edge Cases & Validation Rules
- **Negative or Zero Area:** Rejection with HTTP 400 (`areaInput must be greater than 0`).
- **Excessive Area (> 100,000 sq ft):** Flags an advisory recommending enterprise commercial consultation.
- **Missing or Deactivated Tier:** Automatically falls back to standard tier or marks calculation unavailable.
- **Spread Boundary:** Spread is clamped between `0.05` ($\pm 5\%$) and `0.25` ($\pm 25\%$).
