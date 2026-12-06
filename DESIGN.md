# DESIGN.md — Malaka Web v2

Design system contract for `malaka-web`, modeled on the restraint of `zeron.sh` and `linear.app`. All canonical values live in `design/tokens.json` and map directly to `src/styles/v2.css`.

## Core Aesthetic

- **Sober dark ground:** `#08080a` canvas, `#0e0e10` cards/surfaces, `#141418` interactive wells.
- **Hairline geometry:** `1px solid rgba(255, 255, 255, 0.08)` borders (`0.16` strong, `0.35` subtle hover), `4px–6px` radii, zero decorative drop shadows or neon glows.
- **Restrained color:** Neutrals carry 95% of the page. Technical yellow (`#eab308`) is reserved strictly for monospace spec labels and `.mlk` examples. Primary CTAs use inverted white (`#ffffff`) with black text (`#08080a`).

## Typography

- **Sans:** `Inter Variable` (self-hosted Latin `.woff2`, preloaded). Headings use weight `510` with tight negative tracking (`-0.025em` display, `-0.02em` h2).
- **Mono:** `Geist Mono Variable` (self-hosted Latin `.woff2`, preloaded) with `font-variant-numeric: tabular-nums`. Used strictly for filenames, commands, byte offsets, and cipher specs.
- **Fluid scale:** All type sizes scale smoothly via CSS `clamp()` between `375px` and `1440px`.

## Motion & Craft Floor

- Fast, quiet state transitions (`100–150ms`).
- Single authored motion accent: `.shiny-cta` on the Hero Download button (white surface, black text, subtle animated gray conic outline that pauses on hover while surface tints to `#e4e4e7`).
- Native `@view-transition { navigation: auto; }` for smooth cross-page navigation (`/`, `/spec`, `/changelog`).
- `prefers-reduced-motion: reduce` disables all animations.

## Performance & Privacy Contract

- Zero React/Preact islands. Static Astro HTML + Tailwind CSS v4 + lean Vanilla TypeScript.
- Zero external network requests (no Google Fonts, no analytics, no runtime API calls).
- Inline CSS (`inlineStylesheets: 'always'`), `content-visibility: auto` on below-the-fold sections, `IntersectionObserver` playback for `#cli-demo-video`.
- Enforced automatically in CI via `scripts/check-budget.mjs`.
