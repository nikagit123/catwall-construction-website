# CATWALL Design System & Tokens

## 1. Visual Philosophy
CATWALL embodies architectural restraint, timeless sophistication, and structural purity. The visual language conveys confidence, craftsmanship, and precision suitable for a premier construction and interior design brand in Nepal.

### Strict Negative Rules (Non-Negotiable)
- **NO gradients:** Pure solid fills only.
- **NO glassmorphism or blur backdrops:** Solid surfaces with razor-sharp definition.
- **NO floating cards or drop-shadow stacks:** Layout structure is defined by 1px hairline borders and subtle surface shifts.
- **NO heavy border radii:** Radius is strictly 0px to 2px (sharp architectural corners).
- **NO 3D graphics, playful emojis, or cartoon illustrations.**
- **NO hotlinked generic stock imagery:** Image-led, authentic, or labeled neutral architectural placeholders.

---

## 2. Color Palette & Theme Tokens

Defined in `tailwind.config.ts` and `src/app/globals.css`.

| Token Name | Tailwind Class | Hex Value | Semantic Usage |
|---|---|---|---|
| `background` | `bg-background` | `#FFFFFF` | Default canvas background |
| `foreground` | `text-foreground` | `#000000` | Primary headings, strong accents, deep text |
| `surface` | `bg-surface` | `#F7F7F5` | Secondary section background, subtle containers |
| `muted` | `text-muted` | `#666666` | Primary body muted text (meets 4.5:1 AA contrast ratio) |
| `muted-light` | `text-muted-light`| `#777777` | Large captions, uppercase section labels |
| `border` | `border-border` | `#E7E7E7` | 1px hairline dividing lines, structural grids |
| `accent` | `bg-foreground` | `#000000` | High-contrast call-to-actions, solid black buttons |
| `accent-hover`| `hover:bg-neutral-800`| `#1A1A1A`| Hover state for primary buttons |

---

## 3. Typography

Loaded via `next/font/google` with `display: swap`.

### Headings: Josefin Sans
- **Weights:** Light (300), Regular (400), Medium (500).
- **Tracking:** Wide letter spacing (`tracking-wide` or `tracking-widest`) especially on small caps labels (`uppercase text-xs tracking-[0.2em]`).
- **Hierarchy:**
  - `Display / H1`: `text-4xl md:text-6xl lg:text-7xl font-light tracking-tight`
  - `H2`: `text-3xl md:text-4xl lg:text-5xl font-light tracking-tight`
  - `H3`: `text-2xl md:text-3xl font-normal tracking-normal`
  - `H4`: `text-xl md:text-2xl font-normal`
  - `Section Subtitle / Overline`: `text-xs uppercase tracking-[0.25em] font-medium text-muted`

### Body: Montserrat
- **Weights:** Regular (400), Medium (500), Semi-bold (600).
- **Line Height:** Relaxed (`leading-relaxed` or `leading-7`) for comfortable reading.
- **Reading Measure:** 60 to 75 characters per line (`max-w-prose`).
- **Hierarchy:**
  - `Body Large`: `text-lg md:text-xl font-normal leading-relaxed`
  - `Body Base`: `text-base font-normal leading-normal`
  - `Body Small / Caption`: `text-sm font-normal text-muted`
  - `Fine Print / Legal`: `text-xs font-normal text-muted`

---

## 4. Spacing, Grid & Layout Rhythm

- **Grid System:** 12-column responsive grid with 24px column gap on desktop, 16px on mobile.
- **Container Max-Width:** Max 1280px (`max-w-7xl mx-auto px-6 lg:px-8`).
- **Vertical Rhythm (Section Padding):**
  - Desktop (`lg`): `py-24` to `py-36` (96px to 144px).
  - Tablet (`md`): `py-20` (80px).
  - Mobile: `py-14` to `py-16` (56px to 64px).
- **Border Treatment:** `border border-border` (1px solid `#E7E7E7`).
- **Corner Radii:** `rounded-none` (0px) or `rounded-sm` (max 2px).

---

## 5. Motion and Animation Guidelines

1. **Duration:** 400ms to 600ms ease-out transitions (`transition-all duration-500 ease-out`).
2. **Scroll Reveals:** Slide-up reveal with fade (Translate Y: 20px -> 0px, Opacity: 0 -> 1). Occurs once only upon intersection.
3. **Hover States:**
   - Image Zoom: Max scale `scale-[1.02]` or `scale-[1.03]` with overflow hidden.
   - Button Inversion: Black fill transitions to dark charcoal `#1A1A1A` or hairline outline fill.
   - Text Links: Subtle underline reveal (`underline-offset-4`).
4. **Reduced Motion:**
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, ::before, ::after {
       animation-duration: 0.01ms !important;
       animation-iteration-count: 1 !important;
       transition-duration: 0.01ms !important;
       scroll-behavior: auto !important;
     }
   }
   ```
   Hero carousel autoplay and transitions are automatically disabled when `prefers-reduced-motion` is active.

---

## 6. Core Component Blueprints

### Primary Button
```html
<button class="inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white bg-black hover:bg-neutral-800 transition-colors duration-300 rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
  Label Text
</button>
```

### Secondary Hairline Button
```html
<button class="inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-black bg-transparent border border-black hover:bg-black hover:text-white transition-all duration-300 rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
  Secondary Action
</button>
```

### Form Inputs
```html
<input class="w-full px-4 py-3 bg-white border border-border text-foreground text-sm rounded-none focus:outline-none focus:border-black transition-colors" />
```

### Card Containers
```html
<div class="bg-white border border-border p-8 rounded-none">
  <!-- Content -->
</div>
```
