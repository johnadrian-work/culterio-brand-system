# MATURITY.md — The Road to Maturity

> How the Culterio brand system got from "a fresh rebuild" to "stable, mature, extensible."
> This is the ledger. Every step that raised maturity is recorded here, with evidence.

**Scoring:** each axis 1–10. "Done" = *verifiable* (a command reproduces it), never a feeling.

---

## Baseline assessment — 2026-07-15

The v3.0 Blueprint system was re-founded on **2026-07-05** (10 days prior), reconciled against
live code (`a consuming app`, `a consuming app`, `a consuming app`, `johnadrian.work`). First formal
maturity audit:

| Axis | Score | Evidence |
|------|:----:|----------|
| **System / rules** | 8/10 | `BRAND_RULES.md` = ratified law: hierarchy, 13 forbidden, naming, override rules, period rule, font exception. |
| **Token architecture** | 9/10 | Proper 3-tier: master global scales → per-brand `semantic`/`brand` via `$extends` + references. 7 files, all JSON-valid, **95/95 references resolve, 0 dangling**. |
| **Verified against reality** | 9/10 | v3.0 pivot explicitly reconciled every palette to live app code — not fiction. |
| **Deliverable coverage** | 8/10 | 7 brandbook pages + 6 subbrand profiles + projections + 3 templates = 17 linked artifacts. |
| **Stability / shipped** | 6/10 | Historical baseline: the rebuild was still being integrated. |
| **Asset completeness** | 4/10 | **Zero logo asset files** — logo only exists as inline HTML/CSS wordmark. No favicon/app-icon. |
| **Consumability** | 4/10 | Tokens are JSON-only — no CSS/Tailwind export; live apps can't consume tokens → manual drift risk. |

**Verdict:** system/tokens/rules **mature (8/10)**; stability **medium (6/10)**. Solid foundation, not yet locked & shipped.

### Gaps found (the punch list)

| # | Gap | Severity | Closed by |
|---|-----|:--------:|-----------|
| G1 | README `Status` said brandbook/profiles "Phase 2 (pending)" — CHANGELOG says done. Self-contradiction. | low | **PR-A** ✅ |
| G2 | README structure comment: cuget-pro "cyan" — token + rules say violet. | low | **PR-A** ✅ |
| G3 | Version drift: master token `$version` 3.0.0 vs repo 3.0.3; per-brand files had no `$version`. | low | **PR-A** ✅ |
| G4 | **No logo asset files.** `BRAND_RULES.md` §5 still describes a retired "leaf/plant icon, 4 variants"; the ratified logo (page 02) is the **wordmark**. Contradiction + missing assets. | **high** | **PR-B1** ✅ |
| G5 | **No token→CSS/Tailwind export.** Apps re-hardcode values → drift. | **high** | **PR-B2** ✅ |
| G9 | Semantic key names not normalized across brands (Ferma `surface1/2/3` vs `background*`). Universal subset is safe. | low | future — surfaced by PR-B2 |
| G6 | No Figma library — design side can't consume the token system. | med | **PR-C** ✅ (foundations) |
| G7 | No favicon / app-icon (needs a square mark; wordmark-first brand has none). | med | **PR-D** ✅ (`C.` monogram) |
| G8 | System lives on a WIP branch, never promoted to `main`. | med | Separate gate — **John approves** promotion. |

---

## The plan — one artifact, one branch, one PR

Each step is small, reversible, documented .

| PR | Branch | Delivers | Closes | Version |
|----|--------|----------|:------:|:-------:|
| **A** | `brand/fix-consistency-2026-07-15` | Consistency pass + this doc | G1 G2 G3 | 3.0.4 |
| **B1** | `brand/logo-assets` | Real wordmark logo SVG set + §5 reconcile | G4 (G7 flagged) | 3.1.0 |
| **B2** | `brand/token-css-export` | `tokens → CSS custom props + Tailwind preset` build | G5 | 3.2.0 |
| **C** | `brand/figma-library` | Figma design-system library from tokens | G6 | 3.3.0 |

---

## Milestone log

### 2026-07-15 — PR-A · Consistency & version hygiene → v3.0.4
- Fixed G1: README `Status` now reflects Blueprint-done reality.
- Fixed G2: cuget-pro comment cyan → violet.
- Fixed G3: master token bumped 3.0.0 → 3.0.4; `$version` + `$updated` added to all 7 per-brand token files.
- Seeded this `MATURITY.md` ledger.
- **Verify:** `git diff --stat`; 7/7 tokens re-validated; 95/95 references still resolve.

### 2026-07-15 — PR-B1 · Logo asset set + §5 reconcile → v3.1.0
- Closed **G4** (high): shipped `assets/logo/` — 10 outlined-SVG logos (parent ×4 + sub-brands ×6), cut from Plus Jakarta Sans ExtraBold via opentype.js. Font-independent paths.
- Reconciled `BRAND_RULES.md` §5 wordmark-first (was the retired leaf-icon spec); added a contact sheet + README.
- **G7** (favicon/monogram) flagged for a John decision — no icon introduced unilaterally.
- **Verify:** headless-Chromium screenshot reviewed — wordmarks correct, ember period parent-only, accents correct, `errors: []`.
- Asset-completeness axis: 4/10 → **8/10**.

### 2026-07-15 — PR-B2 · Token → CSS/Tailwind export → v3.2.0
- Closed **G5** (high): `build/build-css.mjs` compiles `tokens/*.json` → `dist/` CSS (`--ct-*` global + `--brand-*` per brand) + Tailwind preset. Apps consume tokens directly — manual-drift killed.
- John Adrian's dark variant exported as a `[data-theme="dark"]` block (first-class light+dark).
- **Verify:** `build/preview.html` — one component, six brands + dark toggle, all from generated vars; headless-Chromium screenshot reviewed, `errors: []`.
- Surfaced **G9** (new, low): semantic key names not normalized across brands (Ferma `surface1/2/3` vs `background*`). Universal subset documented.
- Consumability axis: 4/10 → **8/10**.

### 2026-07-15 — PR-C · Figma Variables library → v3.3.0
- Closed **G6** (med): the brand tokens now live as a Figma Variables library — Primitives (55) + Scale (21) + **Brand with 6 modes = 6 brands** (11 semantics each) + a Foundations page.
- The Brand collection's 6 modes are the Figma-native `[data-brand]`: set a frame's mode → whole design re-skins.
- `build/figma-data.mjs` + `dist/figma-data.json` make the seed values reproducible; `docs/FIGMA.md` documents structure + re-sync.
- **Verify:** `get_screenshot` of the Foundations page reviewed — 6 brand cards correct (Ferma/John Adrian light), palette correct.
- Foundations v1; full component library = follow-up.

### 2026-07-15 — PR-D · Favicon (`C.` monogram) → v3.4.0
- Closed **G7**: `favicon.svg` — the `C.` monogram (initial + ember period on a dark rounded square), wired into all 20 pages.
- Resolves the one square-mark decision flagged in PR-B1; wordmark stays primary.
- **Verify:** rendered 16–120px on light/dark via headless Chromium, screenshot reviewed.

### 2026-07-16 — PR-E · Ferma re-ratification vs live product → v3.5.0
- The product moved: `example.invalid` (a consuming app, *Calm Precision* system) is the real Ferma; brand reconciled to it — fonts (Manrope+Inter, sanctioned exception §4), radius (4/6/8/12), domain, tagline, WCAG muted fix, new semantics (tints, warningInk, onAmber, info, monitoring, statusHealth).
- **Verify:** `node build/build-css.mjs` green (banner v3.5.0); `--brand-radius-*` emitted for Ferma only (vatra.css: 0 radius vars); `figma-data.json` regenerated — foregroundMuted #5F665D flows through.
- Follow-up flagged: `assets/logo/subbrand-ferma.svg` is still cut from Plus Jakarta Sans — re-cut in Manrope is a **John decision** (logos are frozen artifacts; type ratification doesn't auto-change logos).

### 2026-07-16 — PR-F · Ferma emblem lockup → v3.6.0
- Ratified the product's C-brazde emblem as Ferma's mark; lockup **A ("Ferma", Manrope 800)** picked by John from a 3-candidate visual decision sheet (Artifact).
- Shipped 5 SVG assets + the generator (`build/ferma-lockup.mjs`) — committed, unlike the PJS one.
- Closes the "logo re-cut?" follow-up from PR-E: answer was neither PJS nor a re-cut — adopt the product's own emblem.
- **Verify:** contact-sheet screenshot of all 5 SVGs at working sizes (64/22/20px) reviewed in headless Chromium; `errors: []`.

*(Next milestones appended as each PR lands.)*

---

## How "mature" gets declared

The brand is **mature & stable** when:
- [x] All high-severity gaps (G4, G5) closed. — *PR-B1, PR-B2*
- [x] Logo asset set exists as files, and `BRAND_RULES.md` matches the ratified logo page. — *PR-B1*
- [x] Tokens are consumable by live apps (CSS/Tailwind export shipped). — *PR-B2*
- [x] Design side can consume the tokens (Figma Variables library). — *PR-C*
- [x] Favicon / square mark exists. — *PR-D*
- [x] The system is promoted to `main`. — *2026-07-15, John approved; `main` FF'd to v3.4.0*
- [x] Static HTML reference pages are included in this snapshot.

## ✅ Status: MATURE & STABLE — v3.4.0, 2026-07-15

Every box checked. The historical milestone completed the static reference and generated assets. Only low-priority
refinements remain (**G9** semantic-key normalization; a full Figma *component* library beyond
foundations) — improvements, not maturity blockers.
