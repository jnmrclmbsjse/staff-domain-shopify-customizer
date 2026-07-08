# DEVELOPMENT-PLAN.md

Living checklist + reference for building Task B. **Keep this up to date at the end of every
phase**, and add a Changelog entry. This lets future sessions regain context cheaply.
Project context lives in `CLAUDE.md`; task brief in `README.md`.

## Goal
Customize Dawn on a dev store to deliver: a Theme-Editor-configurable **section** (≥2
settings), a **metafield** showing custom product data, one piece of **vanilla-JS**
interactivity, and clean, reusable Liquid.

## Feature
**Product Specifications & Care** section for the product page — renders product metafields
grouped into **tabs** (Specifications / Care / Warranty) with a vanilla-JS `<spec-tabs>`
custom element.

## Phase checklist

### Phase 1 — Store setup & dev environment ✅ DONE
- [x] Install Shopify CLI (v3.94.3)
- [x] Create Shopify Partner account + free dev store `staff-domain-assessment.myshopify.com`
- [x] Store created with generated test data (test products available)
- [x] Place clean official Dawn at repo root
- [x] Authenticate CLI + run `shopify theme dev` → Dawn preview loads at localhost:9292,
      product pages work
- **Done when:** live localhost preview shows Dawn and a product page renders. ✅

### Phase 2 — Documentation scaffolding ⏳ IN PROGRESS
- [x] Create `CLAUDE.md` (durable project context)
- [x] Create `docs/DEVELOPMENT-PLAN.md` (this file)
- [ ] User review of both docs
- **Done when:** both docs exist and the user confirms they're accurate.

### Phase 3 — Build the section files ✅ DONE (pending PR merge)
- [x] `sections/product-specifications.liquid` — schema (heading, 3 tab labels, show-icons
      checkbox, color_scheme, padding, `presets`, `enabled_on: product`) + tab/panel markup
- [x] `snippets/spec-row.liquid` — reusable label/value row, renders nothing when blank
- [x] `assets/product-specifications.js` — `<spec-tabs>` custom element (click + keyboard,
      ARIA)
- [x] `assets/section-product-specifications.css` — scoped static styles
- [x] Register section in `templates/product.json` (`sections` + `order`)
- **Done when:** files exist, `shopify theme check` clean, section appears on the product
  page (empty state OK before metafields exist).
- **Notes:** built on branch `feat/product-specifications-section` → PR to `master`.
  `theme check` shows no real offenses on our files (the `ValidSchema` errors are a
  network/tooling artifact affecting all Dawn sections; `OrphanedSnippet` on `spec-row` is a
  false positive — it is rendered by the section). JSON of `product.json` and the section
  schema validated independently.

### Phase 4 — Metafields (Admin, user-guided) ✅ DONE
- [x] Create product metafield definitions (namespace `custom`): `material`, `dimensions`,
      `weight` (single-line text), `care_instructions` (multi-line text), `warranty`
      (single-line text)
- [x] Set sample values on test products (`the-collection-snowboard-liquid`,
      `the-collection-snowboard-oxygen`)
- **Reference:** exact keys, types, and sample values are documented in
  [`docs/METAFIELDS.md`](METAFIELDS.md).
- **Done when:** a test product has metafield values and the section renders them. ✅

### Phase 5 — Verify end-to-end ✅ DONE
- [x] Product page shows heading + tabs with correct metafield data
- [x] Tab switching works via click and keyboard (Arrow/Home/End); ARIA updates
- [x] Theme Editor: heading, tab labels, show-icons, color scheme, padding all update live;
      section offered only on product templates
- [x] Blank-metafield product → empty rows/tabs omitted cleanly
- **Done when:** all the above pass. ✅ (confirmed by user)

### Phase 6 — Finalize ✅ DONE (pending PR merge)
- [x] Update `README.md` with solution overview, relevant files, run instructions, and
      preview link + password
- [x] Push unpublished theme "Product Specifications Demo" (#187927724075) for the preview
- [x] Finalize docs (this file)
- **Done when:** repo committed and a preview link exists. ✅
- **Note:** the `theme share` link did not bypass the dev-store password, so the README
  documents the preview URL + storefront password instead (user's choice).

## Changelog
_(newest first)_

### 2026-07-09 — Phases 4–6: metafields, verification, finalize
- Phase 4: created the five `custom.*` product metafield definitions (text types) and set
  sample values on `the-collection-snowboard-liquid` and `the-collection-snowboard-oxygen`;
  documented in `docs/METAFIELDS.md`.
- Phase 5: verified end-to-end — data renders in all tabs, mouse + keyboard tab switching,
  Theme Editor settings update live, section limited to product templates, empty
  rows/tabs omitted, responsive layout. All confirmed by the user.
- Phase 6: pushed unpublished preview theme "Product Specifications Demo" (#187927724075);
  updated `README.md` with a solution overview, requirement mapping, relevant files, run
  instructions, and the preview link + store password. Note: the CLI `theme share` link did
  not bypass the dev-store password (verified), so the README documents the URL + password.

### 2026-07-09 — Phase 3: build the Product specifications section
- Added `sections/product-specifications.liquid`: tabbed (Specifications / Care / Warranty)
  product-page section reading `product.metafields.custom.*`, with 11 Theme Editor settings
  (heading, 3 tab labels, show-icons, color scheme, padding), `presets`, and
  `enabled_on: {templates:["product"]}`. Empty tabs/rows omitted; editor-only hint when no
  metafields are set.
- Added `snippets/spec-row.liquid`: reusable `<dt>/<dd>` row that renders nothing when blank.
- Added `assets/product-specifications.js`: `<spec-tabs>` custom element — WAI-ARIA tabs
  (click + Arrow/Home/End keyboard, roving tabindex), re-inits on `shopify:section:load`.
- Added `assets/section-product-specifications.css`: scoped styles using Dawn color-scheme
  CSS variables; responsive row layout.
- Registered the section in `templates/product.json` (after `main`).
- Work on branch `feat/product-specifications-section`; opened PR to `master`.

### 2026-07-09 — Phase 2: documentation scaffolding
- Added `CLAUDE.md` (project context: task, dev env, store, conventions, feature, working
  style) and `docs/DEVELOPMENT-PLAN.md` (this checklist + changelog).
- Confirmed concept: "Product Specifications & Care" tabbed, metafield-driven section.

### 2026-07-09 — Phase 1: setup complete
- Installed Shopify CLI v3.94.3.
- Created Partner account + free dev store `staff-domain-assessment.myshopify.com` with
  generated test data.
- Pulled clean official Dawn to repo root (discarded Dawn's nested `.git` and README; kept
  assessment `README.md` / `STEPS-WITH-CLAUDE.md`).
- Authenticated CLI; `shopify theme dev` serves Dawn at localhost:9292; product pages work.
- Decided: no Docker (Shopify is server-side); theme files at repo root.
