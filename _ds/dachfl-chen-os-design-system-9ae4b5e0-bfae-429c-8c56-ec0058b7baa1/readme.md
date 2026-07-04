# Dachflächen OS — Design System

A branded design system for **Dachflächen OS**, a B2B SaaS tool for the German solar/PV market. The product scans regions for large roof surfaces (Dachflächen), scores each roof for PV suitability (the *Dach-Score*), turns the best ones into sales leads, and helps operators reach roof owners with templated outreach mails.

> The system is *extracted from the shipped app*, not newly invented. Anyone who builds with these tokens and blocks automatically produces something that looks like the same product — in B2B, that consistency is the real trust signal.

## Sources
- `design/tokens.css` — the app's design tokens (single source of truth), mounted locally.
- `design/design-system.html` — the app's own in-house design-system doc, with the real components (buttons, pills, score chips, segmented control, KPI cards, tag bar, wizard cards, compliance note, leads table) and copy. All values here are copied 1:1 from that file.

No Figma or external code repo was provided; the two files above are the complete ground truth.

---

## Content fundamentals

**Language: German, informal "du".** The product addresses the operator directly and casually — "du bist Verantwortlicher", "deinen eigenen API-Keys", "Wer das hier nutzt, baut automatisch…". Never "Sie" toward the operator. (Outreach mail *templates to roof owners* switch to formal "Sie" / "Sehr geehrte Damen und Herren" — that's the customer voice, not the product voice.)

**Tone: confident, technical, a little opinionated.** Copy states rules and reasons, not marketing fluff: "Die Farben tragen Bedeutung, sie dekorieren nicht." "Gold verliert seine Wirkung, wenn es überall klebt." "Zwei Schatten, mehr nicht." Short declarative sentences; the system talks like an experienced colleague setting standards.

**Casing:** Sentence case for prose and headings. UPPERCASE only for micro-labels/eyebrows (with wide `.24em`/`.12em` tracking). German noun capitalization throughout.

**Numbers & units:** German formatting — decimal **comma** (`81,8`, `7,0 Mio €`), thousands **dot** (`34.614 m²`). Units spelled with the value: `m²`, `kWp`, `€/m²/Jahr`. Numbers are set in Playfair with `tabular-nums` — they read like a valuation report, not app chrome.

**Domain vocabulary:** Dachfläche, Dach-Score, Spitzen-Dach, Umkreis-Scan, Raster-Scan, Schnell-/Standard-/Tiefenscan, Lead, Pacht, kWp, Projektvolumen, DSGVO. Pipeline states: **Neu → Kontaktiert → Termin**.

**Emoji:** none. A few unicode glyphs stand in as inline marks (`ℹ` info, `⚠ Glas` caveat, `◲` brand mark) — restrained, functional, never decorative.

---

## Visual foundations

**The three-role colour law.** Colour carries meaning, it doesn't decorate:
- **Gold `#c8a84b`** — *highest value*. Peak roofs, the "Termin" win state, the money number, the "you are here" step. Used sparingly; it loses force if it's everywhere.
- **Petrol-Blue `#57a4cc`** — *action & standard*. Active states, links, tags, sliders, focus rings. The accent you see all day.
- **Navy `#0b1628 / #0f1e36 / #162844`** — *structure*. Sidebar, primary button, map markers, modal scrim. Heavy and quiet, never used as an accent.

Surfaces are cool: app background is a blue-grey `#e3e9f2`, cards are white, sunken areas `#eef3f9`, borders are low-contrast navy at 13% (`rgba(26,48,80,.13)`). A full **dark theme** exists (`[data-theme="dark"]`) built on the navy family. Light is the default.

**The Dach-Score gradient** is a signature motif: a single scale from grey-blue → petrol → gold maps low→peak roof value. `scoreColor(n)` (range 36,5–81,8) drives the score chips and map pins — the *same* gold-means-value logic as everything else, expressed as a ramp.

**Typography — two families, clear roles.**
- **Playfair Display 500** (roman + italic) — display headings, large KPI numbers, mail subject lines. Gives an appraisal/*Wertgutachten* authority. Tight tracking (`-0.015em`), line-height ~1.1, `tabular-nums` for figures.
- **DM Sans 300/400/500/600** — everything else. Body is 300 light at 13–14px with generous 1.6 line-height; labels/buttons 500; eyebrows 600. Antialiased, calm, technical.
- **Eyebrow detail:** 10px, `.24em` tracking, uppercase, petrol, preceded by a 22px gold rule. A recurring structural signature — keep the gold dash.

**Spacing & density:** compact B2B. Scale ≈ 4 · 7 · 10 · 14 · 18 · 22 · 26 · 34. Controls are tight; containers breathe a little more.

**Radii are function-bound, not on a uniform grid:** 7 chip · 9 button/input · 11 metric · 13 card · 14 setcard · 18 modal · 999 pill. Copy exact values — don't snap to 8px.

**Shadows: exactly two.** `--shadow-sm` (`0 2px 10px rgba(11,22,40,.08)`) for cards and resting elements; `--shadow` (`0 10px 32px rgba(11,22,40,.13)`) for modals/floating layers. Flat, wide, soft — never hard edges. Cards lean on the 1px border + `--shadow-sm`, not heavy elevation.

**Backgrounds:** flat solid surfaces, no photography or illustration in the app chrome. The only gradients are (1) the score ramp and (2) the stylized map field (radial navy). No noise/grain, no pattern textures.

**Hover / press:** hover shifts one step within the family — navy button → navy-2, ghost → surface-2 + darker ink, tag chip → deeper petrol tint, table row → surface-2. Selected wizard/nav states wash ~6% petrol and thicken/colour the border. Transitions are short (`.15s`), property-scoped (background/color/border) — no bounces, no scale-on-press, no long easing. Motion is minimal and utilitarian.

**Transparency & blur:** the sticky top bar and map chips use `color-mix`/`rgba` fills with `backdrop-filter: blur(8px)`. Otherwise surfaces are opaque. `color-mix(in srgb, var(--blue) N%, …)` is the idiomatic way to tint (tags, compliance note, selected cards) — tints derive from tokens, they aren't new colours.

**Borders:** 1px, low-contrast, from `--line`. Present on nearly every container. Accent borders (petrol focus ring, gold metric top-rule, status pill outline) carry meaning.

---

## Iconography

The source app ships **no icon font, sprite, or SVG set** — it relies on a handful of unicode glyphs used functionally: `ℹ` (info/compliance), `⚠` (caveat, as in `⚠ Glas`), `◲` (brand mark), the eyebrow gold rule (a styled `<span>`, not an icon). No emoji.

For UI-kit surfaces that genuinely need line icons (sidebar nav, buttons), this system uses **Phosphor Icons — *light* weight** via CDN (`@phosphor-icons/web`), classes like `ph-light ph-crosshair-simple`. This is a **substitution** — the hairline stroke matches the DM Sans 300 / thin-elegant aesthetic. If the product has (or adopts) an official icon set, replace the Phosphor link and the `ph-light ph-*` classes.

Unicode caveat/info glyphs remain the default for inline flags (`GlassBadge`, `ComplianceNote`) — keep those as-is.

---

## Index / manifest

**Root**
- `styles.css` — the entry point; `@import`s all tokens + fonts. Consumers link this one file.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css` (radii + shadows), `fonts.css` (DM Sans + Playfair via Google Fonts).
- `readme.md` — this file.
- `SKILL.md` — Agent-Skills-compatible entry point.

**Components** (`window.DachflChenOSDesignSystem_9ae4b5`)
- `components/brand/` — **Logo** (token wordmark; `tone` light/dark, `variant` horizontal/stacked/wordmark/mark; `src` for real artwork).
- `components/controls/` — **Button**, **ScoreChip** (+ `scoreColor`), **StatusPill**, **Pill**, **GlassBadge**, **SegmentedControl**, **Input**, **TagChip**.
- `components/display/` — **Eyebrow**, **StatCard**, **WizardCard**, **ProgressDots**, **ComplianceNote**, **DataTable**.
- Each directory has a `*.card.html` showcase (Design System tab, group "Components").

**UI kit**
- `ui_kits/app/` — the Dachflächen OS operator app: Scan → Leads → Mails click-through. See its `README.md`.

**Foundations** (`guidelines/`, Design System tab)
- Colors: surfaces, text, accents, navy, score-scale.
- Type: display, numbers, body, eyebrow.
- Spacing: scale, radii, shadows.
- Brand: three-role colour law.

### Fonts
DM Sans (300/400/500/600) and Playfair Display (500, roman + italic), loaded from Google Fonts CDN via `tokens/fonts.css`. These are the app's actual fonts — no substitution. If you need self-hosted binaries, drop them in and swap the `@import` for local `@font-face` rules.
