# PPMS design system — "Warm Surgical Precision" hybrid

Source: ChatGPT (see `gpt-log.md` §2), reviewed and adopted by Claude. Implemented as CSS variables in
`src/app/globals.css` (Tailwind v4 `@theme` maps them to utilities).

**Philosophy:** clinical confidence in daylight, optical wonder in darkness, absolute clarity in the product.
**Signature rule:** bronze marks decisions, blue-white light means vision, deep surgical ink carries authority.
**Split:** Daylight ≈ 70% of the page (hero, product, credibility, conversion). Optical chamber ≈ 30% (the eye journey).
**Imagery (user direction, 16 Nov 2026):** every eye and design element is **photorealistic**: macro photography,
cinematic medical renders, real materials. No flat vector illustration or cartoon anatomy. Motion is camera
language (dolly, focus pull, light falloff), not motion graphics.

> **Update (23 Nov 2026): retheme to the PPMS app palette.** At the client's request, the site's colours now match the
> live PPMS build (ppmsai.com, `--rf-*` / `--color-primary-*` tokens). This replaces the bronze-and-navy palette below;
> type, spacing, radii and motion are unchanged (Sora is also the app's display face).
>
> | Token | Daylight | Optical (dark) | Source in the PPMS app |
> |---|---|---|---|
> | `--bg` | `#f8fafc` | `#06231f` | `--rf-background`; sidebar gradient end |
> | `--surface` | `#f0fdfa` | `#0a3532` | `--rf-primary-light`; sidebar mid |
> | `--surface-raised` | `#ffffff` | `#0c403c` | `--rf-surface`; sidebar start |
> | `--text` | `#111827` | `#f0fdfa` | `--rf-text-primary` |
> | `--heading` | `#042f2e` | `#f0fdfa` | marketing h1 colour |
> | `--text-muted` | `#64748b` | `#9dc4be` | `--rf-text-muted`; sidebar nav text |
> | `--accent` | `#0d9488` | `#2dd4bf` | `--color-primary-600 / -400` |
> | `--accent-text` (buttons, links) | `#0f766e` | `#5eead4` | `--rf-primary` |
> | `--accent-hover` / pressed | `#115e59` / `#134e4a` | `#99f6e4` | `--rf-primary-hover / -pressed` |
> | `--beam` | `#ccfbf1` | `#5eead4` | `--rf-primary-soft` |
> | `--line` | `#e2e8f0` | `#1f5550` | `--rf-border` |
> | shadows | `#14242b` at 4–14% | | `--shadow-soft / -lifted / -floating` |
>
> Contrast: `#0f766e` on white 5.5:1, `#64748b` on `#f8fafc` 4.6:1, `#9dc4be` on `#06231f` 8.8:1. Lighthouse accessibility is 100.

## 1. Colour

| Token | Daylight | Optical chamber | Use |
|---|---|---|---|
| `--bg` | `#E7E9E6` | `#101C2A` | page |
| `--surface` | `#F5F5F1` | `#182A3A` | panels |
| `--surface-raised` | `#FFFFFF` | `#22384B` | cards |
| `--text` | `#273C3D` | `#EDF3F5` | body/headings |
| `--text-muted` | `#596967` | `#A9BAC6` | secondary text |
| `--accent` | `#B88D58` | `#D5AC70` | decorative bronze, fills |
| `--accent-text` | `#805A2C` | `#F0C991` | bronze text, links |
| `--beam` | `#FFF1CE` | `#9FD9ED` | light |
| `--beam-glow` | `#F8DCA3` | `#467F9B` | light halo |
| `--line` | `#C9D0CD` | `#40566A` | hairlines (decorative) |
| `--focus-ring` | `#805A2C` | `#9FD9ED` | focus outline |
| `--on-accent` | `#101C2A` | `#101C2A` | ink on bronze fills |

Contrast (ChatGPT computed; Claude spot-checked): daylight text/bg 9.55:1 · muted/bg 4.72:1 · dark bronze/surface 5.62:1 ·
ink on bronze fill 5.72:1 · optical text/bg 15.34:1 · optical muted/surface 7.36:1 · optical bronze/bg 8.16:1.
`#B88D58` on light = 2.75:1, so it is **never** used for text on daylight; use `#805A2C`.

## 2. Type

Display **Sora** (600) for display, H1 and H2. Body **IBM Plex Sans** for everything else (excellent numerals for clinical data).

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| display | `clamp(3.25rem, 6.5vw, 7rem)` | 600 | 1.04 | -0.055em |
| h1 | `clamp(2.75rem, 5vw, 5rem)` | 600 | 1.10 | -0.045em |
| h2 | `clamp(2rem, 3.5vw, 3.5rem)` | 600 | 1.16 | -0.035em |
| h3 (Plex) | `clamp(1.375rem, 2vw, 2rem)` | 600 | 1.25 | -0.02em |
| lead | `clamp(1.125rem, 1.45vw, 1.375rem)` | 400 | 1.55 | -0.01em |
| body | `clamp(1rem, 1.1vw, 1.125rem)` | 400 | 1.65 | 0 |
| small | `clamp(.875rem, .95vw, 1rem)` | 400 | 1.5 | .005em |
| label | `clamp(.75rem, .85vw, .875rem)` | 600 | 1.4 | .06em, sentence case |

Display text max 12–16ch; reading text max 68ch.

## 3. Spacing (4px grid)
`--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-6` 24 · `-8` 32 · `-12` 48 · `-16` 64 · `-24` 96 · `-32` 128px.
`--page-gutter: clamp(1.25rem, 4vw, 5rem)` · `--section-gap: clamp(5rem, 10vw, 10rem)` · `--content-max: 1280px`.

## 4. Radii
xs 4 (labels) · sm 8 (inputs) · md 12 (buttons, small cards) · lg 20 (feature cards) · xl 28 (hero UI panels) · pill 999 (status pills only).
Slightly softened rectangles, not pills, for buttons.

## 5. Shadows & glass
Daylight uses physical material depth; the optical chamber uses transmitted light, not drop shadows.
```css
--shadow-sm: 0 2px 8px rgba(39,60,61,.05);
--shadow-md: 0 12px 32px rgba(39,60,61,.08), 0 2px 6px rgba(39,60,61,.03);
--shadow-lg: 0 24px 64px rgba(39,60,61,.12);
.glass-panel { background: var(--glass-bg); backdrop-filter: blur(18px) saturate(115%);
  border: 1px solid var(--glass-border); border-radius: var(--radius-lg);
  box-shadow: inset 0 1px 0 var(--glass-highlight), var(--shadow-md); }
/* daylight glass: rgba(255,255,255,.72) / border .85 / highlight .65
   optical glass:  rgba(24,42,58,.88) / border rgba(159,217,237,.24) / highlight rgba(237,243,245,.12) */
```
Text always sits on sufficiently opaque surfaces.

## 6. Buttons & cards
- `.btn` min-height 48px, padding 12×24, radius md, Plex 600 15px.
- Primary: daylight `#805A2C` fill + white text (hover `#68471F`, lift 2px); optical `#D5AC70` + ink (hover `#E9C18A`).
- Secondary: surface fill, bronze-text label and border; optical uses beam border.
- Ghost: transparent, bronze text, 10% bronze wash on hover.
- Focus: `outline: 3px solid var(--focus-ring); outline-offset: 4px`.
- Card: surface-raised, 1px line border, radius lg, padding `clamp(1.5rem,2.5vw,2.5rem)`, shadow-sm. Only interactive cards lift (hover-capable devices only).

## 7. Motion
Durations: instant 100 · fast 180 · standard 280 · reveal 550 · focus 900 · optical 1400 · cinematic 2200ms (hero only).
Easings: standard `cubic-bezier(.2,.7,.2,1)` · enter `(.22,1,.36,1)` · exit `(.4,0,1,1)` · optical `(.65,0,.25,1)` · focus `(.33,0,.2,1)`.
Eye journey is driven by one smoothed scroll progress value (0→1), not fixed-duration animations. Avoid animating huge
`filter: blur()` layers every frame. Prefer cross-fading pre-blurred image states plus GPU transforms (Claude's implementation
uses a small blurred copy + sharp copy cross-faded, with live `blur()` only on small text elements).
`prefers-reduced-motion`: no scrubbing, no transforms, fades only, everything sharp.
