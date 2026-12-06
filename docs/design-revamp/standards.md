# Design Standards

**Source:** Extracted taste from zeron.sh (primary) and linear.app (secondary) using ibelick/skills extract-taste skill.  
**Reference files:** `taste/zeron-extracted.md`, `taste/linear-extracted.md`

## Typography

Based on Zeron's Geist → Inter Variable swap and Linear's native Inter Variable use.

**Display & Body:** Inter Variable (SIL OFL, already in project)  
**Monospace:** JetBrains Mono Variable (Apache 2.0, keep current)  
**Remove:** Bricolage Grotesque

### Type Scale (from measured values)

Zeron: Display 38px/1.18 @550, Body 15px/1.60 @400  
Linear: Display 48px/1.00 @510, Body 15px/1.60 @400

```css
/* Display */ clamp(2.25rem, 1.25rem + 4vw, 4rem); line-height: 1.0; letter-spacing: -0.025em; font-weight: 510;
/* H1 */ clamp(1.875rem, 1rem + 3.5vw, 3rem); 1.1; -0.022em; 510;
/* H2 */ clamp(1.5rem, 0.875rem + 2.5vw, 2.375rem); 1.18; -0.02em; 510;
/* Body */ clamp(0.9375rem, 0.875rem + 0.25vw, 1rem); 1.60; 0; 400;
```

## Color Palette

Both use #08080a background, hairline borders (white @ 8-12%), one accent.

```css
:root {
  --color-bg: #08080a;
  --color-surface: #0e0e10;
  --color-text: #ededef;
  --color-text-secondary: rgba(237, 237, 239, 0.64);
  --color-border: rgba(255, 255, 255, 0.08);
  --color-accent: #6b7bd2;  /* muted blue, between Zeron purple and Linear indigo */
}
```

## Spacing, Borders & Motion

**Spacing:** 8px base (Linear), clamp(20px, 4vw, 40px) gutter (Zeron)  
**Borders:** 1px white @ 8% only, never solid colors  
**Radii:** 4-8px (controls), 12px (panels), 9999px (primary buttons)  
**Transitions:** 100-120ms, color/background only, ease-out  
**Shadows:** Minimal, prefer borders

Full CSS variables and Tailwind config in this file above.
