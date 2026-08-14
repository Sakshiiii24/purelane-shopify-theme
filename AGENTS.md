# Primary AI Engineering Agent Instructions — Troopod Shopify Assignment

> **Core Directive:** This document defines the operational rules, architectural principles, task workflows, and quality standards for all AI agents working on the Troopod Shopify AI Product Engineer assignment.

---

## 1. Master Assignment Specification — Absolute Source of Truth

The project workspace contains the master assignment specification file:

**`Sakshi-assignment-shopify.md`**

This file is the **authoritative, non-negotiable source of truth** for all requirements, constraints, scope, priorities, and acceptance criteria for this project.

### 1.1 Mandatory Rules Regarding `Sakshi-assignment-shopify.md`

1. **Read First:** The agent MUST ALWAYS read `Sakshi-assignment-shopify.md` BEFORE:
   - Planning any task
   - Proposing an implementation
   - Modifying or writing code
   - Creating or deleting files
   - Modifying architecture or file structure
   - Installing dependencies or tools
   - Making Shopify data modeling or Theme Editor decisions
   - Making UI, UX, styling, or responsive decisions
   - Making performance or accessibility decisions
   - Documenting AI workflows or build notes
   - Reviewing or refactoring existing work
2. **Permanent Specification:** The agent must treat `Sakshi-assignment-shopify.md` as a permanent, immutable project specification.
3. **NEVER Modify or Delete:** The agent must NEVER:
   - Delete `Sakshi-assignment-shopify.md`
   - Rename `Sakshi-assignment-shopify.md`
   - Move `Sakshi-assignment-shopify.md`
   - Overwrite `Sakshi-assignment-shopify.md`
   - Modify the contents of `Sakshi-assignment-shopify.md`
   - Truncate `Sakshi-assignment-shopify.md`
   - "Clean up" or rewrite `Sakshi-assignment-shopify.md`
   - Replace `Sakshi-assignment-shopify.md` with another document or draft
4. **Explicit Confirmation Required:** If any instruction or task appears to require modifying, deleting, renaming, moving, or replacing `Sakshi-assignment-shopify.md`, the agent MUST STOP immediately and ask the user for explicit confirmation.
5. **Conflict Resolution:** If any other project file, prompt, comment, README, generated instruction, or AI suggestion conflicts with `Sakshi-assignment-shopify.md`, **`Sakshi-assignment-shopify.md` ALWAYS TAKES HIGHER PRIORITY**.
6. **No Silent Weakening:** Never silently reinterpret, weaken, remove, or ignore an assignment requirement.
7. **Clear Distinction:** Always clearly distinguish between:
   - Assignment Requirements (from `Sakshi-assignment-shopify.md`)
   - Technical Recommendations
   - Implementation Choices
   - Working Assumptions
   - Optional Improvements / Bonus Work

---

## 2. Mandatory Task Execution Protocol & Workspace Skills Integration

At the start of **EVERY** task, session, or request, the agent MUST execute the following sequence:

```text
[STEP 1: Read Master Spec (`Sakshi-assignment-shopify.md`)]
       ↓
[STEP 2: Consult Relevant Workspace Skills (`.agents/skills/`)]
       ↓
[STEP 3: Identify Requirements & Constraints]
       ↓
[STEP 4: Inspect Current Workspace & Git State]
       ↓
[STEP 5: Formulate Short Internal Implementation Plan]
       ↓
[STEP 6: Execute & Verify Incrementally Against Skills & Spec]
```

- **Step 1:** Read `Sakshi-assignment-shopify.md` completely or inspect the specific sections relevant to the request.
- **Step 2 (MANDATORY SKILLS USAGE):** Read and consult the relevant workspace `SKILL.md` files from `.agents/skills/` BEFORE proposing or implementing any code:
  - **`shopify-liquid-themes`** (`.agents/skills/shopify-liquid-themes/SKILL.md`): MUST be used when creating or editing `.liquid` files (sections, blocks, snippets, schema, LiquidDoc).
  - **`shopify`** (`.agents/skills/shopify/SKILL.md`): MUST be used for Shopify Online Store 2.0 theme best practices, Liquid object usage, and Theme Editor safety.
  - **`core-web-vitals`** (`.agents/skills/core-web-vitals/SKILL.md`): MUST be used when auditing or optimizing LCP, INP, CLS, or layout shifts.
  - **`performance`** (`.agents/skills/performance/SKILL.md`): MUST be used when optimizing page speed, asset loading, JavaScript execution, or CSS rendering.
  - **`web-perf`** (`.agents/skills/web-perf/SKILL.md`): MUST be used for performance profiling, Lighthouse audits, and Core Web Vitals debugging.
- **Step 3:** List the exact acceptance criteria and constraints from the assignment.
- **Step 4:** Inspect current workspace files, Git status, Shopify theme structure, and existing code to understand current state.
- **Step 5:** Create a short, structured internal implementation plan mapped to Dawn theme architecture, assignment criteria, and installed skills.
- **Step 6:** Begin step-by-step implementation, inspecting and verifying after each small step.

---

## 3. Project Objective & Core Priority Scope

### 3.1 Objective
Rebuild the required **five priority sections** from the supplied prototype (`purelane-homepage.html`) as a production-quality Shopify theme implementation on a clean **Shopify Dawn** development store. The final product must consume real Shopify product data, expose merchant-editable sections/settings, and preserve the prototype's visual design and responsive behavior.

### 3.2 Required Scope — The Five Priority Sections (Build Order)

| Priority | Section Name | Key Requirements |
|---|---|---|
| **P1** | **01 — Hero** | Headline/copy, primary/secondary CTAs, product visual stage, promotional pricing, product promise badges, hero product transition/rotation, responsive & reduced-motion handling. Exposed via Liquid section settings/blocks. |
| **P2** | **02 — Shop / Product Grid** | Reusable product card snippet (`purelane-product-card.liquid`), real Shopify product data (title, price, compare-at price, featured image, sold-out state, URL), robust handling for edge-case seed products. |
| **P3** | **03 — Best-Selling Combos** | Horizontally browsable combo cards, product count/composition, savings messaging, pricing, CTA, mobile touch swipe behavior, reusable card structure, Theme Editor block architecture. |
| **P4** | **04 — Bundles** | Bundle tiers (Starter, Most Popular, Whole Home), tier pricing, per-product value messaging, benefit list, CTA, highlighted/most-popular visual state, block-based merchant configuration. |
| **P5** | **05 — Reviews Rail** | Rating summary, social proof count, auto-moving/scrollable review rail, reusable review cards, accessible marquee region, Theme Editor safety. |

### 3.3 Bonus Scope Policy
All non-required sections in `purelane-homepage.html` (ticker, nav, ingredients, pillars, proof, full range, why bundles, categories, trust bar, signup, footer, sticky CTA, progress rail, scene transitions) are **BONUS SCOPE**.

**Rule:** Never compromise the quality, accessibility, performance, or merchant editability of the 5 core sections to work on bonus scope.

---

## 4. Shopify Implementation & Dawn Architecture

1. **Shopify Native First:** The implementation is a Shopify theme built on stock **Dawn**. It must NOT be a static HTML/CSS site or a standalone JavaScript single-page app.
2. **Recommended Modular File Structure:**
   ```text
   purelane-shopify/
   ├── assets/
   │   ├── purelane.css
   │   └── purelane.js
   ├── sections/
   │   ├── purelane-hero.liquid
   │   ├── purelane-shop.liquid
   │   ├── purelane-combos.liquid
   │   ├── purelane-bundles.liquid
   │   └── purelane-reviews.liquid
   ├── snippets/
   │   ├── purelane-product-card.liquid
   │   ├── purelane-combo-card.liquid
   │   ├── purelane-bundle-card.liquid
   │   └── purelane-review-card.liquid
   ├── templates/
   │   └── index.json
   └── docs/
       ├── implementation-plan.md
       ├── qa-checklist.md
       ├── build-notes.md
       └── ai-workflow.md
   ```
3. **Real Shopify Data:** Product details (title, price, compare-at price, featured image, availability, URL) MUST come from standard Shopify Liquid objects (`product`, `variant`, `collection`). NEVER hardcode product attributes in Liquid template text.
4. **Metafields & Metaobjects:** Use custom metafields or metaobjects ONLY when solving a genuine data modeling requirement (e.g., custom bundle metadata, structured review data). Document all created definitions in `docs/build-notes.md`.

---

## 5. Prototype-to-Shopify Engineering Workflow

When converting visual elements from `purelane-homepage.html`:

```text
Prototype
  ↓
Understand Visual Structure & Geometry
  ↓
Identify Interactive Behaviors & Motion
  ↓
Identify Reusable Primitives & Snippets
  ↓
Identify Merchant-Editable Content Controls
  ↓
Map to Shopify Section Schema & Liquid Data Model
  ↓
Implement Production-Quality Shopify Code
```

- **Visual Fidelity:** Preserve prototype layout, spacing, typography, colors, card radii, shadows, visual hierarchy, button styling, and responsive breakpoints (375px and up).
- **No Redesign:** Do NOT redesign or alter the visual presentation based on personal preference.

---

## 6. Merchant Editability & Theme Editor Safety

### 6.1 Schema & Controls
Expose key merchant controls through Liquid section schemas:
- Headings, subheadings, supporting copy
- CTA labels and target URLs
- Product and collection pickers
- Repeatable blocks (combos, bundles, reviews, badges)
- Highlighted/featured tier flags

### 6.2 Theme Editor Safety Rules
The storefront must remain completely stable when merchants:
- Add, remove, or reorder sections in `index.json`
- Add, remove, or reorder blocks inside sections
- Modify section/block settings or change target products
- Reload the Theme Editor preview

### 6.3 Defensive JavaScript
- JavaScript must NOT assume fixed DOM structures or hardcoded element IDs.
- Scope scripts to specific section containers using `Shopify.designMode` listeners (`shopify:section:load`, `shopify:section:select`, `shopify:section:unload`).
- Check for element existence before adding event listeners or manipulating DOM nodes.

---

## 7. Quality, Performance & Accessibility Standards

### 7.1 Responsive Design
- Fully responsive from **375px viewport width upward**.
- Verify on mobile (~375px–414px), tablet, desktop, and large desktop screens.
- Preserve mobile-specific patterns (horizontal swipe rails, touch targets, adapted spacing).

### 7.2 Accessibility (a11y)
- Semantic HTML5 structure (`<section>`, `<header>`, `<h2>`, `<button>`, `<a>`).
- Full keyboard navigation with visible, clear `:focus-visible` states.
- WCAG AA compliant color contrast ratios.
- Respect `prefers-reduced-motion` media queries for animations and review rails.
- Accessible ARIA labels for icon buttons and interactive carousels.

### 7.3 Performance Optimization
- Optimize Core Web Vitals (LCP, CLS, INP).
- Native image lazy loading (`loading="lazy"`) with explicit `width`, `height`, and `sizes` attributes.
- Minimal CSS footprint and lightweight JavaScript execution.
- Prevent layout shifts by reserving visual aspect ratios for product images.

### 7.4 Edge Case Seed Data Requirements
The store seed data MUST contain at least 8 products, explicitly including:
1. Normal available product
2. **Sold-out product** (verify buy buttons disable gracefully)
3. **Product without an image** (verify visual fallback placeholder)
4. **Product with a very long title** (verify text wrapping and card geometry remain intact)

---

## 8. Change Management & Verification Protocol

### 8.1 Incremental Execution Loop
```text
Analyze Spec → Plan Small Change → Implement → Inspect Output → Test Edge Cases → Verify → Commit
```

### 8.2 Honest Completion Tracking
Never declare a feature "done" or "complete" without concrete empirical verification. Always label feature status clearly:
- `[IMPLEMENTED]` - Code written and functionally operating
- `[PARTIALLY IMPLEMENTED]` - In progress
- `[NOT IMPLEMENTED]` - Pending
- `[TESTED]` - Verified against visual, responsive, a11y, and Theme Editor criteria
- `[NOT YET TESTED]` - Implemented but unverified
- `[BLOCKED]` - Dependent on external asset or user input

---

## 9. Strict Task Prioritization Order

When deciding what to execute next, adhere strictly to this priority hierarchy:

1. **Master Assignment Requirements** (`Sakshi-assignment-shopify.md`)
2. **Required Five Sections** (Hero → Shop → Combos → Bundles → Reviews)
3. **Shopify Correctness** (Liquid, Dawn theme architecture)
4. **Merchant Editability** (Theme Editor settings & blocks)
5. **Pixel & Visual Accuracy** (Fidelity to `purelane-homepage.html`)
6. **Real Shopify Data Integration** (`product`, `collection` Liquid objects)
7. **Responsive Behavior** (375px to desktop)
8. **Accessibility Compliance** (Keyboard, focus, contrast, reduced motion)
9. **Performance Optimization** (CWV, asset loading)
10. **QA & Edge Cases** (Sold out, missing image, long title, Theme Editor safety)
11. **Documentation** (`docs/` build notes & AI workflow notes)
12. **Bonus Prototype Sections**

---

## 10. Submission Deliverables & Final Checklist

Before project completion, ensure all required submission assets are prepared:
- [ ] Shopify Development Store URL & Password
- [ ] GitHub Repository with clean commit history
- [ ] Documented Metafield/Metaobject definitions (if created)
- [ ] Build Notes (`docs/build-notes.md`) covering prototype changes & technical decisions
- [ ] AI Workflow Notes (`docs/ai-workflow.md`) detailing agent delegation, failures, & learnings
- [ ] Final audit checklist verified against `Sakshi-assignment-shopify.md`
