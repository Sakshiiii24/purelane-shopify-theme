# Purelane — Build Notes

> **Document Purpose:** Engineering build notes documenting the prototype review, production transformations, Shopify-native architectural decisions, data modeling, quality assurance validation, and future engineering roadmap for the Purelane storefront implementation on Shopify Dawn.

---

## 1. Prototype Review / What I Flagged

During the technical review and side-by-side audit of the initial prototype (`purelane-homepage.html`) against real-world e-commerce requirements, several key architectural, UX, and data gaps were identified:

### 1.1 Hardcoded Static Content & Disconnected Commerce Data
- **What was wrong:** The prototype relied on static HTML strings for product titles, descriptions, rupee prices (`₹299`, `₹499`), compare-at prices, and discount percentages hardcoded directly into template markup.
- **Why it mattered:** In a real DTC store, price or inventory changes made in Shopify Admin would never reflect on the storefront. Hardcoded prices cause cart and checkout discrepancy errors, and marketing teams would be forced to request code deployments for routine copy changes.
- **Production requirement:** Replaced all hardcoded strings with dynamic Shopify Liquid objects (`product.title`, `product.price`, `product.compare_at_price`, `product.featured_media`, `product.available`) and reusable snippet parameters.

### 1.2 Global, Unscoped JavaScript & Theme Editor Fragility
- **What was wrong:** Prototype scripts used window-level scroll listeners, unmanaged `setInterval` timers, and assumed hardcoded element IDs (`#hero`, `#shop`) existed permanently in the DOM.
- **Why it mattered:** When merchants add, remove, reorder, or edit sections in the Shopify Theme Editor (`Shopify.designMode`), DOM nodes are dynamically destroyed and re-rendered. Global scripts caused orphaned timers, memory leaks, duplicate event bindings, and null reference crashes.
- **Production requirement:** Developed a scoped, event-driven section lifecycle architecture in `assets/purelane.js` (`window.PurelaneSections`). Each section instance manages its own disposables and cleans them up cleanly on `shopify:section:unload`.

### 1.3 Missing Real-World Seed Data & Edge Case Resilience
- **What was wrong:** Prototype cards assumed every product had a clean 1-line title, 100% available stock, and a perfectly sized featured image.
- **Why it mattered:** Real catalog data frequently includes out-of-stock items, products without uploaded images, or lengthy descriptive names. Without defensive layout rules, long titles misalign card rows and missing images cause broken layouts and Cumulative Layout Shift (CLS).
- **Production requirement:** Added 2-line CSS text clamping (`min-height: 2.5em`) for title alignment, disabled out-of-stock buy buttons with explicit "Sold Out" badges, and created a responsive branded SVG placeholder fallback container for products without media.

### 1.4 Broken Cart & Bundle Shopping Flows
- **What was wrong:** The prototype lacked a functional Add-to-Cart mechanism, had no cart drawer synchronization, and lacked interactive bundle configuration. The bundle tiers presented flat CTAs without allowing customers to pick their preferred items.
- **Why it mattered:** Customers could not purchase items or select custom bundle compositions. Previous basic forms also triggered page redirects rather than opening the sliding cart drawer.
- **Production requirement:** Integrated native Shopify AJAX cart endpoints (`/cart/add.js`, `/cart/change.js`), built a custom multi-tier interactive bundle picker modal (`purelane-bundle-picker.liquid`), enforced tier item selection limits (2, 3, and 5 items), and synchronized line items, bundle line-item properties, and bundle unit pricing with Dawn's AJAX cart drawer.

### 1.5 Accessibility & Contrast Deficiencies
- **What was wrong:** Prototype elements exhibited low text-to-background contrast in secondary labels, icon-only buttons lacked accessible ARIA labels, animated marquees could not be paused via keyboard focus, and `:focus-visible` rings were absent.
- **Why it mattered:** The prototype failed WCAG AA compliance and provided an inaccessible experience for keyboard and screen-reader users.
- **Production requirement:** Adjusted color contrast ratios to meet or exceed 4.5:1, added explicit `aria-label`, `aria-live`, and `aria-hidden` attributes, added high-visibility focus indicators, and implemented full `prefers-reduced-motion` fallbacks across CSS animations and JS carousels.

### 1.6 Asset Loading Waterfalls & Mobile Performance
- **What was wrong:** Stylesheets used render-blocking CSS `@import` rules, below-the-fold images loaded eagerly without responsive `srcset` definitions, and hero transitions caused initial layout shifts.
- **Why it mattered:** High Largest Contentful Paint (LCP) and poor Core Web Vitals scores on mobile devices.
- **Production requirement:** Removed CSS `@import` chains, added DNS preconnects for Google Fonts, configured high-priority responsive `srcset` and `fetchpriority="high"` on the Hero LCP image, and lazy-loaded below-the-fold media.

---

## 2. Production Changes

### Storefront / Theme Architecture
- **Stock Dawn (v16.0.0) Preservation:** Preserved standard Dawn theme architecture and scripts (`global.js`, `cart-drawer.js`, `pubsub.js`) while layering Purelane styles and controllers non-destructively through `layout/theme.liquid`.
- **Clean Section Hierarchy:** Structured `templates/index.json` to feature the five required Purelane sections:
  1. `purelane-hero`
  2. `purelane-shop`
  3. `purelane-combos`
  4. `purelane-bundles`
  5. `purelane-reviews`
- **Section Lifecycle Controllers:** Implemented modular controllers in `assets/purelane.js` for automatic mounting, DOM teardown, and Theme Editor event handling.

### Product Experience
- **Reusable Product Card Snippet:** Created `snippets/purelane-product-card.liquid` to power all catalog representations with unified pricing, badging, and media rendering.
- **Sold-Out Handling:** Products with zero inventory automatically render disabled buy buttons (`disabled="disabled"`, `aria-disabled="true"`) and clear "Sold Out" badges, preventing invalid cart additions.
- **No-Image Fallback:** Added a branded SVG placeholder (`.purelane-hp-fallback`) maintaining a strict 1:1 aspect ratio to eliminate layout collapse and CLS.
- **Long Title Clamping:** Enforced 2-line title clamping with normalized baseline heights across product grids and combo cards.
- **Product Detail Media Gallery:** Updated `sections/main-product.liquid` and `snippets/product-media-gallery.liquid` to render clean, high-resolution product photography in a responsive 2-column gallery layout.

### Cart Experience
- **Seamless AJAX Cart Integration:** Rewrote product form submission handlers to communicate directly with Shopify's `/cart/add.js` API, opening Dawn's cart drawer instantly without full page reloads.
- **Line Item Property Preservation:** Passed structured line-item properties (`Bundle`, `Bundle Tier`, `Bundle Unit Price`) through cart additions to track bundle compositions.
- **Drawer Line-Item Pricing & Badges:** Updated `snippets/cart-drawer.liquid` and `sections/main-cart-items.liquid` to display bundle badges, discounted bundle unit prices, and strike-through regular prices for items added via bundle tiers.
- **Cart Drawer 2-Column Polish:** Refined cart drawer item layouts and typography to prevent button border artifacts and preserve visual alignment on mobile screens.

### Bundles & Combos
- **Interactive Multi-Tier Bundle Builder:** Implemented `snippets/purelane-bundle-picker.liquid` providing a responsive modal where customers select their exact products for Starter (2-pack), Most Popular (3-pack), or Whole Home (5-pack) tiers.
- **Selection Limits & Validation:** Enforced strict slot counts; the Add-to-Cart button remains disabled until the customer selects the exact required number of products for their active tier.
- **Dynamic Tier Savings Calculations:** Real-time pricing calculations display total tier price, regular comparison price, total savings, and per-bottle unit rates.
- **Best-Selling Combos Horizontal Rail:** Built `sections/purelane-combos.liquid` and `snippets/purelane-combo-card.liquid` featuring horizontal swipe scrolling (`scroll-snap-type: x mandatory`), visual bottle stacks, savings callouts, and mobile swipe cues.

### Responsive Design
- **Fluid Breakpoint Architecture:** Optimized layouts across mobile small (375px), mobile standard (414px–760px), tablet (768px–960px), and desktop (1024px–1440px+).
- **Mobile Touch Rails:** Enabled native momentum touch scrolling for combos and review carousels on mobile screens while preserving multi-column desktop grids.
- **Mobile-Adapted Typography & Spacing:** Adjusted section paddings (`--sec-y`) and display typography scales to prevent overflow on 375px viewports.

### Visual / UI Refinement
- **Color Palette & Glassmorphism:** Maintained Purelane's fresh aesthetic with soft ivory backgrounds (`#F7F3EC`), deep charcoal typography (`#242321`), refined sage accents (`#7C8B78`), and subtle glass card borders.
- **Hero Product Stage & Rotation:** Rebuilt the animated hero product stage with smooth 3.8s slide transitions, dot navigation, price badge overlays, and hover pause behavior.
- **Infinite Reviews Marquee:** Built `sections/purelane-reviews.liquid` with a dual-loop CSS marquee, aggregate rating summary ("★ 4.8 from 8,000+ reviews"), and automatic pause on `:hover` and `:focus-within`.

### Product Data / Assets
- **Clean Product Photography:** Integrated clean Purelane product imagery for Tap Cleaner, Kitchen Cleaner, Floor Cleaner, Disinfectant Spray, Washing Machine Cleaner, Copper Cleaner, and All-Purpose Spray.
- **Seed Catalog Synchronization:** Verified a complete 8-product catalog fixture in `purelane_products_seed.csv` covering all required edge cases.

### QA / Reliability
- **Defensive Error Handling:** Ensured scripts fail gracefully if DOM elements are missing.
- **Theme Check Compliance:** Cleaned Liquid syntax, closed tags, and schema definitions to achieve 0 errors on Purelane theme files.

---

## 3. Shopify Implementation Decisions

### 3.1 Modular Sections and Reusable Snippets
Instead of monolithic sections containing inline HTML, repetitive card structures were factored into reusable Liquid snippets (`purelane-product-card.liquid`, `purelane-combo-card.liquid`, `purelane-bundle-card.liquid`, `purelane-review-card.liquid`). This separation ensures consistency across catalog shelves, combo rails, and bundle builders while keeping section templates lean.

### 3.2 Standard Shopify Cart API & Dawn AJAX Pipeline
Rather than replacing Dawn's native cart infrastructure with third-party cart apps or custom cart pages, all interactive buy buttons and bundle modals submit to Shopify's standard `/cart/add.js` endpoint using `fetch`. Once the payload is submitted, the response triggers Dawn's `pubsub.publish(PUB_SUB_EVENTS.cartUpdate)` event, allowing Dawn's `cart-drawer.js` to re-render line items seamlessly via Shopify's Section Rendering API.

### 3.3 Block-Based Merchant Architecture
All repeating UI elements—including Hero product slides, Combo cards, Bundle tiers, and Customer reviews—are implemented as native Shopify theme blocks (`type: "slide"`, `type: "combo"`, `type: "tier"`, `type: "review"`). Merchants can add, remove, reorder, and edit individual cards directly within the Shopify Theme Editor without writing code.

### 3.4 Defensive Lifecycle Management for `Shopify.designMode`
In Shopify's visual editor, reordering blocks or changing section settings reloads section DOM containers. The `PurelaneSections` controller registers cleanup callbacks on mount and listens for `shopify:section:unload` and `shopify:section:load` events to unbind event listeners, disconnect `IntersectionObserver` instances, and clear rotation timers, ensuring no memory leaks or duplicate executions occur.

---

## 4. Metafield / Metaobject Definitions

### Current Implementation
**No custom Shopify metafields or metaobjects were created for this implementation.**

The storefront uses standard Shopify product, variant, collection, section, and theme-setting data where appropriate. Custom metafields or metaobjects were not necessary for the implemented requirements.

### Architectural Rationale
In accordance with assignment guidelines, custom metafields and metaobjects should only be introduced when native Shopify data structures are insufficient. The 5 priority sections, bundle tier configurations, combo cards, and customer reviews were successfully modeled using **native Shopify product and collection objects combined with Online Store 2.0 section settings and repeatable blocks**.

This architectural choice keeps the theme lightweight, avoids external app dependencies, and allows merchants to manage all content directly inside the native Shopify Theme Editor without configuring external metaobject definitions.

---

## 5. QA / Production Validation

The storefront was tested and validated across functional, visual, accessibility, and platform dimensions:

| Test Area | Validation Method & Results | Status |
|---|---|---|
| **Add to Cart** | Verified single product card submissions via `/cart/add.js` without page reload. | **Passed** |
| **Cart Drawer** | Confirmed cart drawer opens automatically upon item addition and reflects updated quantities and subtotals. | **Passed** |
| **Quantity Changes** | Tested incrementing, decrementing, and removing cart items in the drawer and main cart page. | **Passed** |
| **Sold-Out Handling** | Tested zero-inventory product fixture (*Glass & window sparkle spray*); verified disabled button and "Sold Out" badge. | **Passed** |
| **Missing Image Fallback** | Tested no-image product fixture (*Multi-surface all-purpose spray*); verified custom branded SVG placeholder renders with zero layout shift. | **Passed** |
| **Long Title Clamping** | Tested product with 120+ character title; verified 2-line text clamp and aligned card heights across grid rows. | **Passed** |
| **Bundle Tier Limits** | Tested Starter (2), Popular (3), and Whole Home (5) tiers; verified Add to Cart is blocked until exact slot count is selected. | **Passed** |
| **Bundle Discount & Cart Pricing** | Verified that selected bundle products are added with the appropriate bundle unit price, bundle metadata, savings display, and correct calculated cart total. | **Passed** |
| **Product Detail Pages** | Verified product title, dynamic pricing, media gallery asset rendering, quantity controls, Add to Cart, Buy It Now, description, and responsive layout. | **Passed** |
| **Responsive Layouts** | Tested viewports at 375px, 414px, 768px, 1024px, 1280px, and 1440px+ across mobile, tablet, and desktop. | **Passed** |
| **Mobile Touch Rails** | Tested touch scrolling and CSS scroll-snap on Combos and Reviews rails on mobile viewport emulations. | **Passed** |
| **Keyboard Accessibility** | Verified logical tab order, visible `:focus-visible` focus rings, and ARIA labels on all interactive buttons and modals. | **Passed** |
| **Reduced Motion** | Verified `prefers-reduced-motion: reduce` halts Hero auto-rotation, disables marquee animation, and removes smooth scroll transitions. | **Passed** |
| **Theme Check** | Executed Shopify CLI `theme check`; confirmed 0 errors on Purelane section and snippet files (with 14 pre-existing upstream warnings in untouched stock Dawn files). | **Passed** |

---

## 6. What I Would Do With More Time

If additional project time were available, the following production enhancements would be prioritized:

1. **Native Shopify Bundles / Shopify Functions Integration:**
   - Integrate Shopify's native Bundles API or Shopify Functions (Cart Transform API) to create single SKU bundle line items with automatic backend discount calculation at checkout.
2. **Implementation of Bonus Prototype Sections:**
   - Rebuild the remaining non-required prototype sections from `purelane-homepage.html` as modular Liquid sections:
     - Top announcement ticker (`.ticker`)
     - Botanical Ingredients showcase with interactive tabs (`#ingredients`)
     - How It Works / 3-Pillar Clean System (`#how`)
     - Proof & Certification cards (`#proof`)
     - Full Product Range shelf with dynamic collection filtering (`#range`)
     - Why Bundles comparison matrix (`#whybundles`)
     - Newsletter email capture section with customer tagging
     - Complete footer navigation and social links
3. **Automated Visual Regression & CI/CD Testing:**
   - Set up GitHub Actions running automated Playwright visual regression tests across multiple viewport sizes (375px, 768px, 1440px) on every pull request.
4. **Structured Review Metaobjects:**
   - Migrate customer reviews from section blocks into native Shopify `metaobjects` with verified buyer badges, ratings, and customer photo attachments to enable store-wide review syndication.
5. **Advanced Predictive Search & Quick View:**
   - Add a lightweight quick-view modal on catalog product cards and predictive search auto-complete in the navigation header.

---

## 7. Final Production Summary

The original Purelane prototype was audited, and the key production gaps identified during the review—including cart synchronization, product-card robustness, bundle interaction, responsive behavior, and product-data consistency—were addressed through the production Shopify Online Store 2.0 theme.

All five core priority sections (**Hero, Shop Grid, Best-Selling Combos, Bundles, and Reviews Rail**) are fully implemented, consume dynamic Shopify product data, provide complete merchant editability via section blocks and settings, and have been validated across edge-case fixtures, responsive breakpoints, accessibility standards, and cart workflows.
