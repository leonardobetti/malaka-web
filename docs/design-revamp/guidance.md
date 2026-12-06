# Implementation Guidance

## Deployment: GitHub Pages

Target: GitHub Pages static hosting via Astro static build.

Astro config for GitHub Pages:
```js
// astro.config.mjs
export default {
  site: 'https://leonardobetti.github.io',
  base: '/malaka-web',  // If deployed to repo path, omit if custom domain
  output: 'static',
  build: {
    assets: '_assets',
  },
}
```

Build command: npm run build (outputs to dist/)  
Deploy: Push dist/ to gh-pages branch or use GitHub Actions  
Base path: Include in all asset references if deployed to repo path

GitHub Actions workflow example:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## UI Principles

Do: Restrained professional design, 1px borders max, 4-8px radii, generous white space, semantic HTML, 8px spacing base, minimal color (gray + Zeron purple accent), fluid typography, mobile-first, test with real content.

Don't: Decorative elements, bright colors, complex shadows/gradients, unnecessary animations, radii >8px (except pills), distracting hovers, emoji/playful icons, decorative class names, deep nesting, visual effects for effect's sake.

## Copy Principles

Do: Short direct sentences, technical precision, facts not opinions, active voice, 2-3 sentence paragraphs, monospace for technical terms, specific examples, professional tone, front-load important info, edit ruthlessly.

Don't: Marketing fluff, exclamation marks, repetition, long paragraphs, vague terms, unnecessary adjectives, casual/playful tone, emoji, over-explain, bury the lead.

## Astro Guidelines

File organization: components/, layouts/, pages/, styles/. Component structure: props/logic at top, markup, scoped styles. Best practices: focused single-purpose components, TypeScript props, semantic HTML, minimize client JS, lazy load media, use native HTML, avoid unnecessary client directives.

Build: Astro builds static HTML by default. For GitHub Pages, ensure base path is set if deploying to repo path. Use import.meta.env.BASE_URL for asset paths.

## Tailwind CSS Guidelines

Class ordering: Layout, Box model, Typography, Visual, Misc. Example: flex items-center gap-2 px-4 py-2 font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors

Utilities to use: Tailwind spacing (4,8,12,16,24,32,48,64,96), semantic colors from theme, fluid text sizes, mobile-first responsive (sm,md,lg,xl).

Utilities to avoid: Arbitrary values unless necessary, complex gradients, multiple shadows, heavily nested group/peer, animation utilities (use CSS).

Custom utilities in global.css: text-fluid-display (clamp 2.5-4.5rem, 1.0 lh, -0.04em ls), text-fluid-h1 (clamp 2-3.5rem, 1.05 lh, -0.03em), text-fluid-h2 (clamp 1.75-2.75rem, 1.1 lh, -0.025em), text-fluid-body (clamp 0.9375-1rem, 1.6 lh).

## Accessibility (WCAG 2.2 AA)

Color Contrast: Normal text 4.5:1 min (Zeron purple #9277b0 passes: 5.23:1 on #08080a, 5.04:1 on #0e0e10), large text 3:1, UI 3:1. Test with contrast checker.

Keyboard Nav: All interactive tabbable, visible focus (2px outline accent), logical tab order, no traps, skip links where helpful.

Screen Readers: Semantic HTML, proper heading hierarchy (h1→h2→h3), alt text for images, ARIA labels for icon buttons, ARIA live regions for dynamic content.

Motion: Respect prefers-reduced-motion, pause controls for auto-play, avoid parallax, keep animations brief and purposeful.

Touch Targets: 44x44px min for all interactive, adequate spacing between targets, mobile-friendly hit areas.

Testing checklist: Tab through page, test with screen reader (VoiceOver/NVDA/JAWS), check color contrast, test at 200% zoom, verify reduced motion, keyboard only test, validate HTML, check heading hierarchy.

## Performance Guidelines

Core Web Vitals targets: LCP <2.5s, FID <100ms, CLS <0.1.

Optimization: Images (WebP with fallbacks, width/height set, lazy load below fold, responsive srcset, compress), Fonts (preload critical, font-display swap, subset to used characters, use variable fonts), CSS (inline critical, defer non-critical, remove unused, minimize Tailwind, PurgeCSS in prod), JS (minimize client-side, defer non-critical, use native HTML/CSS, lazy load interactive, code split), HTML (minimize DOM depth, semantic elements, reduce wrappers, keep lean).

GitHub Pages: Static files only, no server-side rendering. Optimize assets before deploy. Use CDN for fonts if needed.

## Browser Support

Target: Chrome/Edge last 2, Firefox last 2, Safari last 2, iOS Safari last 2, Samsung Internet last 2. Progressive enhancement: core functionality works without JS, graceful degradation, feature detection not browser detection, polyfill only when necessary.

## Code Quality

Linting: ESLint + Stylelint. Code review checklist: Semantic HTML, accessibility met, performance best practices, responsive all breakpoints, no console errors, passes linting, follows design system, copy matches spec, no unnecessary dependencies, code commented where needed.

Testing: Manual (Chrome DevTools Lighthouse, mobile device testing, multiple screen sizes, keyboard nav, screen reader), Automated (HTML/CSS validation, broken link checking, accessibility scanning with axe DevTools).

## Deployment

Pre-deployment: Run production build (npm run build), test locally (npm run preview), check all links, verify meta tags, test social sharing, check favicon, verify analytics if added, run Lighthouse, test base path if using repo path.

Post-deployment: Verify site loads at GitHub Pages URL, check all pages, test CTAs, monitor Core Web Vitals, check error logs, verify asset loading.

GitHub Pages specific: May take a few minutes to deploy. Check GitHub Actions tab for build status. Custom domain requires CNAME file in dist/. HTTPS is automatic.

## Maintenance

Regular: Monitor Core Web Vitals, update dependencies monthly, review accessibility, check broken links quarterly, update content as needed, review and update docs.

Technical debt: Refactor complex components, optimize images as site grows, review and prune unused styles, update browser support as needed, audit performance regularly.
