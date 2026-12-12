# Changelog — Culterio Brand System

All notable changes to the Culterio brand system are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/). Versioning: SemVer.

---

## [3.12.0] — 2026-11-25

### Added
- Skin `vatra-v7` (`tokens/tokens-vatra-v7.json`, `[data-brand="vatra-v7"]`): brass on dark petrol for the Vatra V7 portal, from the approved portal palette. John: "Figma 1:1".
- AA gate fixes against the Figma values: `borderStrong` dark `#4A6670 → #556F79`, light `#A9A293 → #918B7E` (input boundary 3:1, WCAG 1.4.11); `textSubtle` dark `#8C9FA5`, light `#5A6662` (4.5:1 on hover). The Figma collection should take the same values.
- `npm run build:css`: 672/672 pairs pass WCAG AA.

---

## [3.11.0] — 2026-11-25

**Skins show across the whole page.** John: a skin changed only the title colour; it now tints the neutrals too.

### Added
- `themes.light/dark` in `tokens-culterio.json`, `tokens-cuget-pro.json`, `tokens-ferma.json`, `tokens-studio.json` override the neutrals (`bg`, `surface*`, `border*`, `textMuted`, `textSubtle`): the master values with the hue rotated to the brand colour in OKLCH, same lightness, lower chroma (ember 0.45, violet 0.8, forest 0.5). Pure white surfaces stay white.
- Contrast gate still 560/560 AA on every skin.
- `motion.easing.overshoot` (`--ct-ease-overshoot`, `cubic-bezier(0.34, 1.56, 0.64, 1)`): the small overshoot Vatra's animated widgets use on bars, rings and gauges.

### Rollback
- `git revert` this release, `npm run build:css`, then copy the generated assets in a consuming app.

## [3.10.0] — 2026-11-25

**Brand skins on one contract.** John: Culterio. gets ember as primary; every brand reuses the same `--ct-*` contract and changes only its signature.

### Added
- `themes.light` / `themes.dark` in `tokens-culterio.json` (ember primary, cobalt accent), `tokens-cuget-pro.json` (violet), `tokens-ferma.json` and `tokens-studio.json` (forest + gold). `tokens-vatra.json` and `tokens-john-adrian.json` declare they are the master.
- `dist/culterio.css` emits each skin as `[data-brand="<brand>"]` blocks that work with `data-theme` on the same or a nested element.
- `npm run contrast` checks every skin in both themes: 560 pairs (5 skins × 2 themes × 56).
- Skins are emitted inside `@scope ([data-theme])`, so the nearest theme wins at any depth (fixes nested themes: `html[light] > section[data-brand][data-theme=dark]` got the light primary). Checked in Chromium 131 on 8 nestings. Needs `@scope` (Chrome 118, Safari 17.4, Firefox 146).

### Rollback
- `git revert` this release, `npm run build:css`, then copy the generated assets in a consuming app.

---

## [3.9.0] — 2026-11-25

**Design-system foundations, structurally complete.** John: take every element of an external UI kit as a structural reference, keep our values. Lot 1 = tokens + AA gate + the Foundations page in Vatra.

### Added
- `themes.dark` + `themes.light` in `tokens/design-tokens.json`: one semantic contract with the same names in both themes — surfaces (bg, surface, raised, sunken, hover), border + border-strong, text (muted, subtle, inverse), primary/accent with hover, fg, soft, text, status success/warning/danger/info with fg + soft, ring, chart-1…7 + mono-1…3 + axis + grid, shadow xs…xl per theme. Emitted in `dist/culterio.css` as `--ct-<role>` (`:root` + `[data-theme="dark"]` dark, `[data-theme="light"]` light).
- `npm run contrast` (`build/contrast.mjs`): WCAG AA on 112 pairs (56 per theme), exit 1 on any fail. `build:css` runs it first, so a failing pair stops the build.
- Full ramps: cobalt 800–950 (OKLCH from cobalt-700), ember 50–950, slate 950.
- Typography: `weight` (300–800), `styles` (displayXl, displayL, heading, title, body, small, eyebrow, mono) → `--ct-type-<style>-size|line-height|weight|tracking`; line-height now emitted as `--ct-leading-*`.
- Motion: `ease-in-out`, `ease-out-soft`. `zIndex` (nav, overlay, modal, toast) → `--ct-z-*`. Shadow `xs`.

### Changed
- **Radius scale** 6/10/14/20/28 → 4/6/8/10/12/16/24 + full (`md` 10→8, `lg` 14→10, `xl` 20→12, `2xl` 28→16; new `xs`, `3xl`). No app consumes `--ct-radius-*` / `--ct-shadow-*` (the preview and Tailwind preset use the shared scale).
- `design-tokens.json` `$version` 3.6.0 → 3.9.0 (was out of sync with package.json 3.8.0).

### Unchanged
- Brand files (`dist/brands/*.css`) — only the banner moved.
- Gradients and grain stay forbidden on the master.

### Rollback
- `git revert` this release, then `npm run build:css` and copy the generated assets in a consuming app.

---

## [3.8.0] — 2026-11-18

**Chronicle — the editorial theme for artifacts and dashboards.** John picked the palette from a reference infographic: warm paper, black ink, signal orange highlight, saturated data blue.

### Added
- `tokens/tokens-chronicle.json` — light theme extending the master: `paper`, `ink`, `signal`, `data`, `alert` ramps; semantic roles; `dataviz` (5-colour categorical order, sequential blues, choropleth map states); editorial `patterns` (highlighted headline word, eyebrow, date badge, KPI row).

- `dist/brands/chronicle.css` + Chronicle block in `dist/brands.css`. Brands that define their own `color` ramps now also emit them as `--brand-color-<group>-<step>`.

### Fixed
- `build/build-css.mjs` resolves `{color.…}` refs against the brand file first, then the master (same rule as Vatra's `resolveRef`). Other brands' output unchanged.
- `package.json` version 3.8.0.

### Known
- Hex values are eyedropped from an image, approximate.
- Headline face stays Plus Jakarta Sans 800 (BRAND_RULES §4), not the reference's heavy grotesk.
- Consuming applications must import the generated assets to display the Chronicle theme.

---

## [3.7.0] — 2026-10-31

**Brand content became consumable data.** John: one place for everything. This repository remains the source of truth; a consuming app can copy the generated assets.

### Added
- `content/profiles.json` — the 6 sub-brand profiles (identity, palette, typography, principles, practice, logos, extras), extracted once from `subbrand-profiles/*.html`, lossless, hand-checked section by section.
- `content/brandbook.json` — the 7 brandbook pages as sections (text, cards, tables, do/don't pairs, swatches, scales, code). Visual demos (wordmark stages, clear-space box, misuse renderings, motion bars) are not data; their captions are kept.

### Known
- Ferma's sample line differs: BRAND_RULES §6 says "Calm precision for modern farming.", brandbook 05 says "Your land, understood." — not reconciled here (John decides).
- The original HTML pages remain available as a standalone reference.

---

## [3.6.0] — 2026-07-16

**Ferma gets its mark.** The C-brazde emblem (a C of field furrows) shipped with the product — splash, landing, favicon — and is now ratified as Ferma's official mark. Lockup **A: emblem + "Ferma"** chosen by John from the three-candidate decision sheet.

### Added
- `assets/logo/`: `ferma-lockup.svg` (forest), `ferma-lockup-white.svg`, `ferma-lockup-mono.svg`, `ferma-emblem.svg` (icon-only), `ferma-favicon.svg` (square app tile — white emblem on deep forest, Ferma's parallel of the parent `C.` monogram). All outlined paths, Manrope 800 −0.03em, font-independent.
- `build/ferma-lockup.mjs` — the reproducible logo generator. Reproducible: opentype.js + Manrope TTF.
- `BRAND_RULES.md` §5: "Ferma exception — the emblem lockup" — geometry (emblem 1.06em / gap 0.42em / cap midline), file table, "Ferma" not "Culterio" as lockup text, `subbrand-ferma.svg` demoted to family-sheet artifact.
- Ferma profile: Logo section (lockup light/dark, emblem, app tile).
- `assets/logo/index.html`: Ferma lockup section; stale "Missing: square icon" note fixed (shipped v3.4/v3.6).

### Changed
- Version 3.6.0 across package.json / master tokens / dist banners.


**Ferma re-ratified against the live product.** `example.invalid` (the farm platform) is the new Ferma — the brand system reconciles to it, same principle as the v3.0 pivot: the brand mirrors reality, not fiction.

### Changed — re-ratification (John approved, 2026-07-16)
- **Typography**: Ferma = **Manrope** (headings) + **Inter** (body) — second sanctioned exception in `BRAND_RULES.md` §4 (precedent: John Adrian/Geist). Manrope+Inter were retired in v3.0; re-admitted *for Ferma only*. JetBrains Mono stays universal.
- **Radius**: Ferma exception 4/6/8/12px (data-dense app scale) vs master 6/10/14/20/28.
- **Identity**: the Ferma product naming was reconciled across rules, profiles, and tokens.
- **Tagline**: ratified *"Calm precision for modern farming."* — kills the three-way drift (rules said "Your land, understood.", tokens said calm-precision, landing says its own RO marketing copy).
- **`tokens-ferma.json`**: `foregroundMuted` #727970 → **#5F665D** (WCAG 5.55:1 fix from live code); + `primary`/`primaryHover` (#173B1E working primary vs #2D5016 signature accent); + semantic tints (`successBg/Border`, `errorBg/Border`, `warningBg/Border`, `infoBg/Border`); + `warningInk`, `onAmber`, `info` #003758, `monitoring` #79564B; + `brand.statusHealth` pastel badges; provenance recorded.

### Added
- `build/build-css.mjs`: per-brand radius override → `--brand-radius-*` (emitted only where a brand defines one — Ferma).
- Ferma profile: Inter body type block, Health Badges (pastel) section, Calm Precision framing.

### Rebuilt
- `dist/` CSS + Tailwind preset + `figma-data.json` — all from tokens, banner v3.5.0.


**Hub = one place for everything.** The new artifacts were shipped but not discoverable from the homepage — now they are.

### Added
- Hub (`index.html`) **"Assets · Build · Design"** section: Logo &amp; Assets (`assets/logo/`), Token CSS — live (`build/preview.html`), Figma Library (external).
- Footer links to `docs/MATURITY.md`, `docs/FIGMA.md`, `CHANGELOG.md`.

### Changed
- Version pills + title + footer: `v3.0` → **`v3.4.0`**.

### Verification
- Rendered via headless Chromium: new section + pills correct, `errors: []`. Screenshot reviewed.

---

## [3.4.0] — 2026-07-15

**The square mark.** Closes the last flagged gap (G7): the wordmark-first brand now has a favicon/avatar mark.

### Added
- **`favicon.svg`** — the `C.` monogram: parent initial `C` (white, outlined from Plus Jakarta ExtraBold) + ember period on a dark `#0B1220` rounded square.
- `<link rel="icon" href="/favicon.svg">` wired into **all 20 HTML pages**.

### Changed
- `BRAND_RULES.md` §5 + `assets/logo/README.md`: the pending "square mark" decision → resolved to the `C.` monogram (square-only; the wordmark stays primary).

### Verification
- Rendered at 16/32/64/120px on light + dark via headless Chromium: legible, correct colors, ember period. Screenshot reviewed.

---

## [3.3.0] — 2026-07-15

**Tokens reach the design side.** The brand system now lives as a Figma Variables library — designers consume the same source of truth as code (gap G6).

### Added
- **Figma library** — Culterio. Brand System: 3 variable collections (Primitives 55 · Scale 21 · **Brand with 6 modes = 6 brands** × 11 semantics) + a Foundations page (6-brand re-skin demo + primitives palette). Every variable has WEB code syntax matching `dist/`.
- **`build/figma-data.mjs`** — reproducible extraction of the exact values seeding Figma → `dist/figma-data.json`.
- **`docs/FIGMA.md`** — library structure, brand↔mode map, consume + re-sync instructions.

### How
- Built via Figma MCP (`use_figma`, `figma-generate-library` skill): Phase 1 variables + Phase 2 Foundations page.
- The **Brand collection's 6 modes are the Figma-native equivalent of `[data-brand]`** — set a frame's mode, the whole design re-skins.

### Verification
- `get_screenshot` of the Foundations page reviewed: 6 brand cards correct (Ferma + John Adrian render light), primitives palette correct.

---

## [3.2.0] — 2026-07-15

**Tokens become consumable.** JSON tokens now compile to CSS + a Tailwind preset — the loop between the brand system and the live apps is closed. Kills manual-drift (gap G5).

### Added
- **`build/build-css.mjs`** — zero-dependency build: resolves every `{ref}` and compiles `tokens/*.json` into:
  - `dist/culterio.css` — master scales as `--ct-*` (125 vars: color, spacing, radius, shadow, type, motion, layout).
  - `dist/brands/<brand>.css` — per-brand semantic layer as `--brand-*` (36 unique names). Swap the file = re-skin.
  - `dist/brands.css` — all brands as `[data-brand="…"]` blocks; John Adrian also ships a `[data-theme="dark"]` block.
  - `dist/tailwind-preset.cjs` — utilities (`bg-accent`, `rounded-md`, `font-display`) mapped to the CSS vars.
- **`build/preview.html`** — consumption proof: one component re-skinned across all six brands + the John Adrian dark toggle, styled only from the generated vars.
- **`package.json`** — `npm run build:css`.
- README "Consuming the tokens" section.

### Verification
- 0 unresolved `{refs}` and 0 `undefined`/`NaN` in `dist/`.
- Rendered `build/preview.html` via headless Chromium: all 6 brands + dark toggle correct, `errors: []`. Screenshot reviewed.

### Known limitation
- **G9** — semantic key names aren't fully normalized across brands (Ferma `surface1/2/3` vs others `background*`). Universal subset documented; full normalization is future work.

---

## [3.1.0] — 2026-07-15

**Logo assets — the missing keystone.** The brand had a fully-specified wordmark (page 02) but zero asset files. Now shipped.

### Added
- **`assets/logo/`** — 10 outlined-SVG logo files (font-independent vector paths, cut from Plus Jakarta Sans ExtraBold via opentype.js):
  - Parent wordmark ×4: `-dark`, `-light`, `-mono` (print), `-white` (reversed).
  - Sub-brand wordmarks ×6: Vatra, Cuget Pro, Ferma, Studio, John Adrian, Git — each its own accent, no period.
- **`assets/logo/index.html`** — logo contact sheet (variants on their intended backgrounds).
- **`assets/logo/README.md`** — file map, generation method (reproducible), and the pending square-mark decision.

### Changed
- **`BRAND_RULES.md` §5 reconciled** to wordmark-first (was: retired "leaf/plant icon, 4 variants"). Now points to the real `assets/logo/` files, ember-period rule, 16px min, clear space. Closes gap **G4**.
- Brandbook `02-logo-system.html` now links to the downloadable asset sheet.

### Pending (flagged, not decided)
- **G7 — square icon/monogram** for favicons/avatars. The wordmark-first brand has none; introducing one is a John decision (options in `assets/logo/README.md`).

### Verification
- 10/10 SVGs well-formed XML, 0 NaN, sane viewBoxes.
- Rendered via headless Chromium (browser-verify): all wordmarks correct, ember period on parent only, per-brand accents correct, `errors: []`. Screenshot reviewed.

---

## [3.0.4] — 2026-07-15

Consistency & version-hygiene pass. First step of the documented road to maturity.

### Added
- **`docs/MATURITY.md`** — the maturity ledger: baseline audit (2026-07-15), the gap punch-list (G1–G8), the PR plan, and a milestone log. Answers "how did we reach maturity."
- `$version` + `$updated` on all 7 per-brand token files (previously only the master carried a version).

### Fixed
- `README.md` `Status`: was "Brandbook / subbrand profiles: Phase 2 (pending)" — contradicted the CHANGELOG (done in 3.0.2). Now reflects Blueprint-done reality (G1).
- `README.md` structure comment: `tokens-cuget-pro.json` labelled "cyan" → **violet** (matches token + rules) (G2).
- Token version drift: master `design-tokens.json` `$version` 3.0.0 → **3.0.4**, `$updated` → 2026-07-15 (G3).

### Verification
- `git diff --stat` shows the change set.
- All 7 token files re-validated as JSON; **95/95 cross-token references still resolve, 0 dangling**.

---

## [3.0.3] — 2026-07-05

### Added
- **Projections** (`projections.html`) — web + print mockups: landing, dashboard, mobile app, business card, letterhead, social.
- **Templates** (real, replacing the removed legacy stubs):
  - `templates/starter.html` — blank Blueprint page skeleton (one `--acc` to re-skin).
  - `templates/components.html` — component kit (buttons, cards, inputs, status, badges, table) with per-brand re-skin swatches.
  - `templates/print.html` — business card (85×55mm) + A4 letterhead, print-ready (`@media print`).
  - `templates/index.html` — templates landing.
- Hub Templates section re-linked to the real templates.

---

## [3.0.2] — 2026-07-05

Phase 2 completion, cleanup, and a unification audit.

### Added
- All 6 subbrand profiles + all 7 brandbook pages rebuilt to Blueprint (dark, Plus Jakarta Sans, per-brand accent). John Adrian profile matches the real johnadrian.work (light cream + dark toggle, Geist display).
- Big back-to-top button on all 14 pages.

### Removed
- Legacy `branding/` (8 pre-Blueprint explorations), `css/variables.css`, `templates/` stubs, `docs/`, `BRAND_AUDIT_RECOMMENDATIONS.md`. Repo is now 24 files, all Blueprint.

### Fixed (unification audit)
- `tokens-john-adrian.json` reconciled to the real brand: LIGHT-first cream `#FAF6EF` + dark variant + pastel block grounds (was stale dark-first `#0B1220`).
- `BRAND_RULES.md`: sanctioned the one font exception — John Adrian may use **Geist** for display only.
- Verified page ↔ token ↔ rules match for every brand accent; no legacy fonts or colors remain.

---

## [3.0.1] — 2026-07-05

Reconciled the master to the reference dashboard (John reviewed it live) and aligned accents.

### Changed
- **Theme flipped to DARK-first** — canonical surface `#0B1220` (a consuming app terminal-dark), not light paper. Token files for Culterio, Vatra, Cuget Pro, Studio, John Adrian moved to dark surfaces. **Ferma stays light** (sole farmer-facing exception).
- **Accents reconciled to a consuming app** (John's call): Culterio `cobalt → ember #F97316`; Cuget Pro `cyan → violet #8B5CF6`. Vatra stays cobalt, agriculturals stay green.
- Added `accentOnDark` variants (cobalt→`#5B9DFF`, forest→`#7FB985`, violet→`#A78BFA`) for legible names on the dark canvas.
- **Hub `index.html` rebuilt** in the reference dashboard design: dark canvas, 40/60 split product cards, ported the 6 product preview SVG illustrations. Blueprint content preserved.
- `design-tokens.json` gains a `$theme` dark surface reference. `BRAND_RULES.md` + `README.md` updated.

---

## [3.0.0] — 2026-07-05

**Blueprint master.** Re-founded the entire system on the live `a consuming app` design language, per John's direction: one bold/big/futuristic language across everything, each brand keeping only its own accent. This supersedes the v2.0 "amber Precision Dark" master (which had carried unverified colors from v1.0).

### The pivot
- **New master = Blueprint** (from `a consuming app`): Plus Jakarta Sans, cobalt/blue/cyan + white, bold/big/futuristic. Every subbrand inherits it and overrides one signature accent.

### Changed — colors corrected against LIVE code (the whole reason for v3.0)
- **Vatra:** emerald-black-terminal (fiction) → **cobalt `#004494` + ember `#F97316` on paper** (real). Green was only `--color-success`.
- **Studio:** amber Precision Dark (wrong) → **forest `#2D5016` + gold `#D4A017`** (real, agricultural).
- **John Adrian:** aqua `#4AFFE8` (previous portfolio) → **cobalt + ember** (real johnadrian.work). Aqua retired.
- **Cuget Pro:** amber → **cyan `#06B6D4`** (John's pick — differentiates from cobalt parent, stays blue family).
- **Culterio.** & **Ferma:** kept their verified accents (cobalt / forest), moved onto the Blueprint font + structure.

### Changed — typography
- **2-font system:** Plus Jakarta Sans (universal) + JetBrains Mono (data). Down from the v2.0 five.
- Master palette rebuilt blue-led: added cobalt / cyan / ember / slate / blueprint scales; removed aqua / rust / wheat / neutral.
- `design-tokens.json` → `3.0.0`. `BRAND_RULES.md` re-ratified as Blueprint law. `README.md` updated.

### Pending
- **Phase 2:** refresh brandbook and subbrand profiles to Blueprint with consistent public product naming.

- **Phase 3:** templates (web, print, app, animations).

---

## [2.0.0] — 2026-07-05

Full agency rebuild. Realigned the frozen v1.0 (April 2026) to the 2026 reality of the ecosystem. Resolves the "scattered / inconsistent" drift between the brand law and what actually shipped.

### Changed
- **AI memory layer rebranded:** Cuget Pro became the public product identity.

- **Personal brand canonicalized:** John Adrian at `johnadrian.work`. Use this name and canonical domain consistently.
- **Typography cut to a 5-font system:** Syne (display), Manrope (heading), Inter (body), JetBrains Mono (mono, locked), Fraunces (editorial serif accent). Down from 10 families.
  - Retired mappings: Playfair Display + Cormorant Garamond → Fraunces · IBM Plex Mono → JetBrains Mono · Sora → Syne + Inter · DM Sans → Inter.
  - Vatra display/body: Sora → Syne + Inter.
  - John Adrian: DM Sans → Inter (body); keeps Fraunces at display.
  - Ferma display: Playfair → Manrope.
- `design-tokens.json` bumped to `2.0.0`; typography families block reduced to 5.
- `BRAND_RULES.md` re-ratified (July 2026) with new hierarchy, palettes, voice, forbidden list, and naming conventions.
- `README.md` fully updated to v2.0 structure and brand tables.

### Added
- **Cuget Pro** as a full public subbrand — `tokens/tokens-cuget-pro.json` (deep black #0a0a0a, amber accent, Syne + Inter).
- **Studio** as a full public subbrand — `tokens/tokens-studio.json` (Precision Dark CLI, amber, Syne + JetBrains Mono).
- `CHANGELOG.md` (this file).
- Domain fields on John Adrian and Cuget Pro tokens.

### Removed
- Legacy engine-specific tokens were folded into the public product identity.

- `test_file.txt` — stray test artifact.

### Pending (next phases)
- Subbrand profile pages: `cuget-pro.html`, `studio.html`.
- Brandbook refresh: architecture page (Cuget Pro + Studio), typography page (5-font system).
- Templates: web, print, app, animations.

---

## [1.0.0] — 2026-04-08

Initial brand system. 23 files: master + subbrand tokens, brandbook 01-07, 5 subbrand profiles. Brands: Culterio., Ferma, Vatra, Cuget Pro. Public product naming was standardized.
