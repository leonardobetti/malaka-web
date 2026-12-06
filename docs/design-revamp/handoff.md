# Handoff Documentation

## For Review

### Copy and Positioning (Marketing Review)

New positioning: Offline file encryption in Rust. Lock any file into a standalone .mlk file before uploading it to cloud storage or a USB drive. Malaka runs on the desktop and in the terminal.

Key changes: (1) Removed playful tone (2) 40-50% shorter copy (3) Technical precision over marketing (4) Single mention of security features (5) 3 clear use case cards

Use cases: Identity documents, Work drafts, Private photos.

Concerns: May be too technical for general audience. Removes friendly tone. Less explanation of why (more focus on what).

### Implementation Plan (Engineering)

Deploy target: GitHub Pages at https://leonardobetti.github.io/malaka/ (keep existing peaceiris setup, .nojekyll, MALAKA_PAGES_DEPLOY_KEY secret, base /malaka).

#### Implementation Order (11 steps with done-checks)

**PR 1: Sync Documentation**
Files: This PR (docs/design-revamp/*.md). Done-check: All 6 markdown files committed and reviewed.

**PR 2: Design Tokens & Fonts**
Remove duplicate token layers (global.css @theme blue/canvas vs index.astro --color-*/--m-* orange/obsidian). Remove duplicate type scales (global.css clamp vs .monolith-display/.monolith-h2). Install Geist Mono (@fontsource/geist-mono). Remove Bricolage Grotesque and JetBrains Mono (package.json, bun.lock, @font-face blocks, two preload links in index.astro). Update @theme in global.css with Zeron purple #9277b0, single clamp scale from standards.md. Add preload for Geist Mono with font-display: swap and fallback metrics. Done-check: astro check passes, npm run build succeeds, no duplicate tokens, fonts load correctly.

**PR 3: Lock Pages Config**
Verify astro.config.mjs base: '/malaka', all assets/links use import.meta.env.BASE_URL, .nojekyll exists, peaceiris workflow correct. Done-check: npm run preview serves under /malaka/, no broken assets, deploy test succeeds.

**PR 4: Split index.astro into Components**
Extract Hero, UseCases, Security, CLI, Roadmap, CTA components from monolithic index.astro. No visual changes. Keep DownloadDialog.astro, GuiSimulator.astro, SecurityBento.astro unchanged. Done-check: Visual regression pass, download dialog works, astro check passes.

**PR 5: Header & Footer**
Update header (keep Download button exact current implementation, navigation only, not a CTA). Update footer links (GitHub | Releases | SHA256SUMS.txt | AGPL-3.0). Remove playful class names (monolith-*, band-*). Delete dead class .monolith-manifest-title. Done-check: Header sticky works, download dialog works, footer links correct.

**PR 6: Hero + Product Mockup**
Create hero product mockup asset first (Zeron-style framing, see Design Tasks below). Update hero copy with single-source lead: "Lock any file into a standalone .mlk file before uploading it to cloud storage or a USB drive. Malaka runs on the desktop and in the terminal." Buttons: Download {latest-release-tag} (fetched at build time, never hardcode) | View on GitHub. Replace GuiSimulator with new mockup. Keep Download button implementation unchanged. Done-check: Hero renders correctly, mockup loads, version fetch works (currently v0.1.0-beta.2).

**PR 7: Use Cases**
Update heading: "When you need offline encryption" → "Use cases". Update 3 cards: (1) Identity documents (cut "The .mlk file stays unreadable..."), (2) Work drafts ("Anyone with the passphrase can unlock it" → "Unlock requires the passphrase"), (3) Private photos (cut "No virtual drives or kernel extensions"). Done-check: 3 cards render, copy matches spec.

**PR 8: Security**
Consolidate security (currently duplicated in SecurityBento + #audit section). Keep one version. Heading: "Verifiable security" → "Security". Keep "offline" only in hero heading and spec 3. Dedupe external-link SVG. Done-check: Security section renders once, links work, no duplication.

**PR 9: CLI & Installation**
Heading: "Fast in the terminal" → "In the terminal". Update install commands (verified against malaka README): (1) curl -fsSL https://raw.githubusercontent.com/leonardobetti/malaka/main/scripts/install.sh | sh, (2) brew install --formula https://raw.githubusercontent.com/leonardobetti/malaka/main/packaging/homebrew/malaka-cli.rb, (3) git clone https://github.com/leonardobetti/malaka && cd malaka && mise exec -- cargo build --release --workspace. Remove malaka.dev references. Done-check: 3 install commands correct, copy buttons work.

**PR 10: Roadmap**
Update intro: "The .mlk v1 header reserves modes for FIDO2 keys and mobile unlock, so files locked today stay forward-compatible." Update 3 feature cards (cut "Auth mode 0x02/0x03 is reserved" from each, intro covers it). Done-check: Roadmap renders, copy matches spec.

**PR 11: Final CTA & Cleanup**
Update final CTA heading, body: "Free and open source. Ships with SHA-256 checksums." (cut AGPL-3.0 prose, keep footer link). Button: Download {latest-release-tag} (same fetch as hero). License appears as footer link only. SHA-256 kept only in final CTA body. Remove Beam CSS (goes with simulator restyle). Then: Create 404 page, add sitemap, create provisional OG image (plain text on #08080a, Inter, accent #9277b0 optional, mark revisable). Run Lighthouse and a11y audit on https://leonardobetti.github.io/malaka/: keyboard nav, focus rings, reduced motion, contrast check (accent #9277b0 for text/borders/focus only, not fills). Done-check: Final CTA renders, license link works, Lighthouse passes, a11y passes, OG image displays.

Total PRs: 11 (was 9, expanded for atomic steps). Each PR with explicit done-check.

### Design Tasks

**Hero Product Mockup** (create before PR 6):

Create Zeron-style product mockup for hero section.

Frame: Native macOS-style app window, dark theme (#08080a background), hairline borders (1px white @ 8%), 8-12px border radius, no decorative effects.

Composition: Show malaka-desktop Encrypt panel (from GuiSimulator.astro), filled state (file loaded, passphrase entered, ready to lock), visible filename before/after (.pdf → .mlk), passphrase input with strength indicator visible.

Light & Shadow: Subtle shadow for depth (0 4px 16px rgba(0, 0, 0, 0.3)), no dramatic lighting, flat professional rendering like Zeron, background #08080a.

Sizes: Desktop 1600px @ 2x (800px displayed), Mobile 800px @ 2x (400px displayed).

Export: WebP with PNG fallback, optimized <200KB.

Screens to use: Encrypt panel from GuiSimulator.astro showing filled state.

This mockup replaces current GuiSimulator component in hero.

**Provisional OG Image** (create in PR 11):

Plain text on black background (#08080a), Inter font, accent #9277b0 optional. Mark as revisable. Create as part of meta tags/SEO step in PR 11.

### Code Quality and Cleanup Notes

Current codebase audit (verified against main 55b30e0):

Positives: Good use of Astro components, variable fonts already implemented, semantic HTML structure, TypeScript for config, reasonable component organization, Download button implementation is correct (keep unchanged).

Issues to fix in implementation:
1. Duplicate token layers: global.css @theme (blue #0090ff, canvas #0b0d11) vs index.astro overrides (--color-* and --m-* sets, orange #FF4D00, obsidian #0C0C0C) → PR 2
2. Duplicate type scales: global.css clamp tokens vs .monolith-display/.monolith-h2 classes → PR 2
3. Currently live fonts to remove: Bricolage Grotesque and JetBrains Mono (package.json, bun.lock, @font-face, preload) → PR 2 (atomic change)
4. Naming conventions: monolith-*, band-* class names → PR 5
5. Dead class: .monolith-manifest-title → PR 5
6. Duplicate SVG: external-link used twice in #audit → PR 8
7. Security duplication: SecurityBento + #audit section → PR 8 (keep one)
8. File structure: No src/layouts/, header/footer in index.astro → PR 4 (split into components)
9. License references: AGPL-3.0 (throughout)
10. Tailwind: v4 with @theme, no tailwind.config.js

Keep: DownloadDialog.astro, GuiSimulator.astro, SecurityBento.astro, src/scripts/gui-simulator.ts (all used). Beam CSS goes with simulator restyle, not a blind delete.

Testing needed: Cross-browser (Chrome, Firefox, Safari, Edge), mobile device (iOS, Android), screen reader (VoiceOver, NVDA), keyboard navigation, performance (Lighthouse on /malaka/), GitHub Pages deployment test.

## Remaining Open Questions

None. All answered:

1. ✓ Deploy: https://leonardobetti.github.io/malaka/ (peaceiris, base /malaka, .nojekyll)
2. ✓ Analytics: No
3. ✓ og:image: Provisional plain text on #08080a (revisable)
4. ✓ Version: Fetch from https://github.com/leonardobetti/malaka latest release (currently v0.1.0-beta.2), never hardcode
5. ✓ GitHub repo: github.com/leonardobetti/malaka

Note: OG image is provisional (plain text on black) and marked revisable. Final design can be refined later.

## Notes

NOT changing: Astro framework, Tailwind CSS v4 (just @theme configuration), file structure (refining not rebuilding), component architecture (splitting index.astro), Download dialog functionality (keep exactly as is), GUI simulator functionality (restyle with new mockup).

IS changing: Visual design (Zeron purple accent #9277b0 for text/borders/focus only, Geist Mono + Inter Variable, remove Bricolage/JetBrains), copy (40-50% reduction), section structure (6 sections), naming conventions (remove playful names), design system (one token layer, one type scale), license (AGPL-3.0), fonts (atomic change in PR 2), hero (new product mockup), duplicate layers removed, security consolidated.

Risk assessment: Low. These are styling and content changes. Download button stays unchanged. GitHub Pages deployment already live and stable. Each PR has explicit done-check.
