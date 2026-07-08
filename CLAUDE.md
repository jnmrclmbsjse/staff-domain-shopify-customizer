# CLAUDE.md — Project Context

Context for any Claude Code session working in this repo. Read this first, then check
`docs/DEVELOPMENT-PLAN.md` for the live checklist + changelog.

## Project
Staff Domain technical assessment — **Task B: Shopify Customization** (see `README.md`).
Starting from the free **Dawn** theme on a development store, deliver:
1. A custom **section** configurable from the Theme Editor, with **≥2 settings**.
2. A **metafield** displaying custom product data not covered by native product fields.
3. One piece of **client-side interactivity in vanilla JS** (no heavy frameworks).
4. Clean, reusable, well-structured **Liquid**.

Deliverables: the theme section/snippet files in this repo + a preview link if possible.

## Working style (important)
- Proceed **one agreed phase at a time**. Do **not** plan or build ahead of the current
  phase; confirm with the user before moving on.
- Keep `docs/DEVELOPMENT-PLAN.md` **up to date after each phase**, including its changelog,
  so future sessions regain context cheaply (less token consumption).
- The user has limited Shopify experience — explain steps clearly and push back when
  something looks wrong.

## Git workflow
- **One feature branch + PR per phase.** Before proceeding with each phase, work on a
  feature branch and open a PR; do not commit straight to `main`.
- **Never attribute work to Claude.** No `Co-Authored-By: Claude` trailer on commits; no
  "Generated with Claude Code" (or any Claude mention) in PR titles/bodies. Present the work
  as the user's own, with clean human-authored descriptions.

## Dev environment
- **No Docker.** Shopify's storefront, Theme Editor, and metafields are server-side and
  proprietary; they cannot run locally. We use the **Shopify CLI** — theme files live in
  this repo and render against a cloud dev store with live hot-reload.
- Shopify CLI: **v3.94.3** (installed globally via npm). Node 20 / npm 10.
- Dev store: **staff-domain-assessment.myshopify.com** (free development store, created with
  generated test data → test products available for metafield work).
- **Run the live preview** (in a dedicated terminal, keep it open while working):
  ```
  cd "<repo root>"
  shopify theme dev --store staff-domain-assessment.myshopify.com
  ```
  It prompts for the **storefront password** (Admin → Online Store → Preferences → Password
  protection). Preview serves at **http://127.0.0.1:9292** and hot-reloads on file edits.
- The store also has themes `test-data` (live), `Horizon`, `debut-vintage-theme` — we ignore
  these and serve our **local Dawn** via `theme dev`.

## Repo layout
Clean official Dawn at the **repo root** (idiomatic Shopify theme-repo layout):
`assets/ config/ layout/ locales/ sections/ snippets/ templates/` plus assessment docs
(`README.md`, `STEPS-WITH-CLAUDE.md`, `CLAUDE.md`, `docs/`).

## Conventions to follow (from Dawn, match these)
- **Section skeleton:** model new sections on `sections/rich-text.liquid` — `{% schema %}`
  with `color_scheme` + padding settings + `presets`; outer wrapper class
  `color-{{ section.settings.color_scheme }} gradient section-{{ section.id }}-padding`;
  per-instance dynamic CSS in an inline `{%- style -%}` block.
- **Metafields:** access as `product.metafields.<namespace>.<key>.value`, always guard with
  `!= blank`. Real example: the `rating` block in `sections/main-product.liquid`.
- **Vanilla JS:** use a **custom element** (`class extends HTMLElement` +
  `customElements.define`), loaded via a deferred `<script src>`. It auto-re-initializes in
  the Theme Editor on `shopify:section:load`. Pattern lives in `assets/global.js`.
- **CSS:** one external `assets/section-<name>.css` for static styles (Dawn does NOT use the
  `{% stylesheet %}` liquid tag); dynamic per-instance values go in the inline `{%- style -%}`.
- **Product page:** composed in `templates/product.json`. Register a section there to show
  it by default; a `presets` block + `enabled_on: {templates:["product"]}` makes it
  addable/limited to product pages in the editor.

## Feature being built
**"Product Specifications & Care" section** (`sections/product-specifications.liquid`):
renders product metafields grouped into **tabs** (Specifications / Care / Warranty) with a
vanilla-JS `<spec-tabs>` custom element for accessible tab switching.
- Files: `sections/product-specifications.liquid`, `snippets/spec-row.liquid`,
  `assets/product-specifications.js`, `assets/section-product-specifications.css`;
  registered in `templates/product.json`.
- Metafields (product, namespace `custom`, created in Admin): `material`, `dimensions`,
  `weight` → Specifications tab; `care_instructions` (multi-line) → Care tab; `warranty` →
  Warranty tab. Blank values / empty tabs are skipped gracefully.

## Status
See **`docs/DEVELOPMENT-PLAN.md`** for the current phase, checklist, and changelog.
