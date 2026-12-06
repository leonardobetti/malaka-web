# Page Structure & Sections

Based on Zeron section order and rhythm.

## Header (Unchanged)
Purpose: Nav + link. Layout: Flex space-between, 60px h, sticky. Components: Logo (Inter 20px 600), Download button (navigation only, keep exact current implementation). Mobile: Same, 20px padding.

Note: Current Download button and overlay are correct. Keep them exactly as implemented. Header button is navigation only (not a CTA).

## 1. Hero
Purpose: Value prop + product visual. Layout: Center, max-w 960px, 80px v-padding. 

Components: 
- Display heading
- Lead text (max-w 54ch, single source)
- Primary button (Download {latest-release-tag})
- Secondary button (View on GitHub)
- **Product mockup** (new, see Design Tasks below)

Heading: Offline file encryption in Rust

Lead (single source): Lock any file into a standalone .mlk file before uploading it to cloud storage or a USB drive. Malaka runs on the desktop and in the terminal.

Button: Download {latest-release-tag} (fetched at build time from https://github.com/leonardobetti/malaka latest release tag, currently v0.1.0-beta.2, never hardcode)

### Design Task: Hero Product Mockup

Create a new hero product mockup modeled on Zeron's product framing style.

**Frame:**
- Native app window with realistic OS chrome (macOS style preferred)
- Dark theme matching Malaka's #08080a background
- Subtle depth with hairline borders (1px white @ 8%)
- Border radius 8-12px on window frame
- No decorative effects (beams, glows, etc.)

**Composition:**
- Show malaka-desktop GUI interface (the current simulator screens)
- Center-frame one clear use case (encrypting a file)
- Include visible filename before/after (.pdf → .mlk)
- Show passphrase input with strength indicator
- Keep UI text readable but not necessarily full size

**Light & Shadow:**
- Subtle shadow for depth: 0 4px 16px rgba(0, 0, 0, 0.3)
- No dramatic lighting or spotlights
- Flat professional rendering like Zeron
- Background consistent with page (#08080a)

**Sizes & Export:**
- Desktop hero: 1600px width @ 2x (800px displayed)
- Mobile hero: 800px width @ 2x (400px displayed)
- Format: WebP with PNG fallback
- Optimize for <200KB file size

**Which screens:**
- Use the Encrypt panel from GuiSimulator.astro
- Show filled state (file loaded, passphrase entered, ready to lock)
- Include the sample file chips above if space allows

This mockup replaces the current GuiSimulator component in the hero (GuiSimulator moves below or is removed).

## 2. Use Cases (3 cards)
Purpose: Specific scenarios. Layout: 3-col grid (1-col mobile), 32px gap. Components per card: H3, body (1-2 sentences), mono example.

Heading: Use cases

Copy:
- Card 1: Identity documents. Keep passport scans and tax returns in your existing cloud backup. Example: 2026-passport.mlk
- Card 2: Work drafts. Share sensitive contracts or board documents on a USB drive with no account required. Unlock requires the passphrase. Example: contract-draft.mlk
- Card 3: Private photos. Store family photos on a shared plan without exposing private images. Example: private-album.mlk

Cut: "When you need offline encryption" heading, "No virtual drives or kernel extensions", "The .mlk file stays unreadable until you unlock it on your computer", "Anyone with the passphrase can unlock it" (replaced with "Unlock requires the passphrase"), contrast points

## 3. Security
Purpose: Technical credibility. Layout: 2-col 5/7 split. Components: Intro + spec list (term, value, detail). Copy: 4 specs (cipher, KDF, offline proof, memory safety). Links to SPEC.md and SECURITY.md on GitHub.

Heading: Security

Note: Security content is currently duplicated in SecurityBento component and #audit section. Keep one version.

## 4. CLI
Purpose: Terminal interface. Layout: 2-col 5/7 split, below: install table. Components: Intro, demo video (keep current if exists), install commands with copy buttons.

Heading: In the terminal

Install commands (verified against malaka repo README):
1. Shell script: curl -fsSL https://raw.githubusercontent.com/leonardobetti/malaka/main/scripts/install.sh | sh
2. Homebrew: brew install --formula https://raw.githubusercontent.com/leonardobetti/malaka/main/packaging/homebrew/malaka-cli.rb
3. Source: git clone https://github.com/leonardobetti/malaka && cd malaka && mise exec -- cargo build --release --workspace

Cut: "Fast in the terminal" heading, malaka.dev references

## 5. Roadmap
Purpose: Future plans. Layout: Single col centered, max-w 1024px. Components: H2, intro, 3 feature cards.

Heading: Release 2 roadmap

Intro: The .mlk v1 header reserves modes for FIDO2 keys and mobile unlock, so files locked today stay forward-compatible.

Feature cards (cut "Auth mode 0x02/0x03 is reserved" from each, intro covers it):
1. iOS and Android apps. Run the same malaka-core Rust crate through UniFFI. Files locked on desktop unlock on mobile.
2. FIDO2 hardware keys. Unlock files with USB security keys using hmac-secret.
3. Local device PIN. Use device secure storage for PIN-based unlock.

## 6. Final CTA
Purpose: Convert. Layout: Centered, max-w 1024px, 100px v-padding. Components: Display heading, body, large button.

Heading: Download Malaka

Body: Free and open source. Ships with SHA-256 checksums.

Button: Download {latest-release-tag} (same build-time fetch as hero, currently v0.1.0-beta.2)

Cut: License prose (license appears as footer link plus at most one mention), repeated CTAs, repeated SHA-256 (kept only here)

## Footer
Purpose: Links. Layout: Flex space-between, 32px v-padding. Components: Brand, links row.

Links: GitHub | Releases | SHA256SUMS.txt | AGPL-3.0

Removed: "Built for folders" section, "Don't trust verify" section, Bento grid, repeated CTAs, security repetition. Result: 6 sections vs 7-8 current.

## Notes on Repeats

Per Aneta's review:
- "Offline" kept only in hero heading and Security spec 3
- Positioning statement kept only in content.md (not in sections)
- Download CTAs only in hero and final CTA (header button is navigation only)
- SHA-256 only in final CTA body
- License (AGPL-3.0) as footer link plus at most one prose mention
- Version never hardcoded, always fetched at build time
