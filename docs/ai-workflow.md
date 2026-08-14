# Purelane — AI Workflow & Engineering Notes

> **Document Purpose:** Core submission deliverable detailing the human-AI co-engineering model, structured task delegation, observed AI failure modes and human-in-the-loop recovery strategies, and the systematization blueprint for scaling DTC storefront builds at Troopod.

---

## 1. The Human-AI Co-Engineering Model

Building a production-quality DTC Shopify theme from a raw static prototype requires a balance between **human architectural leadership** and **high-throughput AI agent execution**. 

In this project, the human engineer served as the **System Architect and Quality Gatekeeper**, while AI agents functioned as **Specialized Implementation Accelerators**. Neither party operated in isolation:

```text
┌────────────────────────────────────────────────────────┐
│             HUMAN ENGINEER (Lead / Architect)          │
│  - Sets architectural boundaries & Dawn constraints    │
│  - Designs data models & Theme Editor lifecycles       │
│  - Conducts code reviews & enforces commerce truth     │
│  - Debugs platform integration & edge cases            │
└───────────────────────────┬────────────────────────────┘
                            │ (Structured Directives & Rules)
                            ▼
┌────────────────────────────────────────────────────────┐
│              AI AGENTS (Specialized Executors)         │
│  - Scaffolds Liquid sections, blocks, and schema JSON  │
│  - Generates scoped CSS tokens & responsive rules      │
│  - Performs accessibility audits & contrast checks     │
│  - Analyzes Core Web Vitals & optimizes asset pipeline │
└───────────────────────────┬────────────────────────────┘
                            │ (Generated Code & Analysis)
                            ▼
┌────────────────────────────────────────────────────────┐
│             HUMAN-IN-THE-LOOP VERIFICATION             │
│  - Validates against Shopify platform conventions      │
│  - Empirically tests edge cases on live dev store      │
│  - Refactors, cleans up, and commits incrementally     │
└────────────────────────────────────────────────────────┘
```

---

## 2. What Was Delegated vs. What Required Human Leadership

### 2.1 Delegated to AI Agents (High-Speed Execution)
- **Liquid Boilerplate & Section Scaffolding:** Rapid generation of Liquid section containers, block schemas, and JSON configuration files (`templates/index.json`) mapped from prototype HTML.
- **CSS Tokenization & Responsive Styling:** Extracting prototype color palettes, typography scales, glassmorphism tokens, and responsive breakpoint rules into a clean stylesheet (`assets/purelane.css`).
- **Accessibility & ARIA Tagging:** Generating semantic HTML5 markup, ARIA live regions, `aria-expanded` attributes, and screen-reader accessibility labels across interactive controls.
- **Theme Check Linting & Static Analysis:** Running automated syntax validation and schema checks using Shopify CLI to catch formatting and LiquidDoc discrepancies.
- **Performance Profiling & Asset Analysis:** Identifying render-blocking resource chains, optimizing image responsive `srcset` definitions, and calculating aspect ratios to eliminate layout shifts (CLS).

### 2.2 Retained for Human Engineering Leadership (Critical Judgment)
- **Shopify Dawn Core Integration:** Deciding to build cleanly on top of Dawn 16.0.0 without mutating core theme files (`global.js`, `cart-drawer.js`, `pubsub.js`), ensuring seamless compatibility with Shopify updates.
- **Theme Editor Lifecycle Architecture (`Shopify.designMode`):** Designing the disposable controller framework in `assets/purelane.js` to manage event listeners, `IntersectionObserver` instances, and animation timers safely across section re-renders.
- **Truth in Commerce Data Enforcement:** Rejecting AI-generated fallback price overrides in favor of native Shopify pricing logic (`product.price`, `product.compare_at_price`), preventing cart-to-checkout discrepancies.
- **AJAX Cart Drawer & Bundle State Synchronization:** Architecting the integration between custom bundle picker forms, structured line-item properties (`Bundle`, `Bundle Tier`, `Bundle Unit Price`), and Dawn's native cart drawer update events.
- **Seed Catalog & Edge Case Specification:** Defining and provisioning the 8-product test catalog fixture covering real-world edge cases (sold-out inventory, missing media, and multi-line titles).

---

## 3. Where AI Agents Failed & How They Were Resolved

During development, four distinct AI failure patterns emerged. Each failure mode was identified through human code review and resolved with strict architectural guardrails:

### Failure Mode 1: Visual Mimicry Over E-Commerce Data Integrity
- **What Happened:** When tasked with building the Hero and Bundle sections, the agent generated merchant schema text fields (e.g. `settings.custom_price`, `settings.custom_savings`) to display hardcoded rupee values matching the static prototype.
- **Why It Happened:** LLMs are trained to reproduce visual fidelity directly from supplied mockups, often taking the shortest path by introducing synthetic override fields rather than modeling dynamic commerce data.
- **Human Intervention:** Immediately rejected the schema overrides. Mandated that all pricing, compare-at pricing, and discount math must derive directly from native Shopify Liquid objects (`product.price`, `product.compare_at_price_max`, `variant.id`). Ensured that what the customer sees on the card is identical to what is charged in checkout.

### Failure Mode 2: Monolithic DOM Assumptions & Theme Editor Crashes
- **What Happened:** The initial JavaScript generated for the Hero product rotation and Reviews marquee used global `setInterval` timers and assumed hardcoded IDs (`#hero`, `#reviews`) would exist indefinitely on the page.
- **Why It Happened:** The agent ported prototype script logic without accounting for Shopify's dynamic rendering environment where merchants add, remove, and reorder sections live in the Theme Editor.
- **Human Intervention:** Restructured `assets/purelane.js` into an object-oriented section controller framework (`PurelaneSections`). Implemented lifecycle hooks listening to `shopify:section:load` and `shopify:section:unload`, ensuring that all intervals, event listeners, and observers are tracked in a `disposables` array and cleanly destroyed when sections are unmounted.

### Failure Mode 3: CSS Specificity Collisions with Dawn's Base Styles
- **What Happened:** AI-generated button and card classes collided with Dawn's `base.css` styling, causing distorted button paddings and unwanted default focus outlines.
- **Why It Happened:** The agent generated generic CSS class names (e.g. `.card`, `.btn`, `.title`) without considering Dawn's global style cascade.
- **Human Intervention:** Enforced a strict `.purelane-*` BEM-style namespace across all custom styles in `assets/purelane.css`. Established isolated CSS custom property scopes (`--purelane-*`) to guarantee zero regression on Dawn's native checkout and drawer components.

### Failure Mode 4: AJAX Form Submission vs. Full-Page Redirects
- **What Happened:** When implementing product card buy buttons, the agent wrote standard HTML `<form action="/cart/add" method="post">` tags that triggered a full-page redirect to `/cart` rather than opening Dawn's slide-out drawer.
- **Why It Happened:** The agent defaulted to basic HTML form patterns without tapping into Dawn's internal JavaScript event pipeline.
- **Human Intervention:** Refactored form handlers to submit via asynchronous `fetch` to `/cart/add.js`. Wired the successful JSON response into Dawn's `pubsub.publish(PUB_SUB_EVENTS.cartUpdate, { source: 'purelane-add-to-cart' })`, enabling the native cart drawer to open and re-render line items automatically.

---

## 4. Systematizing AI-Driven Builds for 20+ Client Projects

To scale this DTC theme conversion process across dozens of client engagements efficiently, the workflow can be codified into a four-pillar operational playbook:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        DTC THEME SCALE PLAYBOOK                        │
├───────────────────┬───────────────────┬────────────────────────────────┤
│ 1. Spec & Rules   │ 2. Seed Fixtures  │ 3. Multi-Agent Pipeline        │
│ Codified AGENTS.md│ Standardized 8-SKU│ Scaffolding -> A11y -> CWV     │
│ & Theme Skills    │ Edge Case Catalog │ Automated Linting & Verification│
└───────────────────┴───────────────────┴────────────────────────────────┘
```

### 4.1 Codified Constraints & Custom Agent Skills
- **Skill-Based Architecture:** Package Shopify theme development rules, Online Store 2.0 best practices, and LiquidDoc formatting into modular agent skill files (e.g. `.agents/skills/shopify-liquid-themes/`).
- **Hard Guardrails in `AGENTS.md`:** Define non-negotiable operational rules (e.g. "Never hardcode pricing in Liquid", "Always implement `.destroy()` on section unload", "Always namespace CSS classes") to eliminate repetitive prompt engineering.

### 4.2 Standardized Edge-Case Seed Catalog Fixture
- Maintain a reusable CSV catalog fixture (`purelane_products_seed.csv`) containing guaranteed test cases:
  1. Standard available single-variant product
  2. Multi-variant product with price ranges
  3. Sold-out product (0 inventory)
  4. Missing image product (validates SVG placeholder fallbacks)
  5. Long-title product (120+ characters, validates 2-line clamping)
- Enables one-click store seeding at the start of every client project to instantly test theme resilience against messy catalog data.

### 4.3 Multi-Stage Agent Pipeline with Automated Quality Gates
Rather than a single prompt-and-response loop, structure builds into automated sequential stages:
1. **Scaffolding Agent:** Parses Figma/prototype mockups, generates semantic Liquid sections, blocks, and schema settings.
2. **Styling & Token Agent:** Generates design tokens in CSS custom properties and handles responsive breakpoints (375px to 1440px+).
3. **Accessibility Agent:** Audits DOM for WCAG AA compliance, adds missing ARIA tags, and checks contrast ratios.
4. **Performance & CWV Agent:** Audits LCP image prioritization (`fetchpriority="high"`, `srcset`), lazy loading, and layout shift prevention.
5. **Theme Check Validator:** Executes `shopify theme check` and flags any Liquid syntax or schema errors before human review.

### 4.4 Automated Theme Editor & Lifecycle Testing
- Incorporate automated Playwright scripts that programmatically simulate merchant actions inside the Shopify Theme Editor:
  - Adding, removing, and reordering sections dynamically.
  - Verifying that JavaScript memory footprint remains flat and no orphaned timers persist after repeated section unloads.

---

## 5. Summary

By treating AI agents as high-throughput implementation accelerators operating under strict human architectural constraints, this project successfully transformed a static prototype into a robust, accessible, and high-performance Shopify theme. 

The human-in-the-loop engineering model caught critical failure modes early—preventing synthetic data shortcuts, Theme Editor memory leaks, and CSS collisions—while establishing a repeatable, production-grade framework for scaling DTC theme development.
