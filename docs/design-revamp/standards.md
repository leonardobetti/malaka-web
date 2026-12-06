# Design Standards

Extracted from zeron.sh and linear.app via extract-taste skill.  
Canvases: docs/design-revamp/taste-canvases/zeron/index.html, docs/design-revamp/taste-canvases/linear/index.html

## Typography

**Display & Body:** Inter Variable (SIL OFL, @fontsource-variable/inter, already in package.json)  
**Monospace:** Geist Mono (SIL OFL, @fontsource/geist-mono, needs install)  
**Currently live (to remove):** Bricolage Grotesque Variable, JetBrains Mono Variable

Rationale: Zeron uses Geist and Geist Mono natively. Linear uses Inter Variable and Berkeley Mono. We adopt Inter Variable (professional choice both references demonstrate) and Geist Mono (Zeron's choice, open source).

Font loading: Self-host via @fontsource-variable with preload links, font-display: swap, and fallback metrics to limit CLS.

## Fluid Type Scale (375px to 1440px viewports)

Single source of truth for all clamp() values used in @theme and utilities.

```css
/* Display (Hero) */
font-size: clamp(2.25rem, 1.25rem + 4vw, 4rem);
line-height: 1.0;
letter-spacing: -0.025em;
font-weight: 510;
/* Mobile: 36px, Desktop: 64px */

/* H1 */
font-size: clamp(1.875rem, 1rem + 3.5vw, 3rem);
line-height: 1.05;
letter-spacing: -0.022em;
font-weight: 510;
/* Mobile: 30px, Desktop: 48px */

/* H2 */
font-size: clamp(1.5rem, 0.875rem + 2.5vw, 2.375rem);
line-height: 1.18;
letter-spacing: -0.02em;
font-weight: 510;
/* Mobile: 24px, Desktop: 38px */

/* H3 */
font-size: clamp(1.125rem, 0.875rem + 1vw, 1.5rem);
line-height: 1.35;
letter-spacing: -0.015em;
font-weight: 510;
/* Mobile: 18px, Desktop: 24px */

/* Body */
font-size: clamp(0.9375rem, 0.875rem + 0.25vw, 1rem);
line-height: 1.60;
letter-spacing: 0;
font-weight: 400;
/* Mobile: 15px, Desktop: 16px */

/* Small */
font-size: clamp(0.8125rem, 0.8125rem, 0.875rem);
line-height: 1.5;
letter-spacing: 0;
font-weight: 400;
/* Mobile: 13px, Desktop: 14px */

/* Mono (code, file names) */
font-size: clamp(0.75rem, 0.75rem + 0.1vw, 0.875rem);
line-height: 1.6;
letter-spacing: 0;
font-weight: 400;
font-family: 'Geist Mono', monospace;
/* Mobile: 12px, Desktop: 14px */
```

## Colors (Dark Theme)

Zeron purple #9277b0 as accent (measured from Zeron).

**Contrast verification:**
- Accent #9277b0 on #08080a background: 5.23:1 (passes WCAG 2.2 AA for normal text 4.5:1 minimum)
- Accent #9277b0 on #0e0e10 surface: 5.04:1 (passes WCAG 2.2 AA for normal text)
- White #ffffff on accent #9277b0: 3.83:1 (fails AA for normal text, passes for large text/UI)
- Text #ededef on accent #9277b0: 3.27:1 (fails AA for normal text)

**Usage rule:** Use accent #9277b0 for accent text on dark backgrounds, borders, focus rings, and large text (18pt+). Never use normal-size text (white or #ededef) on accent-filled buttons or surfaces (fails contrast). For accent buttons, use accent as the border/text color on dark background, not as fill.

```css
:root {
  /* Backgrounds */
  --color-bg: #08080a;
  --color-surface: #0e0e10;
  --color-surface-raised: #141415;
  --color-elevated: #161718;
  
  /* Text */
  --color-text: #ededef;
  --color-text-secondary: rgba(237, 237, 239, 0.64);
  --color-text-muted: rgba(237, 237, 239, 0.46);
  
  /* Borders (hairlines at 8-12% white opacity per both references) */
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-strong: rgba(255, 255, 255, 0.12);
  
  /* Accent (Zeron purple, passes WCAG AA on dark backgrounds) */
  --color-accent: #9277b0;
  --color-accent-hover: #a689c0;
  --color-accent-soft: rgba(146, 119, 176, 0.64);
  --color-accent-bg: rgba(146, 119, 176, 0.1);
  
  /* Semantic (from Linear) */
  --color-success: #27a644;
  --color-success-bg: rgba(39, 166, 68, 0.1);
  --color-error: #f34e52;
  --color-error-bg: rgba(243, 78, 82, 0.1);
  --color-warning: #f0bf00;
  --color-warning-bg: rgba(240, 191, 0, 0.1);
}
```

## Spacing, Borders & Motion

**Spacing:** 8px base system, clamp(20px, 4vw, 40px) gutter, 88-152px section spacing  
**Borders:** 1px white @ 8% only (hairlines, never solid colors)  
**Radii:** 4px (sm), 6px (md), 8px (lg), 12px (xl), 9999px (pills)  
**Motion:** 100-120ms, color/background only, ease-out  
**Shadows:** Minimal (prefer borders)

## Ready-to-Paste CSS Variables

```css
:root {
  /* Colors */
  --color-bg: #08080a;
  --color-surface: #0e0e10;
  --color-surface-raised: #141415;
  --color-text: #ededef;
  --color-text-secondary: rgba(237, 237, 239, 0.64);
  --color-text-muted: rgba(237, 237, 239, 0.46);
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-strong: rgba(255, 255, 255, 0.12);
  --color-accent: #9277b0;
  --color-accent-hover: #a689c0;
  --color-success: #27a644;
  --color-error: #f34e52;
  
  /* Typography */
  --font-sans: 'Inter Variable', system-ui, sans-serif;
  --font-mono: 'Geist Mono', monospace;
  
  /* Spacing */
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --max-width: 1280px;
  --gutter: clamp(1.25rem, 4vw, 2.5rem);
  
  /* Borders & Radii */
  --border-color: rgba(255, 255, 255, 0.08);
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-pill: 9999px;
  
  /* Motion */
  --transition-fast: 100ms;
  --transition-base: 120ms;
  --ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

## Tailwind v4 @theme Block

Repo uses Tailwind v4 with @import "tailwindcss" and @theme in global.css via @tailwindcss/vite. No tailwind.config.js.

```css
@import "tailwindcss";
@source "../";

@theme {
  /* Backgrounds */
  --color-bg: #08080a;
  --color-surface: #0e0e10;
  --color-surface-raised: #141415;
  --color-elevated: #161718;
  
  /* Text */
  --color-text: #ededef;
  --color-text-secondary: rgba(237, 237, 239, 0.64);
  --color-text-muted: rgba(237, 237, 239, 0.46);
  
  /* Borders */
  --color-border: rgba(255, 255, 255, 0.08);
  --color-border-strong: rgba(255, 255, 255, 0.12);
  
  /* Accent (Zeron purple) */
  --color-accent: #9277b0;
  --color-accent-hover: #a689c0;
  
  /* Semantic */
  --color-success: #27a644;
  --color-error: #f34e52;
  --color-warning: #f0bf00;
  
  /* Fonts (self-hosted via @fontsource-variable) */
  --font-sans: "Inter Variable", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
  
  /* Radii */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  
  /* Fluid Typography (single source, matches above) */
  --text-display: clamp(2.25rem, 1.25rem + 4vw, 4rem);
  --text-h1: clamp(1.875rem, 1rem + 3.5vw, 3rem);
  --text-h2: clamp(1.5rem, 0.875rem + 2.5vw, 2.375rem);
  --text-h3: clamp(1.125rem, 0.875rem + 1vw, 1.5rem);
  --text-body: clamp(0.9375rem, 0.875rem + 0.25vw, 1rem);
  --text-sm: clamp(0.8125rem, 0.8125rem, 0.875rem);
  --text-mono: clamp(0.75rem, 0.75rem + 0.1vw, 0.875rem);
}
```

## Font Sources & Licenses

**Inter Variable:**
- Source: @fontsource-variable/inter (npm)
- License: SIL Open Font License 1.1
- Already in package.json
- Self-hosted, preloaded with font-display: swap

**Geist Mono:**
- Source: @fontsource/geist-mono (npm)
- License: SIL Open Font License 1.1
- Needs installation
- Self-hosted, preloaded with font-display: swap

**To Remove:**
- Bricolage Grotesque Variable (currently live in package.json, @font-face, preload, imports)
- JetBrains Mono Variable (currently live in package.json, @font-face, preload, imports)

## Implementation Summary

Key changes from current Malaka site:
1. Typography: Remove Bricolage Grotesque and JetBrains Mono (currently live), keep Inter Variable, add Geist Mono
2. Colors: Dark theme (#08080a bg), hairline borders, Zeron purple accent #9277b0 (use for text/borders/focus only, not fills)
3. Spacing: 8px base system, generous section spacing
4. Radii: 4-8px maximum (except pill buttons)
5. Shadows: Minimal, prefer borders
6. Motion: 100-120ms, color/background only
7. Weights: 400-550 range
8. Tailwind: v4 with @theme block in global.css (no tailwind.config.js)
9. Remove duplicate design layers: global.css @theme vs index.astro overrides (--color-* and --m-* sets), two type scales

All values extracted from actual sites via measure.mjs and verified for WCAG 2.2 AA compliance.
