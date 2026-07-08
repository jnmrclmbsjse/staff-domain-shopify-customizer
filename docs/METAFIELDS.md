# Metafields — Product Specifications & Care section

The **Product specifications** section (`sections/product-specifications.liquid`) displays
custom product data that Shopify's native product fields don't cover. That data is stored in
**product metafields** under the `custom` namespace and read in Liquid as
`product.metafields.custom.<key>.value`.

Metafield **definitions and values are configured in the Shopify Admin**, not in theme code.
This document records the exact setup so it is reproducible.

## Definitions

Create these under **Admin → Settings → Custom data → Products → Add definition**. The
namespace and key must match **exactly** — the section reads each by fixed key.

| Name | Namespace and key | Type | Tab | Notes |
|------|-------------------|------|-----|-------|
| Material | `custom.material` | Single line text | Specifications | |
| Dimensions | `custom.dimensions` | Single line text | Specifications | |
| Weight | `custom.weight` | Single line text | Specifications | Plain text (e.g. `250 g`), **not** the Weight measurement type |
| Care instructions | `custom.care_instructions` | Multi-line text | Care | Line breaks are preserved (`newline_to_br`) |
| Warranty | `custom.warranty` | Single line text | Warranty | |

> **Type matters.** The section renders each value directly as text. Use **text** types
> only. Measurement types (Weight / Dimension) store an object (value + unit) and will not
> render as plain text. Ensure each definition has **Online Store / Web storefront access**
> enabled (default) so the theme can read it.

## Tab grouping

The section groups the metafields into tabs and omits any empty row or empty tab:

- **Specifications** — `material`, `dimensions`, `weight`
- **Care** — `care_instructions`
- **Warranty** — `warranty`

## Sample values (used on the demo product)

Set these under **Products → [a product] → Metafields**:

| Metafield | Sample value |
|-----------|--------------|
| Material | `100% Organic Cotton` |
| Dimensions | `30 × 40 × 2 cm` |
| Weight | `250 g` |
| Care instructions | `Machine wash cold on a gentle cycle.`<br>`Do not tumble dry. Iron on low heat.` |
| Warranty | `Covered by a 1-year limited manufacturer warranty.` |

To confirm graceful degradation, leave some fields blank on a second product — the section
drops the empty rows and any fully-empty tab automatically.
