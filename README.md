# Staff Domain - Technical Assessment
## Task B — Shopify Customization

### Task details
Starting from a free Shopify theme (e.g., Dawn) on a development store:
1. Build a custom section that a merchant can configure from the Theme Editor, with at least
   two configurable settings.
2. Use a metafield to display custom product data that is not covered by Shopify&#39;s native
   product fields.
3. Add one piece of client-side interactivity using vanilla JavaScript (no heavy frameworks)
   to enhance the section.
4. Keep the Liquid code clean, reusable, and well structured.
   Submission:
   • Include the relevant theme section/snippet files in your repository.
   • Provide a preview link if possible.

> Note from Junmar: This task is built AI-assisted (Claude code)

---

## Solution overview

A custom **Product Specifications & Care** section for the product page. It surfaces custom
product data (stored in metafields) grouped into accessible tabs — **Specifications / Care /
Warranty** — and is fully configurable from the Theme Editor.

| Requirement | How it's met |
|-------------|--------------|
| 1. Custom section, Theme-Editor configurable, ≥2 settings | `sections/product-specifications.liquid` exposes heading, three tab labels, a show-icons toggle, color scheme, and padding (11 settings), plus a preset; limited to product templates via `enabled_on`. |
| 2. Metafield for custom product data | Reads product metafields under the `custom` namespace (`material`, `dimensions`, `weight`, `care_instructions`, `warranty`) — data not covered by native product fields. See `docs/METAFIELDS.md`. |
| 3. Client-side interactivity (vanilla JS) | `assets/product-specifications.js` defines a `<spec-tabs>` custom element implementing the WAI-ARIA tabs pattern: click plus Arrow/Home/End keyboard navigation, no framework. |
| 4. Clean, reusable Liquid | Row markup is extracted into the reusable `snippets/spec-row.liquid`; blank metafields and empty tabs are omitted gracefully. |

## Relevant files

- `sections/product-specifications.liquid` — the section and its `{% schema %}`
- `snippets/spec-row.liquid` — reusable label/value row (blank-safe)
- `assets/product-specifications.js` — `<spec-tabs>` vanilla-JS custom element
- `assets/section-product-specifications.css` — scoped styles (uses theme color-scheme variables)
- `templates/product.json` — registers the section on product pages
- `docs/METAFIELDS.md` — metafield definitions, types, and sample values
- `docs/DEVELOPMENT-PLAN.md` — phase-by-phase build log

## Preview link

The section is live on an unpublished theme on the development store. The store is password
protected, so a password is required to enter.

- **Preview (a product with data):** https://staff-domain-assessment.myshopify.com/products/the-collection-snowboard-liquid?preview_theme_id=187927724075
- **Store password:** `paocli`
- A second populated product: `the-collection-snowboard-oxygen`

After entering the password, open a product page above to see the **Specifications & Care**
section. Switch tabs with the mouse or keyboard (arrow keys / Home / End).

## Run locally

This theme is developed with the [Shopify CLI](https://shopify.dev/docs/themes/tools/cli)
against the development store (Shopify themes render server-side, so there is no Docker/local
runtime — the CLI serves a live preview backed by the store).

```bash
# 1. Install the Shopify CLI (Node 18+)
npm install -g @shopify/cli

# 2. From the repo root, start a live preview (hot-reloads on file changes)
shopify theme dev --store staff-domain-assessment.myshopify.com
```

- On first run, log in when the browser opens and enter the storefront password (`paocli`)
  when prompted.
- The preview is served at **http://127.0.0.1:9292**. Open a product page to see the section.

### Metafields
The section reads product metafields under the `custom` namespace. To reproduce the data on
a fresh store, create the definitions and values documented in
[`docs/METAFIELDS.md`](docs/METAFIELDS.md).

