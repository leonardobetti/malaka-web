# Implementation Guidance

## Deployment: GitHub Pages

Target: GitHub Pages static hosting at https://leonardobetti.github.io/malaka/

Current setup (keep unchanged):
- Repo: leonardobetti/malaka
- Deploy: main branch deploys to gh-pages branch via peaceiris/actions-gh-pages@v3
- Secret: MALAKA_PAGES_DEPLOY_KEY
- Base path: /malaka (configured in astro.config.mjs)
- .nojekyll: Keep (bypasses Jekyll processing)

Astro config (already correct):
```js
// astro.config.mjs
export default {
  site: 'https://leonardobetti.github.io',
  base: '/malaka',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
}
```

Asset references: All assets and links must use `import.meta.env.BASE_URL` for base path support.

Preview: Local preview with `npm run preview` serves under `/malaka/` to match production.

Deploy workflow: Keep existing peaceiris/actions-gh-pages@v3 setup. Do not switch to withastro/action.

## UI Principles

Do: Restrained professional design, 1px borders max, 4-8px radii, generous white space, semantic HTML, 8px spacing base, minimal color (gray + Zeron purple accent), fluid typography, mobile-first, test with real content.

Don't: Decorative elements, bright colors, complex shadows/gradients, unnecessary animations, radii >8px (except pills), distracting hovers, emoji/playful icons, decorative class names, deep nesting, visual effects for effect's sake.

## Copy Principles

Do: Short direct sentences, technical precision, facts not opinions, active voice, 2-3 sentence paragraphs, monospace for technical terms, specific examples, professional tone, front-load important info, edit ruthlessly.

Don't: Marketing fluff, exclamation marks, repetition, long paragraphs, vague terms, unnecessary adjectives, casual/playful tone, emoji, over-explain, bury the lead.

## Astro Guidelines

File organization: components/, layouts/, pages/, styles/. Component structure: props/logic at top, markup, scoped styles. Best practices: focused single-purpose components, TypeScript props, semantic HTML, minimize client JS, lazy load media, use native HTML, avoid unnecessary client directives.

Build: Astro builds static HTML by default. Base path /malaka is set in astro.config.mjs. Use import.meta.env.BASE_URL for asset paths.

Current structure: No src/layouts/ directory. Header and footer live inside index.astro (single page). Components: DownloadDialog.astro, GuiSimulator.astro, SecurityBento.astro (all used, keep). Scripts: src/scripts/gui-simulator.ts (used, keep).

## Tailwind CSS Guidelines

Repo uses Tailwind v4: @import "tailwindcss" and @theme in global.css via @tailwindcss/vite. No tailwind.config.js.

Class ordering: Layout, Box model, Typography, Visual, Misc. Example: flex items-center gap-2 px-4 py-2 font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors

Utilities to use: Tailwind spacing (4,8,12,16,24,32,48,64,96), semantic colors from @theme, fluid text sizes, mobile-first responsive (sm,md,lg,xl).

Utilities to avoid: Arbitrary values unless necessary, complex gradients, multiple shadows, heavily nested group/peer, animation utilities (use CSS).

Custom utilities in global.css: Use @theme tokens directly. Single fluid type scale (see standards.md for exact clamp() values).

Duplicate layers to remove: global.css @theme (blue #0090ff, canvas #0b0d11) vs index.astro overrides (--color-* and --m-* sets, orange #FF4D00, obsidian #0C0C0C). Keep one token layer. Two type scales (global.css clamp tokens vs .monolith-display/.monolith-h2 classes) must be consolidated to one.

Dead code: .monolith-manifest-title class (unused). Duplicate external-link SVG in #audit section.

## Typography

Font loading: Self-host Inter Variable and Geist Mono via @fontsource-variable.
- Preload critical fonts with <link rel="preload">
- Use font-display: swap to prevent FOIT
- Include fallback metrics to limit CLS

Type scale: Use exact clamp() values from standards.md (single source). Current repo has duplicate scales; consolidate to one.

Fonts to remove: Bricolage Grotesque Variable and JetBrains Mono Variable (currently live in package.json, imports, @font-face blocks, and preload links).

Font change must be atomic: package.json + bun.lock + @font-face block + two preload links in index.astro together.

## Accessibility (WCAG 2.2 AA)

Color Contrast:
- Normal text: 4.5:1 min
- Large text (18pt+): 3:1 min
- UI components: 3:1 min

Zeron purple #9277b0 contrast (verified):
- #9277b0 on #08080a: 5.23:1 (passes AA for normal text)
- #9277b0 on #0e0e10: 5.04:1 (passes AA for normal text)
- White #ffffff on #9277b0: 3.83:1 (fails AA for normal text, passes for large text/UI)
- Text #ededef on #9277b0: 3.27:1 (fails AA for normal text)

Usage rule: Use accent #9277b0 for accent text on dark backgrounds, borders, focus rings, and large text (18pt+). Never use normal-size text (white or #ededef) on accent-filled buttons or surfaces (fails contrast). For accent buttons, use accent as the border/text color on dark background, not as fill.

Keyboard Nav: All interactive tabbable, visible focus (2px outline accent), logical tab order, no traps, skip links where helpful.

Screen Readers: Semantic HTML, proper heading hierarchy (h1→h2→h3), alt text for images, ARIA labels for icon buttons, ARIA live regions for dynamic content.

Motion: Respect prefers-reduced-motion, pause controls for auto-play, avoid parallax, keep animations brief and purposeful.

Touch Targets: 44x44px min for all interactive, adequate spacing between targets, mobile-friendly hit areas.

Testing checklist: Tab through page, test with screen reader (VoiceOver/NVDA/JAWS), check color contrast, test at 200% zoom, verify reduced motion, keyboard only test, validate HTML, check heading hierarchy.

## Performance Guidelines

Core Web Vitals targets: LCP <2.5s, INP <200ms, CLS <0.1.

Note: Measure INP (Interaction to Next Paint), not FID. INP is the current metric for responsiveness.

Optimization: Images (WebP with fallbacks, width/height set, lazy load below fold, responsive srcset, compress), Fonts (preload critical, font-display swap, subset to used characters, use variable fonts, fallback metrics for CLS), CSS (inline critical, defer non-critical, remove unused, minimize Tailwind), JS (minimize client-side, defer non-critical, use native HTML/CSS, lazy load interactive, code split), HTML (minimize DOM depth, semantic elements, reduce wrappers, keep lean).

GitHub Pages: Static files only, no server-side rendering. Optimize assets before deploy. Use CDN for fonts if needed (or self-host via @fontsource-variable).

## Browser Support

Target: Chrome/Edge last 2, Firefox last 2, Safari last 2, iOS Safari last 2, Samsung Internet last 2. Progressive enhancement: core functionality works without JS, graceful degradation, feature detection not browser detection, polyfill only when necessary.

## Code Quality

Linting: Repo uses `astro check`. Do not suggest ESLint, Stylelint, or PurgeCSS.

Code review checklist: Semantic HTML, accessibility met, performance best practices, responsive all breakpoints, no console errors, passes astro check, follows design system, copy matches spec, no unnecessary dependencies, code commented where needed.

Testing: Manual (Chrome DevTools Lighthouse, mobile device testing, multiple screen sizes, keyboard nav, screen reader), Automated (HTML/CSS validation, broken link checking, accessibility scanning with axe DevTools).

Done-checks: Run Lighthouse and accessibility audit on https://leonardobetti.github.io/malaka/ (live production URL with /malaka/ base path). Check keyboard navigation, focus rings, reduced motion support, and contrast.

## Deployment

Pre-deployment: Run production build (npm run build), test locally (npm run preview under /malaka/), check all links, verify meta tags, test social sharing, check favicon, verify analytics if added, run Lighthouse, test base path.

Post-deployment: Verify site loads at https://leonardobetti.github.io/malaka/, check all pages, test CTAs, monitor Core Web Vitals, check error logs, verify asset loading via import.meta.env.BASE_URL.

GitHub Pages specific: Deploy via peaceiris action on main branch to gh-pages. Keep .nojekyll. HTTPS is automatic. No custom domain.

## Maintenance

Regular: Monitor Core Web Vitals, update dependencies monthly, review accessibility, check broken links quarterly, update content as needed, review and update docs.

Technical debt: Refactor complex components, optimize images as site grows, review and prune unused styles, update browser support as needed, audit performance regularly.

## Version Display

Never hardcode version numbers. Fetch the latest release tag from https://github.com/leonardobetti/malaka at build time (currently v0.1.0-beta.2, a pre-release from 4 Dec 2026). Display in hero and final CTA Download buttons. Provide fallback for build errors.

## OG Image

Provisional spec: Plain text on black background (#08080a), Inter font, accent #9277b0 optional. Mark as revisable. Create as part of meta tags/SEO step.
