# Logo Assets

The Culterio. logo **is the wordmark** — Plus Jakarta Sans ExtraBold (800), tracking −0.045em,
with the ember period. There is no separate icon. Full rules: [`../../BRAND_RULES.md`](../../BRAND_RULES.md) §5
and brandbook page [`02-logo-system.html`](../../brandbook/02-logo-system.html).

Preview all variants: open [`index.html`](index.html).

## Files

| File | Use |
|------|-----|
| `culterio-wordmark-dark.svg`  | on dark surfaces — ink `#F8FAFC` + ember period `#F97316` |
| `culterio-wordmark-light.svg` | on light surfaces — ink `#0F172A` + ember period |
| `culterio-wordmark-mono.svg`  | monochrome / print — all `#000000` |
| `culterio-wordmark-white.svg` | white / reversed — photography, dark grounds |
| `subbrand-vatra.svg`          | Vatra — cobalt `#5B9DFF`, no period |
| `subbrand-cuget-pro.svg`      | Cuget Pro — violet `#A78BFA`, no period |
| `subbrand-ferma.svg`          | Ferma — forest `#7FB985`, no period |
| `subbrand-studio.svg`         | Studio — forest `#7FB985`, no period |
| `subbrand-john-adrian.svg`    | John Adrian — cobalt `#5B9DFF`, no period |
| `subbrand-git.svg`            | Git — muted `#94A3B8` (specimen), no period |
| `ferma-lockup.svg`            | **Ferma emblem lockup** — forest, primary on light |
| `ferma-lockup-white.svg`      | Ferma lockup reversed — on dark |
| `ferma-lockup-mono.svg`       | Ferma lockup monochrome / print |
| `ferma-emblem.svg`            | Ferma emblem (C-brazde) icon-only |
| `ferma-favicon.svg`           | Ferma square app tile — white emblem on deep forest |

## Why outlined paths (not `<text>`)

These SVGs are **outlined vector `<path>` data**, not `<text>` referencing a font. They render
identically in any tool — browsers, Figma, Illustrator, print RIPs — with **no webfont dependency**.
The trade-off: to re-cut them (change wording/tracking) you regenerate, you don't edit text.

## How they were generated

Outlined from the real font with [`opentype.js`](https://github.com/opentypejs/opentype.js):

1. Fetch **Plus Jakarta Sans ExtraBold** (weight 800) TTF from Google Fonts.
2. Lay out each glyph at 1000 units/em, tracking −45 (−0.045em); the parent's `.` is placed and
   filled separately (ember) from the word (ink).
3. Emit `<path>` data with a tight, padded `viewBox`.

The original wordmark generator is not included. The outlined assets are committed.


## The square mark — `C.` monogram

Favicons, avatars, and app tiles need a **square** mark. It is the **`C.` monogram**:
the parent initial `C` (white, Plus Jakarta ExtraBold, outlined) + the ember period, on a
dark `#0B1220` rounded square. Lives at the repo root as [`favicon.svg`](../../favicon.svg)
(served at `/favicon.svg`, linked from every page).

- Use it **only** where a square is required. The wordmark remains the primary logo.


## Ferma — the emblem exception (v3.6)

Ferma is the one sub-brand with an **emblem**: the C-brazde mark (a C of field furrows), ratified
from the live product (`example.invalid` splash / landing / favicon) on 2026-07-16. Lockup =
emblem + "Ferma" in **Manrope ExtraBold 800** (Ferma's sanctioned font, BRAND_RULES §4), tracking
−0.03em, emblem 1.06em tall on the cap midline, gap 0.42em. Generator: `build/ferma-lockup.mjs`
(opentype.js, same recipe as the wordmarks). `subbrand-ferma.svg` stays for family sheets.
