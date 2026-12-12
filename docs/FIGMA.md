# Figma Library

The Culterio. brand tokens, live as **Figma Variables**. Same source of truth as `tokens/` and `dist/` —
just consumable by designers. Built via the Figma MCP from `dist/figma-data.json`.

Create a Figma library from the included token data; no private design file is required.

> Foundations v1 — variables + a Foundations page. A full component library is a follow-up.

---

## What's in it

Three variable collections + one documentation page.

| Collection | Modes | Holds | From |
|-----------|-------|-------|------|
| **Primitives** | `Value` (1) | 55 raw color vars (`cobalt/500`, `ember/500`, `forest/brand`, …). Hidden scopes — designers use semantics. | master color scales (`--ct-*`) |
| **Scale** | `Value` (1) | 21 FLOAT vars: `space/*` (GAP) + `radius/*` (CORNER_RADIUS). | `spacing`, `radius` |
| **Brand** | **6 — one per brand** | 11 semantic color vars (`surface/background`, `text/default`, `accent/default`, `border/default`, `status/*`, …). **Each mode = a whole brand.** | each `tokens-<brand>.json` semantic layer |

Every variable carries **WEB code syntax** (`var(--brand-accent)`, `var(--ct-radius-md)`, …) so Dev Mode
shows the real CSS var — round-trips 1:1 with `dist/`.

### The Brand collection is the point

The six modes **are** the six brands. Set any frame's Brand mode and every bound color re-skins at once —
the exact Figma-native equivalent of `[data-brand="…"]` in `dist/brands.css`.

| Brand mode | Accent | Surface |
|-----------|--------|---------|
| Culterio. | Ember `#F97316` | dark |
| Vatra | Cobalt `#004494` | dark |
| Cuget Pro | Violet `#8B5CF6` | dark |
| Ferma | Forest `#2D5016` | **light** |
| Studio | Forest `#2D5016` | dark |
| John Adrian | Cobalt `#004494` | **light** |

The **Foundations** page proves it: one card, bound to Brand variables, shown in all six modes side by side + the primitives palette. (Screenshot verified during the build.)

---

## Consume it

1. **Publish** the file as a team library (Assets → Publish).
2. In a design file, **enable** the Culterio. Brand System library.
3. Drop UI, bind fills/text/strokes to the semantic variables, then **switch the frame's Brand mode** to preview any brand.

## Re-sync when tokens change

The Figma variables mirror `tokens/`. When a token changes:

```bash
node build/figma-data.mjs > dist/figma-data.json   # re-extract the exact values
```

Then update the Figma variables to the new `dist/figma-data.json` (re-run the Figma MCP variable build, or
edit the changed variables by hand). The `dsb` sharedPluginData keys on every collection/variable make the
build idempotent — re-running updates in place, never duplicates.

> One-way for now: `tokens/` → Figma. Figma is not the source of truth; `BRAND_RULES.md` + `tokens/` are.

---

## Build provenance

`build/figma-data.mjs` extracts reproducible values into `dist/figma-data.json`. Apply them through the Figma Plugin API.
