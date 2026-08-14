# Purelane Shopify Homepage Build — Architecture & Implementation Plan

> **Document Purpose:** Engineering specification mapping visual elements from `purelane-homepage.html` to Shopify Online Store 2.0 theme components, Liquid data schemas, and reusable primitives.

---

## 1. Prototype-to-Shopify Section Mapping

The 5 core priority sections defined in `Sakshi-assignment-shopify.md` map directly to custom Shopify Online Store 2.0 sections:

| Prototype Target | Shopify Section File | Primary Data Sources & Schema | Key Interactive Behaviors |
|---|---|---|---|
| **01 — Hero** (`.hero`) | `sections/purelane-hero.liquid` | Section settings (heading, subtext, CTA links), `slide` blocks (product pickers, custom badge) | Product stage image cycling (3.8s interval), dot navigation, pause on hover/viewport leave |
| **02 — Shop** (`#shop`) | `sections/purelane-shop.liquid` | Collection picker (`collection`), product limit, kicker, header copy | 4-column responsive grid, AJAX add to cart via `pubsub.js`, sale badges |
| **03 — Combos** (`#combos`) | `sections/purelane-combos.liquid` | `combo` blocks (title, description, product pickers, custom compare price, hero flag) | Horizontal swipe rail with CSS scroll-snap, dynamic Liquid savings calculation, product stack preview |
| **04 — Bundles** (`#bundles`) | `sections/purelane-bundles.liquid` | `tier` blocks (tier name, badge, product count, price, compare price, benefit list, CTA) | 3-column bundle matrix, highlighted "Most Popular" card with illuminated borders, per-item math |
| **05 — Reviews** (`#reviews`) | `sections/purelane-reviews.liquid` | Section rating summary settings, `review` blocks (rating, author, title, body, product) | Continuous CSS marquee rail with seamless duplicate loop, hover/focus pause, WCAG AA contrast |

---

## 2. Reusable Primitives & Snippets Architecture

To avoid markup duplication and maintain strict DRY principles:

1. **`snippets/purelane-product-card.liquid`**:
   - Central reusable component for rendering product cards across the storefront.
   - Accepts parameters: `product`, `show_rating`, `show_badge`, `custom_badge`.
   - Built-in edge case handlers:
     * **Sold Out:** Disables button (`disabled="disabled"`), adds `aria-disabled="true"`, renders "Sold Out" badge.
     * **Missing Image:** Renders responsive `.placeholder-svg` container with preserved aspect ratio.
     * **Long Title:** Clamps product title at 2 lines (`min-height: 2.5em`) to ensure uniform shelf grid height.
2. **`snippets/price.liquid` (Dawn core)**:
   - Utilized for accurate currency formatting, sale price strike-throughs, and unit pricing.

---

## 3. Scoped CSS & JavaScript Architecture

1. **`assets/purelane.css`**:
   - Scoped custom properties for color tokens (`--mint-ground: #f4f0fb`, `--deep-ink: #17102b`, `--teal-accent: #4b3a8f`, `--leaf-accent: #b8701c`).
   - Reusable layout primitives (`.purelane-shelf`, `.purelane-comborail`, `.purelane-tiers`, `.purelane-revrail`).
   - Glassmorphism surfaces (`.purelane-glass`, `.purelane-glass-2`) and typography classes (`.purelane-d1` through `.purelane-d4`).
2. **`assets/purelane.js`**:
   - `window.PurelaneSections` registry managing lifecycle of all mounted section controllers.
   - Dedicated controllers for Hero carousel (`PurelaneHeroSection`), Combos rail (`PurelaneCombosSection`), and Reviews marquee (`PurelaneReviewsSection`).
   - Full Theme Editor lifecycle integration via `Shopify.designMode` events (`shopify:section:load`, `shopify:section:unload`, `shopify:section:select`).
   - Deferred scroll-reveal animations via native `IntersectionObserver` with instant hash-anchor target activation.

---

## 4. Verification & Testing Matrix

Each component is systematically audited against:
1. **Visual Fidelity:** Strict comparison against `purelane-homepage.html` across 375px, 414px, 768px, 1024px, 1200px viewports.
2. **Shopify Data Truth:** All product data derived dynamically from Liquid `product` objects.
3. **Accessibility:** Keyboard tab order, visible focus rings (`:focus-visible`), WCAG AA contrast (4.5:1), and `prefers-reduced-motion` compliance.
4. **Theme Editor Resilience:** Safe dynamic addition, removal, and reordering of sections and blocks without console errors or memory leaks.
