# Handoff Documentation

## For Review

### Copy and Positioning (Marketing Review)

New positioning: Offline file encryption in Rust. Lock any file into a standalone .mlk file on your computer before uploading to cloud storage or USB drives.

Key changes: (1) Removed playful tone (2) 40-50% shorter copy (3) Technical precision over marketing (4) Single mention of security features (5) 3 clear use case cards vs verbose scenarios

Validate: Does positioning accurately represent Malaka? Are 3 use cases the right examples? Is technical language appropriate for audience? Does tone match product seriousness? Missing any critical information in condensed copy?

Concerns: May be too technical for general audience. Removes friendly tone. Less explanation of why (more focus on what).

### Implementation Plan (Engineering)

PR 1: Design System Foundation. Add CSS variables to global.css, update Tailwind config with new palette, remove Bricolage Grotesque font, add fluid typography utilities. Est: 2 files (global.css, tailwind.config.js).

PR 2: Header & Footer. Simplify header to logo + single CTA, rewrite footer with minimal links, remove unnecessary navigation. Est: 2 files (Header.astro, Footer.astro).

PR 3: Hero Section. Rewrite copy, simplify layout and styling, update CTA buttons with new styles, remove decorative elements. Est: 1 file (index.astro or Hero.astro).

PR 4: Use Cases. Replace verbose scenarios with 3 concise cards, update layout to 3-column grid, rewrite copy, remove contrast points. Est: 1 file (index.astro or UseCases.astro).

PR 5: Security Section. Consolidate security from multiple sections, remove bento grid decorative layout, create clean spec list, add honest boundaries callout, remove repeated info. Est: 2 files (index.astro, SecurityBento.astro delete or refactor).

PR 6: CLI & Installation. Simplify CLI copy, update installation commands table, remove verbose explanations. Est: 1 file (index.astro).

PR 7: Roadmap. Consolidate Release 2 information, shorten feature descriptions, update section styling. Est: 1 file (index.astro).

PR 8: Final CTA & Cleanup. Simplify final CTA, remove duplicate CTAs, clean up unused components. Est: 2-3 files.

PR 9: Polish & Accessibility. Add ARIA labels, test keyboard navigation, verify color contrast, add focus indicators, test with screen reader. Est: Multiple files, minor updates.

Total PRs: 9. Total files: 10-15. Risk: Low (documentation and styling only, no functionality changes).

### Code Quality and Cleanup Notes

Current codebase audit:

Positives: Good use of Astro components, variable fonts already implemented, semantic HTML structure, TypeScript for config, reasonable component organization.

Issues: (1) Naming conventions: monolith-*, band-* class names too playful (2) Repeated content: Security info appears 3+ places (3) Unused fonts: Bricolage Grotesque should be removed (4) Color complexity: Too many color variables (5) Overly decorative: Beam effects, gradients, complex hover states (6) CSS organization: Inline styles mixed with Tailwind (7) Large single file: index.astro is 800+ lines, should be split.

Recommended refactoring: Split index.astro into smaller components (Hero, UseCases, Security, CLI, Roadmap, CTA), create consistent naming convention (remove playful names), consolidate color variables, remove unused CSS, extract inline styles to utilities, remove decorative effects (beams, gradients), simplify hover and transition effects.

Technical debt: Component extraction, CSS variable consolidation, removal of unused styles, performance optimization (font loading, image optimization), accessibility improvements (ARIA labels, focus management).

Testing needed: Cross-browser (Chrome, Firefox, Safari, Edge), mobile device (iOS, Android), screen reader (VoiceOver, NVDA), keyboard navigation, performance (Lighthouse), visual regression (optional).

## Open Questions for Leonardo

Content & Messaging:
1. Target audience specificity: Should we be more explicit about who Malaka is for? (developers, privacy-conscious users, general public?)
2. Use case examples: Are identity documents, work drafts, and private photos the right three? Should we add or change any?
3. Technical depth: Is the level of technical detail appropriate, or should we explain terms like Argon2id and XChaCha20-Poly1305 in simpler language?
4. Threat model visibility: Should we keep the honest boundaries callout, or is it too prominent? Does it hurt conversion?

Visual Design:
5. Accent color: We've proposed muted blue (#6b7bd2) to replace bright orange (#FF4D00). Approve this change, or choose a different color?
6. Font choice: We're keeping Inter Variable for everything (removing Bricolage Grotesque). Is this acceptable, or would you prefer a different display font?
7. Product screenshots: Which Malaka interfaces should we show? Do you have design mockups or screenshots we should use?
8. Demo video: Should we keep the CLI demo video, or create new demo content?

Features & Roadmap:
9. Desktop app downloads: What are the actual download links for macOS (arm64 and x64), Linux (AppImage), and Windows? Are they GitHub releases?
10. Install commands: Are the shell script, Homebrew, and source install commands correct? Do they exist yet?
11. GitHub repository: Is the main repo at github.com/leonardobetti/malaka? Should the site link to it prominently?
12. Version number: What version should we display? Beta v0.1.0, or something else?
13. Pricing & licensing: Confirm MIT-0 license. Is Malaka completely free, or are there future paid plans?
14. Release 2 timeline: Should we mention any timeline for iOS/Android apps and FIDO2 support, or keep it vague?

Technical & Infrastructure:
15. Domain: Will the site live at malaka.dev, github.io, or another domain?
16. Analytics: Should we add privacy-respecting analytics (Plausible, Fathom)?
17. Email capture: Do you want an email signup for release announcements, or keep it purely informational?
18. Social links: Should we add links to Twitter, Discord, or other community channels?

Deployment:
19. Staging environment: Is there a staging URL where we can preview changes before production?
20. Deployment process: How is the site currently deployed? (GitHub Pages, Netlify, Vercel?) Who has access?

## Next Steps

1. Review this documentation with Leonardo
2. Get answers to open questions
3. Approve design direction (colors, fonts, tone)
4. Gather assets (screenshots, demo videos, download links)
5. Create implementation PRs in order listed above
6. Review and merge each PR individually
7. Deploy to staging for final review
8. Deploy to production after approval

## Timeline Estimate

Documentation review: 1-2 days (waiting for Leonardo's feedback)
Asset gathering: 1-2 days (screenshots, links, final copy)
Implementation: 5-8 hours of dev work (spread across 9 PRs)
Review & QA: 2-3 hours
Total: Approximately 1-2 weeks from approval to production

Assumes: Quick feedback on open questions, assets ready or easy to create, no major design changes during implementation, standard review process.

## Notes

NOT changing: Astro framework, Tailwind CSS (just configuration), file structure (mostly), component architecture (refinement not rebuild), download dialog functionality, GUI simulator functionality.

IS changing: Visual design (colors, typography, spacing), copy and content (40-50% reduction), section structure (consolidation), naming conventions, design system (more restrained).

Risk assessment: Low. These are styling and content changes, not functionality changes. The site will work the same, just look and read differently.
