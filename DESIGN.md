# DESIGN.md: Kreasi Visual (Branding Agency Bogor)

## Design Read
Reading this as: B2B branding and digital agency landing page for Indonesian business owners (Bogor and national), in an editorial-structured agency language, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`
- **ENERGY 2 (Balanced):** Authoritative agency presence with deep indigo contrast bands and deliberate brand-orange focal points without loud neon gradients.
- **RHYTHM 3 (Asymmetric, mixed compositions):** Each section uses a distinct structural layout: 2-column hero split, editorial problem-vs-role split, interactive 2-column Service Explorer tabs, studio-framed pillar overview, horizontal 4-step dark process band, sticky-intro FAQ accordion, and interactive consultation brief form.
- **MOTION 2 (Transitions & purposeful scroll/state feedback):** Subtle CSS transitions on interactive tabs, accordion panels, drawer/dropdown states, and button hover/active feedback, all respecting `prefers-reduced-motion: reduce`.

---

## Color Palette (2 Core Colors + 1 Accent)

All foreground/background pairs were verified with `antislop-human/contrast-check.py` (WCAG AA >= 4.5:1 normal text, >= 3.0:1 large text):

| Token | Hex | Role | Verified Contrast Pair |
|---|---|---|---|
| `--indigo` | `#2E2457` | Core 1: Primary dark brand band (Hero, Process) | `#FFFFFF` on `#2E2457` = `13.94:1` (PASS) |
| `--indigo-deep` | `#211942` | Core 1: Deep footer surface | `#E2DDF0` on `#2E2457` = `10.51:1` (PASS) |
| `--indigo-text-soft` | `#E2DDF0` | Core 1: Secondary copy on dark indigo | `10.51:1` on `#2E2457` (PASS) |
| `--bg` | `#FDFBF8` | Core 2: Warm editorial page canvas | `--ink` `#1F1B2E` = `16.21:1` (PASS) |
| `--surface` | `#FFFFFF` | Core 2: Elevated interactive surfaces (FAQ, inputs) | `--ink-muted` `#524C68` = `8.10:1` (PASS) |
| `--surface-tint` | `#F4F1FA` | Core 2: Soft indigo-tinted section band | `--ink` `#1F1B2E` = `14.99:1` (PASS) |
| `--border` | `#DDD7EA` | Core 2: Crisp 1px structural dividers | Decorative / structural |
| `--ink` | `#1F1B2E` | Core 2: Primary body & heading text on light | `16.21:1` on `#FDFBF8` (PASS) |
| `--ink-muted` | `#524C68` | Core 2: Secondary labels & descriptions | `7.84:1` on `#FDFBF8` (PASS) |
| `--accent` | `#B84200` | Accent: Primary CTAs & active indicators on light | `#FFFFFF` on `#B84200` = `5.50:1`, `#B84200` on `#FDFBF8` = `5.33:1` (PASS) |
| `--accent-hover` | `#993600` | Accent: Hover/active state for primary buttons | Higher than `5.50:1` (PASS) |
| `--accent-on-dark` | `#FF9248` | Accent: Highlight text, step numerals & focus ring on `#2E2457` | `#FF9248` on `#2E2457` = `6.28:1` (PASS) |

---

## Typography (2 Families)

- **Headings (`Poppins`, 600 & 700):** Geometric clarity with confident agency presence for Indonesian headlines (`clamp()` fluid sizing across mobile, tablet, and desktop).
- **Body & UI (`Inter`, 400, 500, 600):** Clean screen legibility for long-form Indonesian copy, form labels, and navigation controls.

---

## Identity Motif & Radius Scale

- **Identity Motif:** 2px brand-orange structural accent bars (`--accent` on light, `--accent-on-dark` on dark) paired with numbered editorial steps (`01` to `04`) and high-contrast indigo section transitions.
- **Radius Scale (R-11):** `4px` on honest placeholder tags, `6px` on form inputs and primary buttons, `12px` on structured panels and visual frames. No uniform pill-shaped cards or inputs.

---

## R-31 Architectural & Visual Decisions (One-Line Reasons)

- **Color:** Deep indigo (`#2E2457`) establishes strategic agency authority while `#B84200` / `#FF9248` orange drives clear focal CTAs at WCAG AA contrast (`>= 5.33:1`).
- **Layout:** Alternating wide-canvas dark sections and asymmetric editorial light sections avoids repetitive card-grid monotony and maintains RHYTHM 3.
- **Typography:** Consolidating from 5 mixed font families to `Poppins` (headings) + `Inter` (body/UI) keeps hierarchy sharp and reduces font payload.
- **Spacing:** A fluid CSS spacing scale (`--space-section: clamp(3.5rem, 6vw, 5.5rem)`) keeps mobile vertical rhythm compact without desktop-sized voids.
- **Service Explorer vs 4 Uniform Cards:** Replacing 4 identical service cards with an interactive tab-and-detail explorer highlights deliverables per service without copy-paste card repetition.
- **Shadows:** Flat 1px borders (`--border`) separate static panels, reserving elevation shadows strictly for floating overlays (service dropdown, mobile drawer, WhatsApp quick-panel).
- **Honest Placeholders & Omitted Sections:** Photo slots display explicit `aspect-ratio` architectural placeholders (`[LOGO]`, `[FOTO TIM KREASI VISUAL: BELUM DIUNGGAH]`) and unverified counters/empty review/blog sections are omitted until real assets and records are supplied.
