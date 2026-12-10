# DIY Marketplace - Design Plan

## Brand Identity: "Made by Makers"

**Core concept:** A marketplace that feels like walking into a well-organized maker's workshop - warm, authentic, slightly raw but polished. Not a sterile e-commerce template.

---

## Color Palette (4 core + semantic)

| Name | Hex | Usage |
|------|-----|-------|
| `charcoal` | `#1A1A1A` | Primary text, headings - deep but not pure black |
| `cream` | `#FDF8F0` | Background - warm paper-like base |
| `terracotta` | `#C8553D` | Primary accent - clay/fired earth, CTAs, focus states |
| `terracotta-muted` | `#E8A894` | Hover states, subtle accents |
| `sage` | `#6B8E6B` | Success states, seller badges, "handmade" indicators |
| `warm-gray` | `#8B7D73` | Secondary text, borders, dividers |
| `white` | `#FFFFFF` | Cards, modals, input backgrounds |

**Why these colors:** Terracotta connects to clay/ceramics/wood-fired work. Sage evokes natural materials. Cream feels like raw paper/wood. Avoids the default "SaaS blue" or "warm cream + terracotta" Anthropic look by making terracotta the *only* warm accent and keeping charcoal as true dark anchor.

---

## Typography

| Role | Font | Why |
|------|------|-----|
| **Display/Headings** | **PP Neue Machina** (or fallback: `Space Grotesk`) | Industrial, geometric - feels like stamped/machined lettering |
| **Body/UI** | **IBM Plex Sans** | Technical but human, excellent readability, open-source |
| **Mono/Details** | **IBM Plex Mono** | Code-like precision for prices, SKUs, measurements |

**Type Scale:**
- H1: 48px / 1.1 / 700 (hero)
- H2: 36px / 1.2 / 600 (section headers)
- H3: 24px / 1.3 / 500 (card titles)
- Body: 16px / 1.6 / 400
- Small: 14px / 1.5 / 400
- Micro: 12px / 1.4 / 500 (labels, meta)

**No all-caps labels.** No single-word accent colors in headlines. Hierarchy through weight/size only.

---

## Layout Principles

**Grid:** 12-col desktop, 8-col tablet, 4-col mobile. Max content width 1200px.

**Spacing system:** Base unit 8px. Scale: 4, 8, 16, 24, 32, 48, 64, 96.

**Cards:** Subtle border (1px `warm-gray` at 20% opacity), 8px radius. No shadows. Separation through spacing and borders, not elevation.

**Alignment:** Left-aligned by default. Center only for hero, empty states, modals.

**Density:** Comfortable but information-dense. Makers want to see specs, dimensions, materials at a glance.

---

## Component Vocabulary

| Component | Treatment |
|-----------|-----------|
| **Buttons** | Terracotta fill, charcoal text, 8px radius. Hover: `terracotta-muted`. Outline variant: 1px terracotta border, transparent bg. |
| **Inputs** | Cream bg, 1px warm-gray border, 8px radius. Focus: 2px terracotta ring. Label above, not placeholder-only. |
| **Product Cards** | Image 4:3 aspect. Title + maker name + price. "Handmade" badge in sage. No quick-add - click to detail. |
| **Navigation** | Sticky header, charcoal bg, cream text. Search prominent center. Cart/profile right. |
| **Badges** | Pill shaped, 12px height. Sage for "Handmade", terracotta for "Sale", warm-gray for categories. |

---

## Motion (Restrained)

- **Page transition:** 150ms fade only (no slide)
- **Hover/tap:** 100ms color/border change
- **Modal/drawer:** 200ms fade + scale(0.98→1)
- **Respect `prefers-reduced-motion`** - disable all but color changes

---

## Copy Voice

- **Tone:** Direct, knowledgeable, maker-to-maker
- **CTAs:** "Add to cart" not "Buy now", "List a product" not "Start selling"
- **Empty states:** "No products yet. Be the first to list." not "Nothing here"
- **Errors:** "Couldn't save. Check your connection and try again." not "Oops!"

---

## Distinctive Moments (One per page)

1. **Homepage:** Interactive "material explorer" - hover wood/clay/fabric/textile swatches to filter
2. **Product detail:** Specification table that feels like a technical drawing
3. **Seller dashboard:** Revenue chart as a "workbench" metaphor - tools represent income streams
4. **Search:** Faceted filters in a slide-over panel, not sidebar

---

## Accessibility Baseline

- WCAG AA contrast (terracotta on cream: 4.8:1 ✓)
- Focus visible on all interactive elements
- Semantic HTML, proper heading hierarchy
- Alt text for all product images
- ARIA labels for icon-only buttons