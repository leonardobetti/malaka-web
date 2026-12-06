# Handoff Documentation

## For Review

### Copy and Positioning (Marketing Review)

New positioning: Offline file encryption in Rust. Lock any file into a standalone .mlk file on your computer before uploading to cloud storage or USB drives.

Key changes: (1) Removed playful tone (2) 40-50% shorter copy (3) Technical precision over marketing (4) Single mention of security features (5) 3 clear use case cards (approved by Leonardo)

Use cases approved: Identity documents, Work drafts, Private photos.

Concerns: May be too technical for general audience. Removes friendly tone. Less explanation of why (more focus on what).

### Implementation Plan (Engineering)

Deploy target: GitHub Pages (Astro static build, base path /malaka-web if repo path deploy).

PR 1: Design System Foundation. Install Geist Mono (npm install @fontsource/geist-mono), add CSS variables to global.css, update Tailwind config with Zeron purple #9277b0 accent, remove Bricolage Grotesque and JetBrains Mono fonts, add fluid typography utilities, update license to AGPL-3.0 everywhere. Est: 3 files (package.json, global.css, tailwind.config.js).

PR 2: Header & Footer. Keep header Download button exactly as is (no changes). Update footer links, change license to AGPL-3.0. Est: 1 file (Footer.astro).

PR 3: Hero Section. Rewrite copy, simplify layout, replace GuiSimulator with new product mockup (see Design Tasks). Update CTA button styles if needed (but use same Download implementation). Est: 2 files (index.astro, new mockup asset).

PR 4: Use Cases. Replace verbose scenarios with 3 approved concise cards (identity documents, work drafts, private photos). Update layout to 3-column grid. Est: 1 file (index.astro or UseCases.astro).

PR 5: Security Section. Consolidate security from multiple sections, remove bento grid decorative layout, create clean spec list, add honest boundaries callout, link to SPEC.md/SECURITY.md on GitHub. Est: 2 files (index.astro, SecurityBento.astro delete or refactor).

PR 6: CLI & Installation. Simplify CLI copy, update installation commands table, remove verbose explanations. Est: 1 file (index.astro).

PR 7: Roadmap. Consolidate Release 2 information, shorten feature descriptions, update section styling. Est: 1 file (index.astro).

PR 8: Final CTA & Cleanup. Simplify final CTA, update license to AGPL-3.0, use same Download button implementation, remove duplicate CTAs, clean up unused components. Est: 2-3 files.

PR 9: Polish & Accessibility. Add ARIA labels, test keyboard navigation, verify color contrast (Zeron purple passes AA), add focus indicators, test with screen reader. Est: Multiple files, minor updates.

Total PRs: 9. Total files: 12-15. Risk: Low (documentation and styling only, no functionality changes).

### Design Tasks

**Hero Product Mockup** (new asset needed before PR 3):

Create Zeron-style product mockup for hero section.

Frame: Native macOS-style app window, dark theme (#08080a background), hairline borders (1px white @ 8%), 8-12px border radius, no decorative effects.

Composition: Show malaka-desktop Encrypt panel (from GuiSimulator.astro), filled state (file loaded, passphrase entered, ready to lock), visible filename before/after (.pdf → .mlk), passphrase input with strength indicator visible.

Light & Shadow: Subtle shadow for depth (0 4px 16px rgba(0, 0, 0, 0.3)), no dramatic lighting, flat professional rendering like Zeron, background #08080a.

Sizes: Desktop 1600px @ 2x (800px displayed), Mobile 800px @ 2x (400px displayed).

Export: WebP with PNG fallback, optimized <200KB.

Screens to use: Encrypt panel from GuiSimulator.astro showing filled state.

This mockup replaces current GuiSimulator component in hero.

### Code Quality and Cleanup Notes

Current codebase audit:

Positives: Good use of Astro components, variable fonts already implemented, semantic HTML structure, TypeScript for config, reasonable component organization, Download button implementation is correct (keep unchanged).

Issues: (1) Naming conventions: monolith-*, band-* class names too playful (2) Repeated content: Security info appears 3+ places (3) Unused fonts: Bricolage Grotesque and JetBrains Mono should be removed (4) Color complexity: Too many color variables (5) Overly decorative: Beam effects, gradients, complex hover states (6) CSS organization: Inline styles mixed with Tailwind (7) Large single file: index.astro is 800+ lines, should be split (8) License references: Change all MIT-0 to AGPL-3.0.

Recommended refactoring: Split index.astro into smaller components (Hero, UseCases, Security, CLI, Roadmap, CTA), create consistent naming convention (remove playful names), consolidate color variables to Zeron purple accent, remove unused CSS, extract inline styles to utilities, remove decorative effects (beams, gradients), simplify hover and transition effects, update all license references.

Technical debt: Component extraction, CSS variable consolidation, removal of unused styles, font cleanup (remove Bricolage/JetBrains, add Geist Mono), performance optimization (new mockup asset, font loading), accessibility improvements (ARIA labels, focus management).

Testing needed: Cross-browser (Chrome, Firefox, Safari, Edge), mobile device (iOS, Android), screen reader (VoiceOver, NVDA), keyboard navigation, performance (Lighthouse), GitHub Pages deployment test.

## Remaining Open Questions for Leonardo

Technical & Infrastructure:
1. Custom domain: Deploy to leonardobetti.github.io/malaka-web (repo path) or use custom domain like malaka.dev?
2. Analytics: Add privacy-respecting analytics (Plausible, Fathom) or keep pure static?
3. Social sharing meta tags: Which product screenshot to use for og:image?

Content:
4. Version number: Display "Beta v0.1.0" or different version?
5. GitHub links: Confirm main repo is github.com/leonardobetti/malaka and all download links point there?

## Answered Questions

Deployment: GitHub Pages ✓  
Mono font: Geist Mono ✓  
Accent color: Zeron purple #9277b0 (passes WCAG 2.2 AA: 5.23:1 on bg, 5.04:1 on surface) ✓  
Use cases: Approved (identity documents, work drafts, private photos) ✓  
Download button: Keep exactly as is ✓  
License: AGPL-3.0 ✓

## Next Steps

1. Leonardo reviews documentation and hero mockup spec
2. Create hero product mockup asset (see Design Tasks above)
3. Answer remaining 5 open questions
4. Implement in 9 small PRs per plan above
5. Deploy to GitHub Pages for staging review
6. Final approval and production deploy

## Timeline Estimate

Documentation review: Complete  
Hero mockup creation: 2-4 hours (design task)  
Answer remaining questions: <1 hour  
Implementation: 5-8 hours dev work (9 PRs)  
GitHub Pages deployment: <1 hour  
Review & QA: 2-3 hours  
Total: Approximately 2-3 days from mockup creation to production

## Notes

NOT changing: Astro framework, Tailwind CSS (just configuration), file structure (mostly), component architecture (refinement not rebuild), Download dialog functionality (keep exactly as is), GUI simulator functionality (moves or repurposed).

IS changing: Visual design (Zeron purple accent, Geist Mono, Inter Variable only), copy (40-50% reduction), section structure (6 sections), naming conventions, design system (more restrained), license (AGPL-3.0), fonts (remove Bricolage/JetBrains, add Geist Mono), hero (new product mockup).

Risk assessment: Low. These are styling and content changes, not functionality changes. Download button stays unchanged. GitHub Pages deployment is straightforward static hosting.
