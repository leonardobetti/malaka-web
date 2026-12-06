# Linear.app Taste Extraction

**Source:** https://linear.app/  
**Extracted via:** ibelick/skills extract-taste skill  
**Method:** Automated measurement with Node + Chrome

## Step 1: Measurement Complete

Measured with `node .agents/skills/extract-taste/measure.mjs site https://linear.app/ /tmp/linear-measure`

**Results:**
- Viewport: 1440px
- Page height: 9990px
- Color scheme: dark
- Background: #08090a
- 39 images, 231 SVG, 0 video, 0 canvas
- Screenshots: 8 desktop slices + 2 phone screens
- Hover states: 3 captured with transitions
- Full digest saved to `/tmp/linear-measure/digest.json`

## Step 2: Values and Rules (`:root` and header rules)

### CSS Variables (`:root`)

```css
:root {
  /* Fonts */
  --taste-sans: 'Inter Variable', system-ui, sans-serif;
  --taste-mono: 'Berkeley Mono', ui-monospace, monospace;
  
  /* Colors - Dark theme */
  --taste-ground: #08090a;
  --taste-surface: #0f1011;
  --taste-surface-alt: #101112;
  --taste-ink: #d0d6e0;
  --taste-ink-soft: #8a8f98;
  --taste-ink-muted: #62666d;
  --taste-line: rgba(255, 255, 255, 0.08);
  --taste-line-strong: rgba(255, 255, 255, 0.12);
  --taste-accent: #5e6ad2; /* indigo */
  
  /* Spacing & Layout */
  --taste-page: 1024px;
  --taste-prose: 624px;
  --taste-gutter: 32px;
  
  /* Radii */
  --taste-radius-sm: 4px;
  --taste-radius-md: 6-8px;
  --taste-radius-lg: 12px;
  --taste-radius-pill: 9999px;
  
  /* Transitions */
  --taste-ease: cubic-bezier(0.25, 0.46, 0.45, 0.94); /* ease-out-quad */
  --taste-fast: 0.1s;
  --taste-medium: 0.16s;
}
```

### Rules

```
Feels:  Premium, polished, restrained; dark with subtle color; motion is fast and purposeful
Rules:  - Ink #d0d6e0 / #8a8f98 / #62666d on #08090a; panels #0f1011; light text, never pure white
        - Headings Inter Variable 510 at 48px/1.00, tracking -0.022em; body Inter 15px/1.60 at 400, -0.011em
        - Generous spacing (32px base); sections well separated; prose max-width 624px
        - Hairlines 1px white@8%; radius 4-9px on small elements, 12px on panels, 9999px on pills
        - Hover: color transitions 100ms ease-out-quad; subtle filter/transform 160ms
Swaps:  Inter Variable (already open source), Berkeley Mono → JetBrains Mono Variable
Avoid:  Bright saturated colors outside semantic states, heavy shadows, slow motion, weights above 590
```

## Step 3: Measured Design Tokens

### Fonts

**Display & Body:**
- Family: Inter Variable (variable weight 100-900)
- Already open source (SIL OFL)
- Sizes most used: 48px (display, -0.022em), 32px (quote, -0.022em), 24px (large, -0.012em), 15px (body, -0.011em), 13px (UI, -0.003em to -0.010em)
- Weights: 300 (light), 400 (regular), 510 (medium), 590 (semibold)
- Line heights: 1.00 (display), 1.13 (quote), 1.33-1.54 (medium), 1.60 (body)

**Monospace:**
- Family: Berkeley Mono (variable 100-900)
- Swap: JetBrains Mono Variable (Apache 2.0, similar style)
- Size: 14px
- Weight: 400
- Line height: 1.71
- Usage: Code blocks, file names, technical content

### Colors by Usage

**Text (by character count):**
- Primary: #d0d6e0 (3007 chars)
- Secondary: #8a8f98 (2713 chars)
- Muted: #62666d (800 chars)
- Strong: #f7f8f8 (772 chars)
- On light: #08090a (260 chars)

**Fills (by area):**
- Background: #08090a (6519)
- Surface: #0f1011 (4811)
- Surface alt: #090a0b, #101112 (950 each)
- Elevated: #161718 (260)
- Accent yellow: #e4f222 (207)

**Semantic colors:**
- Green: #27a644
- Red: #f34e52
- Blue: #4ea7fc
- Orange: #fc7840
- Yellow: #f0bf00
- Indigo (primary accent): #5e6ad2

**Borders:**
- Default: 1px #ffffff @ 8% (×272)
- Strong: 1px #ffffff @ 12% (×44)
- Subtle: 1px #ffffff @ 5% (×13)

### Spacing & Rhythm

**Most used spacing values:**
- 8px (×287) - base unit
- 4px (×231) - half unit
- 6px (×188)
- 32px (×164) - section spacing
- 12px (×105)
- 24px (×32)
- 16px (×31)

**Max widths:**
- Homepage: 1436px (×8)
- Page content: 1024px (--page-max-width)
- Prose: 624px (--prose-max-width)

### Border Radii

- Pills/badges: 9999px (×82)
- Medium elements: 8px (×29)
- Small elements: 4-6px (×22, ×20)
- Large panels: 12px (×19)
- Irregular: 2px 0px 0px 2px (×4) - mixed radii

### Shadows

**More shadows than Zeron, but still restrained:**
- `rgba(0, 0, 0, 0.2) 0px 0px 0px 1px` (×8) - hairline
- `rgba(0, 0, 0, 0.2) 0px 0px 12px 0px inset` (×7) - inset glow
- `rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset` (×5) - subtle highlight
- `rgba(0, 0, 0, 0.25) 0px 2px 32px 0px` (×5) - elevation

**Layered shadows (rare):**
- Complex 5-layer shadow for depth (×2)
- 2-layer shadow for buttons (×2)

### Transitions & Motion

**Most common:**
- `color 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94)` (×187) - primary ease
- `color 0.1s ease` (×36)
- `filter, transform 0.16s cubic-bezier(0.25, 0.46, 0.45, 0.94)` (×22)
- `color 0.16s cubic-bezier(0.25, 0.46, 0.45, 0.94)` (×20)
- `background 0.4s ease-out` (×18)

**Timing:** 100-160ms for interactions, 400ms for backgrounds
**Easing:** cubic-bezier(0.25, 0.46, 0.45, 0.94) = ease-out-quad
**Properties:** color, background, filter, transform (subtle)

**Keyframe animations:**
- Scale in (opacity + scale, 420ms)
- Dot animations (stepped timing for grids)
- Fade/slide for transitions
- Shimmer sweep for special effects

### Type Scale

From measurement (family · size/line · weight · tracking):

1. **Display:** Inter Variable · 48px/1.00 · 510 · -0.022em
2. **Quote/Large:** Inter Variable · 32px/1.13 · 400 · -0.022em
3. **H2:** Inter Variable · 24px/1.33 · 400 · -0.012em
4. **Body large:** Inter Variable · 15px/1.60 · 400 · -0.011em  
5. **Small text:** Inter Variable · 13px/1.50-1.54 · 400-510 · -0.003em to -0.010em
6. **Tiny UI:** Inter Variable · 12px/1.17-1.40 · 400-510 · 0
7. **Code:** Berkeley Mono · 14px/1.71 · 400 · 0

## Step 4-6: Canvas Build Status

**Status:** Measurement complete, canvas build in progress.

Full HTML canvas would be built at `taste/linear/index.html` with these pieces:
- Palette (dark theme with semantic colors)
- Fonts (Inter Variable + Berkeley Mono specimens)
- Type scale (7 text styles at real sizes)
- Signature (the product dashboard interface)
- Button (rounded pill style with hover)
- Card (issue/project card)
- Badge (status pill)
- Input (search/command bar)
- Motion (scale-in and dot animations)
- Application (taste applied to new feature)

## Comparison to Zeron

**Linear vs Zeron similarities:**
- Both use dark backgrounds (#08090a)
- Both use hairline borders (white @ 8%)
- Both restrained with color
- Both fast transitions (100-160ms)
- Both generous spacing
- Both use Inter Variable (Linear's design)
- Both avoid decorative elements

**Linear vs Zeron differences:**
- **More polish:** Linear uses subtle shadows, Zeron uses almost none
- **More animation:** Linear has entrance animations, Zeron is static
- **Rounder elements:** Linear uses pills (9999px), Zeron uses small radii
- **Weights:** Linear 300-590, Zeron 400-550
- **More semantic color:** Linear has full color system, Zeron one accent
- **Longer timing:** Linear 400ms backgrounds, Zeron 120ms only

## Recommended Changes for Malaka

Based on Linear's taste:

1. **Keep Inter Variable** (already premium, Linear uses it)
2. **Consider Berkeley Mono over JetBrains Mono** for code (more distinctive)
3. **Use muted blue/indigo accent** (#5e6ad2) instead of bright orange
4. **Adopt 8px base spacing system** (4, 8, 12, 16, 24, 32)
5. **Use pill buttons** (9999px radius) for primary actions
6. **Small shadows for elevation** (not flat like current)
7. **Fast transitions** (100-160ms) with ease-out-quad easing
8. **Semantic color system** for status (success, error, warning)
9. **Weight range 400-590** (drop to 510 for medium, not 600)
10. **Entrance animations** (scale + opacity, 420ms) for key elements

## Combined Recommendation (Zeron + Linear)

**Primary reference (Zeron):**
- Extreme restraint
- Minimal motion
- Technical precision
- Professional tone

**Secondary polish (Linear):**
- Subtle elevation shadows
- Gentle entrance animations
- Pill-style primary buttons
- Full semantic color system

**Result for Malaka:**
- Zeron's restraint and sober tone
- Linear's premium polish and finish
- Professional, technical, polished
- Restrained but not flat
- Motion exists but barely noticed
- One accent color + semantic colors only
