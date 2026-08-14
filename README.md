# Purelane DTC Homepage — Shopify Online Store 2.0 Theme

> **Production Shopify Dawn Theme Conversion**
> 
> A production-grade Shopify Online Store 2.0 theme conversion of the Purelane DTC homepage, featuring five priority sections powered by real Shopify Liquid product data, full merchant editability in the Theme Editor, glassmorphic UI fidelity, responsive mobile layouts (375px+), WCAG AA accessibility, Core Web Vitals optimization (0.000 CLS), and native AJAX cart drawer integration.

---

## 🌐 Live Store & Documentation

- **Live Storefront:** [purelane-troopod-assignment-znvlr4wp.myshopify.com](https://purelane-troopod-assignment-znvlr4wp.myshopify.com)
- **Base Theme:** Shopify Dawn 16.0.0 (Online Store 2.0)
- **Engineering Deliverables:**
  - 🛠️ [**Build Notes (`docs/build-notes.md`)**](docs/build-notes.md) — Prototype audit, technical decisions, and Liquid data modeling.
  - 🤖 [**AI Workflow Report (`docs/ai-workflow.md`)**](docs/ai-workflow.md) — Agent delegation, failure recovery cases, and 20-project systemization playbook.
  - ✅ [**QA & Verification Matrix (`docs/qa-checklist.md`)**](docs/qa-checklist.md) — Responsive, accessibility, and edge-case seed test results.

---

## 📦 The 5 Core Priority Sections

| Section | Liquid File | Reusable Snippets & Blocks | Real Shopify Data Model |
|---|---|---|---|
| **01 — Hero** | `sections/purelane-hero.liquid` | `slide` blocks (product pickers, price badge, dot nav) | Consumes dynamic hero product images, prices, compare-at prices, and promotional savings. |
| **02 — Shop Grid** | `sections/purelane-shop.liquid` | `snippets/purelane-product-card.liquid` | Collection queries, title, real price, compare-at price, inventory availability, and AJAX Add to Cart. |
| **03 — Best-Selling Combos** | `sections/purelane-combos.liquid` | `combo` blocks (product composition stack) | Dynamic Liquid savings calculation (`compare_at_price - price`), touch-friendly horizontal swipe rail. |
| **04 — Bundles** | `sections/purelane-bundles.liquid` | `snippets/purelane-bundle-picker.liquid`, `tier` blocks | Interactive multi-product variant picker modal, tier slot limits, dynamic bundle discount pricing in cart. |
| **05 — Reviews Rail** | `sections/purelane-reviews.liquid` | `snippets/purelane-review-card.liquid`, `review` blocks | Infinite CSS marquee rail, seamless double-rendered loop, hover/focus pause, reduced-motion fallback. |

---

## 🛡️ Edge-Case Seed Catalog Resilience

The storefront is verified against 8 live Shopify product fixtures:
- **Available Products:** Tested single-variant products with instant `/cart/add.js` AJAX drawer opening without page reloads.
- **Sold-Out Product (`inventory = 0`):** *Glass & window sparkle spray* — button gracefully disabled (`disabled="disabled"`, `aria-disabled="true"`) with "Sold Out" status.
- **Missing Media Product:** *Multi-surface all-purpose spray* — displays a custom branded SVG placeholder (`.placeholder-svg`) with fixed 1:1 aspect ratio container (0 CLS).
- **Long Title Product (120+ chars):** *Ultra-concentrated botanical disinfectant surface spray...* — wraps cleanly with 2-line CSS `line-clamp` (`min-height: 2.5em`) preserving uniform card grid row heights.

---

## 🛠️ Architecture & Technical Standards

- **Shopify Online Store 2.0:** Modular Liquid sections, schema settings, and repeatable blocks for native Theme Editor management.
- **Vanilla CSS Tokens:** Scoped design tokens (`assets/purelane.css`) for consistent typography, surfaces, and responsive breakpoints (375px to 1440px+).
- **Lifecycle JavaScript:** Object-oriented controller (`assets/purelane.js`) with complete `Shopify.designMode` event listeners (`shopify:section:load`, `shopify:section:unload`) to prevent memory leaks and orphaned timers.
- **Accessibility (a11y):** WCAG AA compliant contrast (4.5:1), visible `:focus-visible` focus rings, logical keyboard navigation, and full `prefers-reduced-motion` handling.
- **Core Web Vitals:** High fetch-priority on hero LCP images, native `loading="lazy"` below the fold, explicit image dimensions, and zero layout shift.
