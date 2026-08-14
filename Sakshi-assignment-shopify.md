# Troopod — AI Product Engineer Build Assignment

## Purelane Shopify Homepage

> **Purpose of this README:** This document converts the Troopod build assignment and the supplied `purelane-homepage.html` prototype into a single working specification for implementation, QA, and submission. It is intended to be the project's source-of-truth checklist while building the Shopify version.

---

## 1. Assignment Summary

Troopod is hiring for an **AI Product Engineer** role. The assignment is intentionally build-first rather than CV-first.

The company is an AI-native website growth partner working with DTC brands and wants engineers who can own client projects end to end: specification, implementation, QA, deployment, and handoff. The assignment therefore evaluates more than visual frontend work. It tests Shopify implementation, production-quality frontend engineering, merchant editability, responsiveness, accessibility, performance, QA discipline, deployment, and practical use of AI agents.

### The task in one sentence

> Take the provided Purelane homepage prototype (`purelane-homepage.html`) and rebuild its required five sections as a production-quality Shopify theme implementation on a clean Dawn development store, using real Shopify data and merchant-editable sections, while preserving the prototype's visual design and behavior.

---

## 2. Source of Truth

There are two primary sources for implementation:

1. **The Troopod assignment brief** — defines scope, constraints, acceptance criteria, deliverables, environment, and submission requirements.
2. **`purelane-homepage.html`** — defines the visual specification and the existing prototype behavior.

The design is the specification. The existing prototype code is **not** the production architecture to copy blindly.

The assignment explicitly allows changing the underlying HTML/CSS/JS when needed for production semantics, accessibility, performance, or breakpoint behavior, but the final visual output should remain faithful to the prototype.

---

## 3. Required Environment

### 3.1 Shopify

The implementation must run on a **Shopify development store**.

Required platform setup:

- Shopify Partner account
- Shopify development store
- Clean install of **Dawn**, Shopify's free/default theme
- Store configured with the required seed products

The assignment specifically asks candidates to build on stock Dawn rather than a premium theme so the reviewer can evaluate the candidate's own section architecture and implementation.

### 3.2 Development environment

The project may be developed locally using an IDE such as Antigravity / VS Code and Shopify tooling, but the actual deliverable must be a **Shopify theme implementation**, not a standalone static website.

The final implementation must be viewable on the Shopify development store supplied to Troopod.

### 3.3 Version control

The project must have a GitHub repository with commit history intact.

Commit history should communicate the implementation progression rather than collapsing the entire assignment into one final commit.

---

## 4. Prototype Overview

The supplied prototype is a single-file HTML homepage with substantial CSS and JavaScript. It contains the required sections plus several additional/bonus areas.

The prototype includes:

- scrolling promotional ticker
- fixed glass-style navigation
- hero section
- product promises / badges
- animated hero product stage
- automatic hero product rotation
- customer review marquee
- ingredients section
- how-it-works / pillars section
- proof / trust content
- best-selling combos
- bundle tiers
- shop/product grid
- full product range shelf
- bundle-value explanation
- bundle categories
- trust bar
- email/signup area
- footer
- sticky CTA
- scroll-driven background scene transitions
- section progress rail
- reveal-on-scroll animations
- responsive mobile behavior
- reduced-motion behavior

The assignment's required scope is narrower than the complete prototype.

---

# 5. Required Scope — The Five Priority Sections

The assignment explicitly asks for five sections. These are the core acceptance scope.

## 5.1 01 — Hero

Prototype target:

- visual hero area
- headline and supporting copy
- primary and secondary CTA
- product visual stage
- promotional pricing state(s)
- product promise badges
- responsive desktop/mobile behavior
- hero product animation/rotation behavior where appropriate

The supplied prototype currently shows:

- `Clean / That / Lasts` headline
- plant-based homecare messaging
- `Shop now` CTA
- `How it works` CTA
- plant-powered badge
- kids & pet safe badge
- zero harsh chemicals badge
- product stage states for one, two, and three products
- price/compare-at-price/savings presentation
- hero product transition animation

### Shopify requirement

The hero must be implemented as a real Shopify section rather than a copied static HTML block.

Merchant-editable content should be exposed through section settings/blocks where appropriate.

The section should remain valid when added, removed, reordered, or reconfigured through the Shopify Theme Editor.

---

## 5.2 02 — Shop / Product Grid

Prototype target:

- product grid / shelf
- reusable product cards
- product image
- product title
- rating/review presentation
- current price
- compare-at price
- discount presentation
- product badge where appropriate
- add-to-cart CTA

The prototype uses product-like content such as:

- Tap cleaner & limescale remover
- Kitchen cleaner, foaming
- product ratings and review counts
- sale price / compare price
- discount labels
- Add to cart

### Shopify requirement

Product information must come from **real Shopify product data**, not hardcoded Liquid strings.

At minimum, the implementation must correctly consume appropriate Shopify product fields for:

- title
- price
- compare-at price when present
- featured image when present
- availability / sold-out state
- product URL / purchase interaction

The product card should be reusable rather than separately hardcoded for each product.

---

## 5.3 03 — Best-Selling Combos

Prototype target:

- horizontally browsable combo cards
- savings messaging
- product count
- product composition
- combo title
- descriptive copy
- current price
- compare-at price
- savings amount
- CTA
- mobile swipe behavior

The prototype contains example combos such as:

- Kitchen essentials
- Laundry care bundle
- Complete home bundle
- Bathroom deep clean
- Hard water solution kit

The prototype also communicates savings and indicates that a bundle CTA should take the user into a bundle-selection flow.

### Shopify requirement

Combos should be implemented using reusable structures. Where appropriate, use section blocks so a marketing user can add/remove/reorder combo entries in the Theme Editor.

The underlying implementation should not require duplicating the entire card markup for each combo.

---

## 5.4 04 — Bundles

Prototype target:

- bundle-building section
- bundle tiers
- product quantity per tier
- current bundle price
- original/comparison price
- per-product value messaging
- benefit list
- CTA
- highlighted / most-popular state

The prototype contains three primary bundle tiers:

1. **Starter** — 2 products
2. **Most popular** — 3 products
3. **Whole home** — 5 products

Example prices in the prototype include ₹349, ₹499, and ₹799 with comparison prices shown.

### Shopify requirement

Bundle content should be represented through configurable data / blocks rather than hardcoded page markup where a merchant would reasonably need to edit it.

---

## 5.5 05 — Reviews Rail

Prototype target:

- overall rating summary
- review count / social proof
- horizontally moving review cards
- review rating
- review title
- review body
- reviewer identity
- associated product/context where shown
- marquee/rail behavior
- accessible review region

The prototype includes an auto-moving review rail and a summary such as:

- 4.8 rating
- 8,000+ reviews
- social-proof home count

### Shopify requirement

Review content should be structured and reusable rather than duplicated static markup.

The review rail must remain stable when the section is reconfigured or removed in the Theme Editor.

---

# 6. Everything Else Is Bonus Scope

The assignment explicitly says that the five required sections come first and that everything else in the prototype is bonus.

The supplied prototype contains additional sections/features including:

- ticker
- navigation
- ingredients
- how it works / pillars
- proof
- full range
- why bundles beat buying single
- find the right bundle / categories
- trust bar
- signup / email capture
- footer
- sticky CTA
- scroll progress rail
- background scene transitions

These can be implemented after the five required sections are strong.

### Prioritization rule

> Do not sacrifice the quality of the five required sections merely to increase the number of completed sections.

The assignment explicitly says Troopod does not expect all five sections to necessarily be finished and will evaluate what was done properly and what was intentionally cut.

---

# 7. Pixel Accuracy Requirement

The implementation must reproduce the supplied prototype rather than redesigning it.

The expected match covers:

- layout
- spacing
- typography
- colors
- sizing
- component geometry
- visual hierarchy
- card shapes
- button styling
- imagery/product treatment
- responsive behavior
- animation/interaction behavior where part of the design

The target viewport range begins at **375px and up**.

### Important rule

Do not replace the supplied design with a preferred redesign.

The implementation may improve the underlying code, but not the intended visual result.

---

# 8. Merchant-Editable Requirement

The storefront must be operable by a marketing team without requiring a developer for normal content/configuration changes.

### Do not hardcode merchant-controlled content

Examples of content that should generally be configurable:

- section headings
- supporting copy
- CTA labels
- CTA links
- product selections
- collections
- combo entries
- bundle entries
- reviews
- badges / labels where appropriate
- highlighted states / feature labels where appropriate
- visible counts / descriptive content where appropriate

### Theme Editor expectations

A merchant should be able to:

- add sections
- remove sections
- reorder sections
- add/remove/reorder repeated items represented as blocks
- change supported settings
- replace products or collections
- edit content exposed through schema

The page must not break when these operations happen.

---

# 9. Real Shopify Data Requirement

The assignment explicitly requires that **products, prices, and content come from the platform rather than hardcoded Liquid**.

Where Shopify has a native field, use the native field.

Where a native field does not exist, use an appropriate Shopify-native extension such as a metafield or metaobject when justified.

### Principle

```text
Shopify data
    ↓
Liquid / Theme architecture
    ↓
Reusable component
    ↓
Rendered storefront
```

Not:

```text
Hardcoded prototype text
    ↓
Copied into Liquid
```

---

# 10. Required Product Seed Data / Edge Cases

The development store must contain **at least eight products** that suit the Purelane brand.

The product set must deliberately include:

- at least one sold-out product
- at least one product with no image
- at least one product with a very long title
- other normal products sufficient to populate the required UI

### Why these matter

These products are test fixtures for robustness.

The implementation must not assume:

- every product is available
- every product has an image
- every title fits on one line
- all product data is complete

The resulting UI should handle these cases gracefully without breaking layout.

---

# 11. Reusability Requirement

Several parts of the prototype render similar card patterns.

The implementation should therefore favor reusable components/snippets rather than duplicated markup.

Examples include:

- product card
- combo card
- bundle card / tier
- review card
- buttons / common presentation primitives where useful

### Goal

A future product or content change should not require copying a large section of markup.

---

# 12. Theme Editor Resilience

The assignment explicitly requires that the implementation **survives the Shopify Theme Editor**.

Test at minimum:

- remove a section
- add a section
- reorder sections
- change section settings
- add/remove/reorder repeatable blocks
- replace products/collections
- reload the storefront after configuration changes

### JavaScript rule

JavaScript must not assume that all prototype sections always exist.

It should initialize against the actual DOM/section instance that exists.

If a merchant removes a section, the rest of the homepage must continue working without errors.

If a merchant adds/reconfigures a section, the associated behavior should initialize correctly.

---

# 13. Responsive Requirement

The design must work from **375px upward**.

At minimum, verify:

- 375px
- ~390px
- ~414px
- tablet width(s)
- desktop widths
- large desktop width(s)

The supplied prototype already includes mobile-specific rules, including behavior changes below approximately 760px and 420px.

Responsive implementation must preserve the intended composition rather than simply shrinking the desktop layout.

### Mobile-specific behaviors present in the prototype include

- reduced section spacing
- horizontal scrolling rails
- smaller product imagery
- mobile hero layout
- mobile badge strip
- mobile typography changes
- disabled/reduced decorative effects where appropriate
- reduced backdrop effects
- horizontal swipe affordances

---

# 14. Accessibility Requirement

The assignment explicitly requires:

- keyboard accessibility
- visible focus states
- sufficient contrast
- reduced-motion support

### Keyboard

Interactive controls should be reachable and usable using keyboard navigation.

### Focus

Interactive controls need an understandable `:focus-visible` presentation.

### Contrast

Text and controls must remain readable against their backgrounds in all supported states.

### Reduced motion

The prototype already contains reduced-motion logic. The Shopify implementation should preserve the accessibility intent while ensuring animations can be reduced/disabled for users who request reduced motion.

---

# 15. Performance Requirement

Performance is a first-class requirement.

Troopod explicitly calls out Core Web Vitals and says performance should be treated as a requirement rather than a cleanup pass.

Consider:

- image sizing and loading strategy
- unnecessary JavaScript
- expensive animations
- layout shifts
- DOM size
- CSS size and duplication
- unnecessary effects
- lazy loading where appropriate
- avoiding needless third-party dependencies
- minimizing work performed on page load
- safe animation behavior on low-powered/mobile devices

### Important

Do not destroy the visual design merely to optimize performance.

The objective is a faithful visual result implemented efficiently.

---

# 16. Production Code Quality

The delivered code should be:

- clean
- reviewable
- logically organized
- reusable
- maintainable
- semantically sensible
- free from obvious dead code
- free from unnecessary duplication
- safe when sections are missing or reordered

The assignment explicitly says the original file is not clean code and was not written for Shopify.

Therefore:

> The HTML prototype is the visual/behavioral reference, not the codebase to ship unchanged.

---

# 17. Prototype Behaviors to Preserve / Evaluate

The supplied prototype includes several behaviors that are relevant to the visual reference.

## 17.1 Hero product rotation

The hero contains multiple product states and automatic progression. The prototype uses timed progression and pauses/resumes based on interaction/visibility.

When implementing the Shopify version, preserve the intended experience while making the behavior safe inside a reusable Shopify section.

## 17.2 Scroll reveal

Prototype elements use reveal-on-scroll behavior.

The Shopify version may implement the same behavior in a reusable, section-safe way.

## 17.3 Scroll-driven scene transitions

The prototype has multiple background scenes whose appearance changes with scroll position.

This behavior is bonus compared with the five required sections, but if retained it must not introduce instability or break when sections are reordered/removed.

## 17.4 Progress rail

The prototype includes a desktop section progress rail.

It is not one of the five mandatory sections and should be treated as secondary scope.

## 17.5 Review marquee

The review section uses a moving rail / marquee presentation.

This behavior is within the fifth required section and therefore deserves priority.

## 17.6 Mobile swipe rails

The prototype includes horizontally scrollable areas for combos and product-range presentation.

The core combo behavior should remain intuitive on touch devices.

## 17.7 Reduced motion

The prototype includes a `prefers-reduced-motion` path that reduces animation/transition behavior. Preserve or improve this behavior in the Shopify implementation.

---

# 18. Suggested Shopify Theme Architecture

The exact file structure can be adapted, but the implementation should be modular.

Example:

```text
purelane-shopify/
├── assets/
│   ├── purelane.css
│   └── purelane.js
│
├── sections/
│   ├── purelane-hero.liquid
│   ├── purelane-shop.liquid
│   ├── purelane-combos.liquid
│   ├── purelane-bundles.liquid
│   └── purelane-reviews.liquid
│
├── snippets/
│   ├── purelane-product-card.liquid
│   ├── purelane-combo-card.liquid
│   ├── purelane-bundle-card.liquid
│   └── purelane-review-card.liquid
│
├── templates/
│   └── index.json
│
├── config/
├── layout/
├── locales/
└── docs/
    ├── implementation-notes.md
    ├── qa-checklist.md
    └── ai-workflow.md
```

This is a recommended architecture, not a rigid required path.

---

# 19. Shopify Section Schema Strategy

Each major required section should expose appropriate merchant controls through Shopify section schema.

### Hero — possible settings

- heading
- description
- primary CTA text
- primary CTA URL
- secondary CTA text
- secondary CTA URL
- hero product / products
- badge labels
- animation toggle or relevant behavior settings

### Shop — possible settings

- collection
- product count
- heading
- supporting content
- card/badge settings where reasonable

### Combos — possible block settings

- title
- description
- product selections
- price / offer representation where the business model requires configuration
- savings copy
- CTA
- featured/highlighted state

### Bundles — possible block settings

- tier label
- product count
- products
- price
- comparison price where appropriate
- benefits
- highlight state
- CTA

### Reviews — possible block settings

- rating
- reviewer name
- review title
- review body
- product/context

The exact schema should be designed around the merchant workflow and Shopify data model, not merely around exposing every visual CSS value.

---

# 20. Metafields / Metaobjects

The assignment asks for any metafield or metaobject definitions created as part of the build.

Create them only where they solve a real content-modeling problem.

Examples of potential use cases may include:

- structured review metadata
- custom bundle metadata
- custom marketing content that does not map naturally to native Shopify fields
- structured product-specific presentation data

Do not introduce custom data models solely to demonstrate that metafields/metaobjects were used.

Document every custom definition that is actually created.

---

# 21. QA Strategy

QA should cover both visual correctness and functional correctness.

## 21.1 Visual QA

Compare the Shopify implementation against the prototype at representative viewport sizes.

Check:

- section order
- max-widths
- alignment
- spacing
- typography
- colors
- border radii
- shadows
- imagery scale
- product positioning
- CTA dimensions
- card dimensions
- mobile behavior

## 21.2 Functional QA

Verify:

- product data renders from Shopify
- add-to-cart interactions work as intended for supported products
- sold-out products do not present an invalid purchase path
- missing images do not break cards
- long titles do not break layouts
- links work
- section settings persist
- blocks can be reordered
- section removal does not generate JavaScript errors

## 21.3 Accessibility QA

Verify:

- keyboard tab order
- focus visibility
- button/link semantics
- headings hierarchy
- meaningful accessible labels
- contrast
- reduced-motion behavior

## 21.4 Theme Editor QA

Verify the page after:

- removing a required section
- adding it again
- reordering sections
- modifying settings
- modifying blocks
- changing products
- changing collections

---

# 22. Known Prototype Risks / Things to Review Rather Than Copy Blindly

The source file was explicitly described as fast prototype code rather than clean production Shopify code.

Potential areas to review during conversion:

- hardcoded product-like content
- inline styles
- duplicated markup
- fixed IDs assumed by JavaScript
- global JavaScript that assumes one static page structure
- data encoded directly in CSS or prototype-specific selectors
- prototype-only visual assets
- decorative effects with non-trivial performance cost
- static pricing/content that should become Shopify data
- inaccessible or non-semantic controls
- interactions whose behavior depends on a fixed DOM order

### Rule

When improving any of these, preserve the intended visual output unless the assignment explicitly allows a behavior change.

---

# 23. Definition of Done — Core Five

The assignment is considered core-complete only when all five required sections are implemented and satisfy the following.

## Hero

- [ ] visually matches prototype
- [ ] responsive from 375px upward
- [ ] merchant-editable settings
- [ ] product/content data modeled appropriately
- [ ] animation is robust
- [ ] reduced motion supported
- [ ] keyboard/focus behavior valid

## Shop

- [ ] visually matches prototype
- [ ] real Shopify products
- [ ] reusable product card
- [ ] price/compare-at-price handling
- [ ] availability handling
- [ ] image-missing handling
- [ ] long-title handling
- [ ] merchant can configure source/selection where appropriate

## Best-Selling Combos

- [ ] visually matches prototype
- [ ] reusable card structure
- [ ] merchant-editable combo entries
- [ ] responsive horizontal browsing
- [ ] CTA behavior works
- [ ] no section-JS dependency that breaks after Theme Editor changes

## Bundles

- [ ] visually matches prototype
- [ ] tier/block-based configuration
- [ ] product count and pricing presentation
- [ ] benefits
- [ ] highlighted state
- [ ] CTA
- [ ] merchant-editable structure

## Reviews

- [ ] visually matches prototype
- [ ] rating summary
- [ ] reusable review cards
- [ ] horizontally moving/scrollable presentation
- [ ] reduced motion handling
- [ ] accessible semantics
- [ ] theme-editor-safe behavior

---

# 24. Definition of Done — Global

- [ ] Built on clean Dawn
- [ ] Runs on Shopify development store
- [ ] Uses real Shopify product data
- [ ] At least eight seed products exist
- [ ] Includes sold-out product
- [ ] Includes no-image product
- [ ] Includes very long-title product
- [ ] Merchant can edit relevant content through Theme Editor
- [ ] Sections can be added/removed/reordered safely
- [ ] Repeated cards use reusable structures
- [ ] Responsive from 375px upward
- [ ] Keyboard accessible
- [ ] Focus states present
- [ ] Contrast reviewed
- [ ] Reduced motion supported
- [ ] Core performance reviewed
- [ ] JavaScript is resilient to missing/reordered sections
- [ ] GitHub repository exists
- [ ] Commit history remains intact
- [ ] Any custom metafields/metaobjects documented
- [ ] Build notes prepared
- [ ] AI workflow notes prepared
- [ ] Dev store URL ready
- [ ] Dev store password ready

---

# 25. Submission Deliverables

Troopod asks for the following:

## 1. Dev store URL and password

The reviewer must be able to access the working Shopify development store.

## 2. GitHub repository

The repository must contain the implementation with commit history intact.

## 3. Metafield / Metaobject definitions

Provide any definitions created during implementation.

## 4. Short build notes

Explain:

- what you flagged in the original file
- what you changed in the code
- why you changed it
- what you would do with more time

## 5. Short AI workflow notes

Explain:

- what you delegated to AI/agents
- where the AI workflow failed
- how you caught/fixed those failures
- what you would systematize if repeating this for twenty projects

---

# 26. Submission Email

Send the submission to:

**nj@troopod.io**

Subject line:

**AI Product Engineer Assignment - Your Name**

The assignment states that all submissions are reviewed and shortlisted candidates proceed to a technical interview round.

---

# 27. Deadline

The deadline is stated as:

> **2 days from the email that brought you to the assignment.**

The assignment also explicitly says the team does not expect all five required sections to necessarily be finished. The quality of the work and the judgment about what to complete versus cut are part of the evaluation.

---

# 28. Recommended Two-Day Priority Order

Because the assignment is time-boxed, use this order:

### Priority 1 — Foundation

- Shopify Partner / development store
- Dawn
- Git repository
- prototype inspection
- implementation plan
- theme structure

### Priority 2 — Required sections

1. Hero
2. Shop / product grid
3. Best-selling combos
4. Bundles
5. Reviews

### Priority 3 — Quality

- Theme Editor resilience
- responsive behavior
- accessibility
- performance
- edge-case products

### Priority 4 — Documentation

- build notes
- AI workflow notes
- metafield/metaobject definitions
- README / project documentation

### Priority 5 — Bonus prototype sections

Only after the core scope is strong.

---

# 29. AI-Assisted Development Rules for This Project

AI/agent usage is explicitly allowed and encouraged by the assignment.

However, the expected engineering process is not "generate everything and trust it."

Recommended loop:

```text
Specify
  ↓
Ask agent to inspect
  ↓
Generate a focused change
  ↓
Review diff
  ↓
Run / preview
  ↓
Compare against prototype
  ↓
Test edge cases
  ↓
Fix
  ↓
Commit
```

### Keep the AI tasks small enough to review

Examples:

- inspect prototype and produce architecture notes
- implement Hero only
- implement reusable product card
- implement Shop section
- implement Combo block/card
- implement Bundle section
- implement Review rail
- audit Theme Editor resilience
- audit responsive behavior
- audit accessibility
- audit performance

Avoid giving the agent a single enormous instruction to build the entire assignment without review checkpoints.

---

# 30. Project Documentation to Maintain

Recommended project docs:

```text
/docs/
├── implementation-plan.md
├── qa-checklist.md
├── build-notes.md
└── ai-workflow.md
```

### `implementation-plan.md`

Record:

- prototype mapping
- Shopify section architecture
- reusable components
- data model decisions
- settings/schema decisions

### `qa-checklist.md`

Record:

- viewport tests
- product edge-case tests
- Theme Editor tests
- accessibility tests
- performance checks

### `build-notes.md`

Record:

- original prototype issues
- production changes
- reasoning
- remaining gaps

### `ai-workflow.md`

Record:

- delegated tasks
- failures
- verification process
- lessons
- repeatable workflow ideas

---

# 31. What Counts as a Bad Implementation

The following approaches would conflict with the spirit of the assignment:

### Static-site-only implementation

Building the entire site as a normal HTML/CSS/JS site and deploying it elsewhere rather than implementing it as a Shopify Dawn theme.

### Hardcoded Shopify content

Copying prototype prices, names, and marketing content directly into Liquid instead of using Shopify data where Shopify has a native model.

### Non-editable page

A page where the marketing team must edit Liquid for normal content changes.

### One giant section

Putting the whole homepage into one monolithic Liquid section with no reusable architecture.

### Fragile JavaScript

JavaScript that breaks when a section or block is removed/reordered.

### Desktop-only implementation

A page that looks acceptable at one desktop width but fails on mobile.

### Unverified AI output

Shipping generated code without testing visual accuracy, product edge cases, Theme Editor behavior, accessibility, or performance.

### Redesigning the brief

Replacing the supplied design with a preferred design rather than reproducing the prototype.

---

# 32. Final Reviewer Perspective

The submission should demonstrate the following mindset:

```text
Prototype
   ↓
Understand the visual/interaction specification
   ↓
Design a Shopify-native data + section model
   ↓
Build reusable production components
   ↓
Connect to real Shopify data
   ↓
Make it merchant-editable
   ↓
Preserve the visual result
   ↓
QA edge cases
   ↓
QA accessibility/performance
   ↓
Deploy
   ↓
Explain engineering + AI decisions
```

The core question is not merely:

> "Can I make this page look similar?"

It is:

> "Can I turn a visual prototype into a production-ready, reusable, merchant-operable Shopify experience and own the result from spec through deployment?"

---

# 33. Final Submission Checklist

Before sending the email, confirm all applicable items below.

- [ ] Shopify development store works
- [ ] Store password is available
- [ ] Dawn is the base theme
- [ ] Five required sections are present or clearly documented if incomplete
- [ ] Visual match reviewed against prototype
- [ ] Product data comes from Shopify
- [ ] 8+ seed products created
- [ ] Sold-out product tested
- [ ] No-image product tested
- [ ] Long-title product tested
- [ ] Theme Editor tested
- [ ] Sections can be reordered safely
- [ ] Blocks can be edited/reordered safely
- [ ] Mobile 375px+ tested
- [ ] Keyboard tested
- [ ] Focus states tested
- [ ] Contrast checked
- [ ] Reduced motion tested
- [ ] Performance reviewed
- [ ] JavaScript console checked for errors
- [ ] Reusable components used where appropriate
- [ ] Metafield/metaobject definitions documented
- [ ] Build notes completed
- [ ] AI workflow notes completed
- [ ] GitHub repo available
- [ ] Commit history intact
- [ ] Dev store URL ready
- [ ] Dev store password ready
- [ ] Email subject follows required format
- [ ] Submission sent to `nj@troopod.io`

---

# 34. Important Scope Reminder

**The five required sections are the priority.**

The prototype contains more content than the assignment requires. Do not let bonus work reduce the quality of the required implementation.

A strong submission is better than an incomplete attempt at every visible prototype feature.

---

## Appendix A — Prototype Section Map

The supplied prototype currently contains these major areas:

| Area | Prototype ID / location | Assignment priority |
|---|---|---|
| Promotional ticker | `.ticker` | Bonus |
| Navigation | `#hdr` | Bonus / shell |
| Hero | `.hero` | **Required** |
| Reviews | `#reviews` | **Required** |
| Ingredients | `#ingredients` | Bonus |
| How it works / pillars | `#how` | Bonus |
| Proof | `#proof` | Bonus |
| Best-selling combos | `#combos` | **Required** |
| Bundles | `#bundles` | **Required** |
| Shop | `#shop` | **Required** |
| Full range | `#range` | Bonus |
| Why bundles | `#whybundles` | Bonus |
| Bundle categories | `#categories` | Bonus |
| Trust bar | unnamed `.sec` | Bonus |
| Signup | unnamed `.sec` | Bonus |
| Footer | `footer` | Bonus / shell |
| Sticky CTA | `.sticky` | Bonus / shell |
| Scroll progress rail | `.rail` | Bonus |
| Scene background system | `#scenes` / scene classes | Bonus |

---

## Appendix B — Core Engineering Principles

1. **Design fidelity over redesign.**
2. **Shopify-native data over hardcoded prototype content.**
3. **Reusable components over duplicated markup.**
4. **Merchant editability over developer-only controls.**
5. **Graceful handling of missing/odd data.**
6. **Theme Editor resilience is mandatory.**
7. **Accessibility and performance are requirements, not polish.**
8. **AI accelerates implementation; engineering judgment still owns the result.**
9. **Document compromises honestly.**
10. **Ship the strongest subset rather than spreading effort too thin.**

---

## Appendix C — Reference Files

- `purelane-homepage.html` — supplied design prototype / visual and behavior reference.
- `README.md` — this implementation and submission checklist.

---

## Status

**Project:** Troopod AI Product Engineer Assignment

**Brand:** Purelane

**Platform:** Shopify / Dawn

**Primary deliverable:** Production-ready homepage sections on a Shopify development store

**Priority:** Hero → Shop → Best-selling Combos → Bundles → Reviews

**Deadline:** 2 days from the assignment email
