# Culterio. Brand System

![Culterio Brand System hub with a dark Blueprint theme and six color-coded brand identities](.github/assets/brand-system-hero.png)

Unified brand system for the Culterio ecosystem + John Adrian personal brand.

**v3.12.0 — Blueprint master.** One design language across everything, derived from the live `a consuming app`: Plus Jakarta Sans, dark canvas (`#0B1220`), bold/big/futuristic — each brand a single signature accent. Single source of truth = `BRAND_RULES.md`.

## Quick Start

Open `index.html` in a browser to explore the Brand Hub. After changing tokens, run `npm run build:css`.

Locally: open `index.html` in a browser — the Brand Hub. The living reference implementation is `a consuming app`.

Service addresses use `example.invalid` placeholders. Status displays and sample metrics are design demonstrations.

## Consuming the tokens (CSS / Tailwind)

Tokens are JSON, but live apps consume **generated CSS**. Build with:

```bash
npm run build:css      # tokens/*.json → dist/
```

Then, in an app:

```html
<link rel="stylesheet" href="dist/culterio.css" />   <!-- global scale: --ct-* -->
<link rel="stylesheet" href="dist/brands.css" />      <!-- all brands as [data-brand] -->
<body data-brand="vatra">                              <!-- switch brand by attribute -->
```

- `dist/culterio.css` — master scales as `--ct-*` (color, spacing, radius, shadow, type, motion).
- `dist/brands/<brand>.css` — one brand's semantic layer as `--brand-*` (swap the file = re-skin).
- `dist/brands.css` — every brand as a `[data-brand="…"]` block (John Adrian also ships `[data-theme="dark"]`).
- `dist/tailwind-preset.cjs` — `presets: [require('./dist/tailwind-preset.cjs')]` maps utilities (`bg-accent`, `rounded-md`) to the vars.

Proof it works: `build/preview.html` renders one component re-skinned across all six brands. **Never hand-edit `dist/` — regenerate.**

*Known limitation:* semantic key names aren't fully normalized across brands (Ferma uses `surface1/2/3`, others `background*`). The universal subset — `background`, `foreground`, `accent`, `accentHover`, `border`, `ring`, `success`/`warning`/`error` — is safe everywhere; see `docs/MATURITY.md` G9.

## The One Idea

Every brand wears the **same skeleton** — Plus Jakarta Sans, Blueprint structure, spacing, radius — and changes exactly **one thing: its signature accent.** No more six-brands-in-six-worlds sprawl.

## Brands

![Brand cards for Culterio, Vatra, Cuget Pro, Ferma, Studio, and John Adrian, each with its signature accent and illustration](.github/assets/brand-cards.png)

| Brand | Domain | Base | Signature accent | Style |
|-------|--------|------|------------------|-------|
| **Culterio.** | culterio.com | dark `#0B1220` | Ember `#F97316` | Blueprint parent |
| **Vatra** | example.invalid | dark `#0B1220` | Cobalt `#004494` + Ember | **Blueprint reference** |
| **Cuget Pro** | example.invalid | dark `#0B1220` | Violet `#8B5CF6` | AI memory |
| **Ferma** | example.invalid | light `#F9F9F6` | Forest `#2D5016` + Gold | Agricultural |
| **Studio** | desktop app | dark `#0B1220` | Forest `#2D5016` + Gold | Agricultural / dev |
| **John Adrian** | johnadrian.work | dark `#0B1220` | Cobalt + Ember | Personal |
| **Chronicle** | — (theme) | light paper `#F1EEE6` | Signal orange `#F5931E` + Data blue `#1D5BD8` | Editorial — artifacts, reports, dashboards |


## The 2-Font System

| Family | Role |
|--------|------|
| **Plus Jakarta Sans** | Display, headings, body — universal, bold/big/geometric |
| **JetBrains Mono** | Code, data, terminal — locked |

The whole ecosystem shares Plus Jakarta Sans. Retired in v3.0: Syne, Manrope, Inter, Fraunces, Sora, DM Sans, Playfair, Cormorant, IBM Plex Mono.

## Structure

```
brand-system/
├── index.html                     # Brand Hub — start here
├── BRAND_RULES.md                 # Brand law — Blueprint master
├── CHANGELOG.md                   # Version history
├── tokens/
│   ├── design-tokens.json         # Blueprint master (single source of truth)
│   ├── tokens-culterio.json       # Culterio. — cobalt
│   ├── tokens-vatra.json          # Vatra — cobalt + ember (reference)
│   ├── tokens-cuget-pro.json      # Cuget Pro — violet
│   ├── tokens-ferma.json          # Ferma — forest + gold
│   ├── tokens-studio.json         # Studio — forest + gold
│   ├── tokens-john-adrian.json    # John Adrian — cobalt + ember
│   └── tokens-chronicle.json      # Chronicle — paper + signal orange + data blue (artifacts/dashboards)
├── brandbook/                     # 01-07 — Blueprint (done)
├── subbrand-profiles/             # 6 brands — Blueprint (done)
├── docs/                          # MATURITY.md — the road to maturity
├── projections.html               # Web + print mockups (Blueprint applied)
├── templates/                     # starter · component kit · print (card + letterhead)
├── assets/logo/                   # outlined-SVG wordmark logos (dark/light/mono/white + sub-brands)
├── build/                         # build-css.mjs (tokens→CSS) · preview.html (consumption proof)
└── dist/                          # GENERATED CSS — culterio.css · brands/*.css · tailwind-preset.cjs
```

## Key Rules

- One language: Plus Jakarta Sans + Blueprint structure everywhere
- Each brand = one signature accent (blue family; agricultural brands keep green)
- "Culterio." always has a period
- "Cuget Pro" — capital C + P, never "cuget" (except URL paths / code)
- JetBrains Mono for code/data across all brands
- No decorative borders, no stock photos, left-align body text
- When in doubt, open `a consuming app`

## Sources

The palettes were reconciled against consuming apps and John Adrian’s design direction.

## Status

- **v3.4.0 — July 2026** (Blueprint master from a consuming app; palettes verified against live code; 2-font system)
- Tokens: complete (7 files, all JSON-valid; **95/95 references resolve** against the master)
- Brandbook (01-07) + 6 subbrand profiles: **Blueprint — done**
- Templates: page starter · component kit · print (card + letterhead)
- Logo assets: **outlined SVG set** (`assets/logo/`) — dark · light · mono · white + 6 sub-brands · `favicon.svg` (`C.` monogram)
- Consumable CSS: **`dist/`** generated from tokens (`--ct-*` global + `--brand-*` per brand + Tailwind preset)
- Figma library: **Variables** (Primitives + Scale + Brand-with-6-modes) — see [`docs/FIGMA.md`](docs/FIGMA.md)
- Projections: web + print mockups
- Maturity roadmap: see [`docs/MATURITY.md`](docs/MATURITY.md)



---

*Culterio. — Building tools for the land and the mind. The reference is `a consuming app`.*

## How it was built

John Adrian designed the brand system and directed the work. AI coding agents, Claude and Codex, wrote and tested most of the code under his review.

See the companion repository: [design-automation-showcase](https://github.com/johnadrian-work/design-automation-showcase).

## License

Code is licensed under the [MIT License](LICENSE). Brand names and logos are not licensed for reuse.
