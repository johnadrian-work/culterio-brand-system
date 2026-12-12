# BRAND_RULES.md — Culterio Brand Law

> This document is LAW. Not guidelines. Not suggestions. Not "best practices."
> Every decision below has been made. Follow it or justify why you broke it.
>
> Last ratified: July 2026 (v3.0 — Blueprint master) · amended 2026-11-25 (v3.9 — semantic contract, radius scale)

---

## 0. The One Idea

**One design language across the whole ecosystem.** It comes from `a consuming app` and it is called **Blueprint**: bold, big, futuristic. Plus Jakarta Sans. Dark canvas (`#0B1220`). Every brand wears the same skeleton — same font, same structure, same spacing, same dark surfaces — and changes exactly one thing: **its signature accent.**

If two Culterio surfaces don't feel like siblings, one of them is wrong.

---

## 1. Brand Hierarchy

**Culterio.** (with period) is the parent brand — the umbrella, the origin, the root namespace.

| Subbrand | Domain | Purpose | Signature accent | Facing |
|----------|--------|---------|------------------|--------|
| **Culterio.** | culterio.com | Parent brand. Identity root. | Ember `#F97316` | Public |
| **Vatra** | example.invalid | Personal hub / dashboard. **The Blueprint reference.** | Cobalt `#004494` + Ember | Public |
| **Cuget Pro** | example.invalid | AI memory product. Persistent recall. | Violet `#8B5CF6` | Public |
| **Ferma** | example.invalid | Farm platform — Culterio Ferma. *(light theme)* | Forest `#2D5016` + Gold | Public |
| **Studio** | — (desktop app) | FS25 map-dev toolkit. Tauri. | Forest `#2D5016` + Gold | Public |
| **John Adrian** | johnadrian.work | Personal brand. Portfolio. | Cobalt + Ember | Public |
| **Git** | example.invalid | Wordmark specimen. | Cobalt | Specimen |


### The period rule

**"Culterio." always ends with a period in official contexts.** Not "Culterio". Not "CULTERIO". The period is part of the brand — finality, precision, completeness. Subbrands do NOT carry the period.

---

## 2. Non-Negotiable Design Rules — The Blueprint Master

### Color — dark canvas + per-brand accent

| Token | Value | Usage |
|-------|-------|-------|
| `surface` | `#0B1220` | **Primary canvas.** The dark ground (a consuming app terminal-dark). |
| `surface-2` | `#0F172A` | Elevated surface / cards. |
| `surface-sunken` | `#1E293B` | Insets, borders, chips. |
| `ink` | `#F8FAFC` | Body text / headings on dark. |
| `ink-muted` | `#94A3B8` | Secondary text, labels. |
| `ember-500` | `#F97316` | **Culterio. signature** + warm accent (Vatra, John Adrian). |
| `cobalt-500` | `#004494` | **Vatra signature** + parent blue. On dark, use `cobalt-400 #5B9DFF` for text. |
| `violet-500` | `#8B5CF6` | **Cuget Pro signature** (memory / intelligence). |
| `forest` | `#2D5016` | **Ferma + Studio signature** (agricultural). |

On a dark canvas, dark accents (cobalt `#004494`, forest `#2D5016`) use their **lighter `-400` / `-300` variant** for name/text legibility, keeping the true color for tints and bars.

**Status colors (universal):** success `#10B981` · warning `#F59E0B` · error `#EF4444`.

**Ferma is the sole light-theme brand** — it serves farmers, not developers (surface `#F9F9F6`). Structure and spacing stay Blueprint; type and radius follow Ferma's sanctioned exceptions (§4, §Structural). Studio keeps agricultural green but on the dark canvas.

### Typography — The 2-Font System

| Family | Role | Scope |
|--------|------|-------|
| **Plus Jakarta Sans** | Display, headings, body — bold/big/geometric | Every brand, universal |
| **JetBrains Mono** | Code, data tables, terminal | Every brand, locked |

That is the entire type system. **The whole ecosystem shares Plus Jakarta Sans.** No third family without re-ratifying this document.

*Two sanctioned exceptions:*
1. **John Adrian** may use **Geist** for display headings only — a personal flourish on the portfolio. Plus Jakarta Sans remains its body and the ecosystem default.
2. **Ferma** uses **Manrope** (headings) + **Inter** (body) — the *Calm Precision* system shipped in `a consuming app` and ratified against live code 2026-07-16. JetBrains Mono stays for data. Ferma serves farmers on data-dense screens; the humanist Inter/Manrope pair reads better there than the geometric PJS.

No other brand adds a font.

Retired in v3.0: Syne, Fraunces, Sora, DM Sans, Playfair, Cormorant, IBM Plex Mono → replaced by Plus Jakarta Sans (or JetBrains Mono for data). *(Manrope + Inter were retired in v3.0 and re-admitted for Ferma only in v3.5.)*

### Structural rules

- **Feel:** bold, big, futuristic. Large display type, generous weight (700–800), tight tracking on headlines.
- **Status dots:** 8px circles.
- **Borders:** functional only — 1px `slate-200` hairlines. No decorative borders.
- **Radius scale (v3.9, John 2026-11-25):** 4 / 6 / 8 / 10 / 12 / 16 / 24px + full. Controls 8px, cards 12px, badges full. Nothing else. *(Was 6/10/14/20/28 until v3.8.)*
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px. 4px base.
- **Terminal prompts:** `$` `>` `⎿`.

### Semantic contract — light + dark *(v3.9, John 2026-11-25)*

Every UI reads **roles, not hex**: `--ct-bg`, `--ct-surface` (`-raised`, `-sunken`, `-hover`), `--ct-border` (`-strong`), `--ct-text` (`-muted`, `-subtle`, `-inverse`), `--ct-primary` (`-hover`, `-fg`, `-soft`, `-text`), `--ct-accent` (`-hover`, `-fg`, `-soft`), `--ct-success|warning|danger|info` (`-fg`, `-soft`), `--ct-ring`, `--ct-chart-1…7`, `--ct-chart-mono-1…3`, `--ct-chart-axis`, `--ct-chart-grid`, `--ct-shadow-xs…xl`. Same names in both themes, defined in `tokens/design-tokens.json → themes`.

- **Dark is canonical** (`:root`); light lives on `[data-theme="light"]` and works on any subtree.
- **AA is enforced, not hoped:** `npm run contrast` checks every pair (text 4.5:1, controls/fills/charts 3:1) and fails the build otherwise.
- **Text on a status colour uses its `-fg`**, never the fill. Accent (ember) is a fill with dark text (`--ct-accent-fg`), never text on light surfaces.
- Structure taken from an external UI kit; **values are ours** (cobalt, ember, Plus Jakarta Sans). Gradients and grain stay forbidden on the master.
- **Brand skins (v3.10, John 2026-11-25):** a brand changes only its signature roles — `primary*`, `accent*`, `ring`, a few chart series — in `tokens-<brand>.json → themes`. Everything else is the master contract. Switch with `data-brand="<brand>"` on any element. **Culterio.** = ember primary + cobalt accent; **Vatra** and **John Adrian** = master (cobalt primary, ember accent); **Cuget Pro** = violet primary; **Ferma** and **Studio** = forest primary + gold accent. The contrast gate checks every skin in both themes.

---

## 3. Subbrand Override Rules

### Subbrands MAY override:

- **Their one signature accent** (and an optional warm accent, e.g. ember).
- A dark variant surface (for dashboards, editors, terminals).
- Illustration style.

### Subbrands MUST keep:

- **Plus Jakarta Sans** as the type face. *(Sanctioned exceptions only: John Adrian display = Geist; Ferma = Manrope + Inter — §4.)*
- **JetBrains Mono** for all code and data.
- The **6 / 10 / 14 / 20 / 28px** radius scale. *(Ferma exception: 4 / 6 / 8 / 12px — data-dense app scale, ratified 2026-07-16.)*
- The **spacing scale** (4px base grid).
- **Motion easing values** from master tokens.
- The **bold/big/futuristic** structural feel.
- A **"Culterio." parent reference** in the footer.

If a subbrand breaks these, it is not a subbrand. It is a rogue project.

---

## 4. Subbrand Palettes

Locked unless explicitly re-ratified. Verified against live code, July 2026.

| Brand | Base | Accent | On-dark text | Warm | Font |
|-------|------|--------|--------------|------|------|
| **Culterio.** | dark `#0B1220` | Ember `#F97316` | `#F97316` | — | Plus Jakarta Sans |
| **Vatra** | dark `#0B1220` | Cobalt `#004494` | `#5B9DFF` | Ember | Plus Jakarta Sans |
| **Cuget Pro** | dark `#0B1220` | Violet `#8B5CF6` | `#A78BFA` | — | Plus Jakarta Sans |
| **Ferma** | light `#F9F9F6` | Forest `#2D5016` | — | Gold `#D4A017` | Manrope + Inter *(exception)* |
| **Studio** | dark `#0B1220` | Forest `#2D5016` | `#7FB985` | Gold | Plus Jakarta Sans |
| **John Adrian** | dark `#0B1220` | Cobalt `#004494` | `#5B9DFF` | Ember | Plus Jakarta Sans |
| **Git** | dark `#0d1117` | Cobalt `#004494` | `#5B9DFF` | — | Plus Jakarta Sans |

Vatra is the canonical reference — when in doubt about how Blueprint should look, open `a consuming app`.

---

## 5. Logo Rules

**The logo is the wordmark.** "Culterio." set in Plus Jakarta Sans ExtraBold (800), tracking −0.045em, with the ember period. There is no separate leaf/plant icon — the wordmark, and the period, are the mark. (Full spec: brandbook page 02.)

Asset files live in `assets/logo/` as **outlined SVG vector paths** — font-independent, they render identically without the webfont loaded:

| File | Use |
|------|-----|
| `culterio-wordmark-dark.svg` | on dark surfaces — ink `#F8FAFC` + ember period |
| `culterio-wordmark-light.svg` | on light surfaces — ink `#0F172A` + ember period |
| `culterio-wordmark-mono.svg` | monochrome / print — all black |
| `culterio-wordmark-white.svg` | white / reversed — photo, dark grounds |
| `subbrand-<name>.svg` | sub-brand wordmarks — own accent, no period |

- **The period** is part of the parent mark and is always ember `#F97316`. Only Culterio. carries it; sub-brands never do.
- **Minimum clear space:** 1× the wordmark cap height on all sides.
- **Minimum size:** 16px digital.
- **Never** stretch, rotate, skew, add shadows/glows, recolor the period, substitute the font, or animate the logo.
- On light backgrounds: dark / mono. On dark: white / reversed.

*Icon / favicon:* the one square mark is the **`C.` monogram** — the parent initial (white) + ember period on a dark rounded square, at [`favicon.svg`](favicon.svg). Use it **only** where a square is required (favicons, avatars, app tiles). The wordmark stays the primary logo; the monogram never replaces it in lockups.

### Ferma exception — the emblem lockup *(ratified 2026-07-16, John)*

**Ferma is the one sub-brand with an emblem**: the **C-brazde mark** (a C drawn from field furrows) — it shipped with the product (`example.invalid` splash, landing, favicon) and was ratified into the system, not invented here. Its lockup is **emblem + "Ferma"** set in **Manrope ExtraBold (800), tracking −0.03em** (Ferma's sanctioned font, §4):

| File | Use |
|------|-----|
| `ferma-lockup.svg` | primary — forest `#2D5016`, on light |
| `ferma-lockup-white.svg` | reversed `#F9F9F6`, on dark |
| `ferma-lockup-mono.svg` | monochrome / print |
| `ferma-emblem.svg` | icon-only — collapsed sidebar, small contexts |
| `ferma-favicon.svg` | square app tile — white emblem on deep forest `#173B1E` rounded square (Ferma's parallel of the `C.` monogram) |

- Lockup geometry: emblem height 1.06em, gap 0.42em, emblem centered on the cap midline. Single color per variant.
- The lockup text is **"Ferma"** — never "Culterio" alone (that's the parent's name; the pre-ratification landing lockup is superseded).
- `subbrand-ferma.svg` (Plus Jakarta wordmark) remains a family-sheet artifact for cross-brand contexts; it is no longer the product identity.
- All other wordmark rules (clear space, minimum size, never-list) apply to the lockup unchanged.

---

## 6. Voice & Tone

| Brand | Voice | Sample line |
|-------|-------|-------------|
| **Culterio.** | Technical, precise, confident. Builds tools. Ships. | *"We build."* |
| **Vatra** | Warm, personal, intimate. A digital home. | *"Your digital hearth."* |
| **Cuget Pro** | Sharp, memory-first, quietly intelligent. | *"It remembers, so you don't have to."* |
| **Ferma** | Calm, knowledgeable, agricultural. Respects the land. | *"Calm precision for modern farming."* |
| **Studio** | Developer-focused, tool-oriented. Sharp. | *"Your workshop."* |
| **John Adrian** | Thoughtful, research-driven, design-focused. | *"Building tools for the land and the mind."* |


---

## 7. Forbidden

1. **Never** use "Culterio" without the period in official materials.
2. **Always** use "Vatra" for the personal hub.
3. **Never** use a font other than Plus Jakarta Sans (Blueprint) or JetBrains Mono (data).
4. **Never** put blue on the agricultural brands' accent role (Ferma, Studio stay green) — and never put green on the blue brands' accent role.
5. **Never** mix two brands' signature accents on one surface.
6. **Never** use decorative borders. Only functional `slate-200` hairlines.
7. **Never** use more than 2 accent colors per surface (one signature + optional warm).
8. **Never** hardcode secrets or API keys in any brand material code.
9. **Never** use stock photos. SVG illustrations, data viz, or real photography only.
10. **Never** center-align body text. Left-align. Always.
11. **Never** use font sizes below 12px for body or 10px for labels.
12. **Never** animate the logo.

---

## 8. Naming Conventions

| Context | Convention | Example |
|---------|-----------|---------|
| Files | kebab-case | `design-tokens.json` |
| CSS variables | `--culterio-{token}` / `--brand-{token}` | `--culterio-accent` |
| JSON token keys | camelCase | `accentWarm` |
| Brand names | Exact capitalization | Culterio., Vatra, Cuget Pro, Ferma, Studio, John Adrian |
| Component names | PascalCase | `BrandHeader` |
| Subbrand prefixes | lowercase | `vatra-`, `cuget-pro-`, `ferma-` |

### Brand name rules

- "Culterio." — with period, capital C
- "Cuget Pro" — two words, capital C + P. Use this capitalization consistently.
- "Vatra" — capital V.
- "Ferma" / "Studio" — capital first letter; "Culterio Ferma" / "Culterio Studio" in full context.
- "John Adrian" — two words, both capitalized. Use this name consistently. Canonical domain: johnadrian.work.

---

*Single source of truth for all Culterio. brand decisions. If it is not written here, it is not decided. The living reference implementation is `a consuming app`.*
