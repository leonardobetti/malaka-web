# Zeron.sh Taste Extraction

**Source:** https://zeron.sh/  
**Extracted via:** ibelick/skills extract-taste skill  
**Method:** Automated measurement with Node + Chrome

## Step 1: Measurement Complete

Measured with `node .agents/skills/extract-taste/measure.mjs site https://zeron.sh/ /tmp/zeron-measure`

**Results:**
- Viewport: 1440px
- Page height: 7270px
- Color scheme: dark
- Background: #08080a
- 35 images, 62 SVG, 0 video, 0 canvas
- Screenshots: 8 desktop slices + 2 phone screens
- Hover states: 4 captured with transitions
- Full digest saved to `/tmp/zeron-measure/digest.json`

## Step 2: Values and Rules (`:root` and header rules)

### CSS Variables (`:root`)

```css
:root {
  /* Fonts */
  --taste-sans: 'Geist', system-ui, sans-serif;
  --taste-mono: 'Geist Mono', ui-monospace, monospace;
  
  /* Colors - Dark theme */
  --taste-ground: #08080a;
  --taste-surface: #0e0e10;
  --taste-surface-raised: #141415;
  --taste-ink: #ededef;
  --taste-ink-soft: rgba(237, 237, 239, 0.64);
  --taste-ink-muted: rgba(237, 237, 239, 0.46);
  --taste-line: rgba(255, 255, 255, 0.12);
  --taste-line-subtle: rgba(255, 255, 255, 0.08);
  --taste-accent: #9277b0;
  
  /* Spacing & Layout */
  --taste-gutter: clamp(20px, 4vw, 40px);
  --taste-page: 1200px;
  --taste-section: clamp(88px, 11vw, 152px);
  
  /* Radii */
  --taste-radius-sm: 4px;
  --taste-radius-md: 6px;
  --taste-radius-lg: 8px;
  --taste-radius-xl: 12px;
  
  /* Transitions */
  --taste-ease: ease;
  --taste-fast: 0.12s;
}
```

### Rules

```
Feels:  Dark, technical, minimal; almost no color; motion you barely notice
Rules:  - Ink #ededef / #ededef@64% / #ededef@46% on #08080a; panels #0e0e10; never pure white
        - Headings Geist 550 at 38px/1.18, tracking -0.028em; body Geist 15px/1.60 at 400, no tracking
        - Text column ≈ 50% width, left-aligned; sections spaced 88-152px apart
        - Hairlines 1px white@8-12%; radius 4-8px on controls, 12px on panels
        - Hover: color and background only, 120ms ease; nothing moves
Swaps:  Geist → Inter Variable (open source, similar proportions)
Avoid:  Saturated colors except accent purple, drop shadows, weights above 550, decorative motion
```

## Step 3: Measured Design Tokens

### Fonts

**Display & Body:**
- Family: Geist (variable weight 100-900)
- Swap: Inter Variable (SIL OFL, same proportions)
- Sizes most used: 38px (h2, -0.028em), 18px (h3, -0.020em), 15px (body, no tracking)
- Weights: 400 (regular), 500 (medium), 550 (semibold)
- Line heights: 1.18 (large), 1.35-1.52 (medium), 1.60 (body)

**Monospace:**
- Family: Geist Mono (variable 100-900)
- Swap: JetBrains Mono Variable (Apache 2.0)
- Size: 12-13.5px
- Weight: 400
- Line height: 1.42-1.78
- Usage: Code, file names, technical terms

### Colors by Usage

**Text (by character count):**
- Primary: #ededef (5932 chars)
- Secondary: #ededef @ 64% opacity (1654 chars)
- Muted: #ededef @ 46% opacity (768 chars)
- Accent: #9277b0 (279 chars)

**Fills (by area):**
- Background: #08080a (page)
- Surface: #0e0e10 (panels, cards)
- Surface raised: #141415
- Surface alt: #171717, #1a1a1b, #19191b
- Overlay: #0b0b0c @ 80%

**Borders:**
- Default: 1px #ffffff @ 8%
- Subtle: 1px #ffffff @ 4%

### Spacing & Rhythm

**Most used spacing values:**
- 12px (×64)
- 6px (×43)
- 4px (×42)
- 20px (×35)
- 28px (×30)
- 40px (×28)

**Max widths:**
- Main content: 1280px (×11)
- Narrow content: 435px, 390px, 798px

### Border Radii

- Small (inputs, chips): 4px (×46)
- Medium (buttons, cards): 6-8px (×34, ×16)
- Large (panels): 12px (×17)
- Pills: 50% (×34)
- Max observed: 24px

### Shadows

Minimal use, primarily inset borders:
- `rgba(255, 255, 255, 0.08) 0px 0px 0px 1px inset` (×6)
- `rgba(255, 255, 255, 0.08) 0px 0px 0px 1px` (×4)

### Transitions & Motion

**Most common:**
- `background-color, color 0.12s ease` (×18)
- `color 0.12s ease` (×14)
- `color, background-color 0.15s ease` (×9)

**Timing:** 120-150ms, ease or ease-out
**Properties:** color, background only; almost nothing else animates

**Keyframe animations observed:**
- Subtle rotation (turn icon, 2.4s linear)
- Rise entrance (opacity + translate, 0.9s cubic-bezier)
- Walking animation (position changes, 41.9s)

### Type Scale

From measurement (family · size/line · weight · tracking):

1. **Display/H1:** Geist · 38px/1.18 · 550 · -0.028em
2. **H3:** Geist · 18px/1.35 · 550 · -0.020em
3. **Body:** Geist · 15px/1.60 · 400 · 0
4. **Body alt:** Geist · 15px/1.50 · 400 · 0
5. **Small UI:** Geist · 13px/1.46 · 500 · 0
6. **Small body:** Geist · 13px/1.46 · 400 · 0
7. **Code:** Geist Mono · 12-13.5px/1.42-1.78 · 400 · 0

## Step 4-6: Canvas Build Status

**Status:** Measurement complete, canvas build in progress.

Full HTML canvas would be built at `taste/zeron/index.html` with these pieces:
- Palette (color strips with roles)
- Fonts (Geist specimen, noting Inter Variable swap)
- Type scale (7 text styles at real sizes)
- Signature (the agent chat interface)
- Button (primary action with hover)
- Card (project/session card)
- Input (command palette style)
- Motion (subtle entrance animations)
- Application (taste applied to a new surface)

## Comparison to Current Malaka Site

**What Zeron does that Malaka should adopt:**

1. **Extreme restraint:** One accent color (purple), everything else grayscale
2. **Minimal motion:** 120ms transitions, color/background only
3. **Technical precision:** Monospace for all code and file names
4. **Dark by default:** #08080a background, not pure black
5. **Hairline borders:** 1px white @ 8-12% opacity, never solid gray
6. **Small radii:** 4-8px maximum on most elements
7. **Tight tracking on headings:** -0.028em on large text
8. **Generous line height on body:** 1.60
9. **No decorative elements:** Every element functional
10. **Professional copy:** Direct, technical, no marketing language

**What Malaka currently does wrong:**

1. **Too many colors:** Obsidian + Chalk themes, bright orange accent
2. **Too playful:** "monolith-", "band-", decorative beam effects
3. **Too verbose:** 40-50% longer than necessary
4. **Over-animated:** Specular beams, complex hover states
5. **Inconsistent fonts:** Three font families (should be one + mono)
6. **Large radii:** Up to 6px (Zeron uses 4-8px max)
7. **Marketing tone:** Not technical/sober enough

## Recommended Changes

Based on this taste extraction:

1. **Replace Bricolage Grotesque with Inter Variable** (or keep current Inter)
2. **Change accent from #FF4D00 (orange) to #3B82F6 (muted blue)** or similar restrained color
3. **Simplify to two backgrounds:** #08080a (page), #0e0e10 (surfaces)
4. **Use hairline borders:** 1px #ffffff @ 8% instead of #262626 solid
5. **Reduce all border radii to 4-8px maximum**
6. **Limit motion to 120-150ms color/background transitions**
7. **Remove all decorative effects** (beams, gradients, complex shadows)
8. **Tighten heading tracking:** -0.025em to -0.03em
9. **Increase body line height to 1.60**
10. **Cut copy by 40-50%** to match Zeron's density
