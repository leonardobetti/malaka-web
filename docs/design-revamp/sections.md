# Page Structure & Sections

Based on Zeron section order and rhythm.

## Header (Unchanged)
Purpose: Nav + CTA. Layout: Flex space-between, 60px h, sticky. Components: Logo (Inter 20px 600), Download button (keep exact current implementation). Mobile: Same, 20px padding.

Note: Current Download button and overlay are correct. Keep them exactly as implemented.

## 1. Hero
Purpose: Value prop + product visual. Layout: Center, max-w 960px, 80px v-padding. 

Components: 
- Display heading
- Lead text (max-w 54ch)
- Primary button
- **Product mockup** (new, see Design Tasks below)

Copy: "Offline file encryption in Rust. Lock any file into a .mlk file on your computer before uploading to cloud."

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

## 2. Use Cases (3 cards, Approved)
Purpose: Specific scenarios. Layout: 3-col grid (1-col mobile), 32px gap. Components per card: H3, body (2-3 sentences), mono example.

Copy (approved by Leonardo):
- Card 1: Identity documents. Keep passport scans and tax returns in your existing cloud backup. The .mlk file stays unreadable until you unlock it on your computer. Example: 2026-passport.mlk
- Card 2: Work drafts. Share sensitive contracts or board documents on a USB drive with no account required. Anyone with the passphrase can unlock it. Example: contract-draft.mlk
- Card 3: Private photos. Store family photos on a shared plan without exposing private images. No virtual drives or kernel extensions. Example: private-album.mlk

## 3. Security
Purpose: Technical credibility. Layout: 2-col 5/7 split. Components: Intro + spec list (term, value, detail). Copy: Verifiable security, 4 specs (cipher, KDF, offline proof, memory safety). Links to SPEC.md and SECURITY.md on GitHub.

## 4. CLI
Purpose: Terminal interface. Layout: 2-col 5/7 split, below: install table. Components: Intro, demo video (keep current if exists), install commands with copy buttons. Copy: "Fast in the terminal" + 3 install methods.

## 5. Roadmap
Purpose: Future plans. Layout: Single col centered, max-w 1024px. Components: H2, intro, 3 feature cards. Copy: Release 2 roadmap, iOS/Android, FIDO2, local PIN.

## 6. Final CTA
Purpose: Convert. Layout: Centered, max-w 1024px, 100px v-padding. Components: Display heading, body, large button (use same Download implementation as header). Copy: "Download Malaka" + AGPL-3.0 license note.

## Footer
Purpose: Links. Layout: Flex space-between, 32px v-padding. Components: Brand, links row. Copy: GitHub | Releases | SHA256SUMS.txt | AGPL-3.0

Removed: "Built for folders" section, "Don't trust verify" section, Bento grid, repeated CTAs, security repetition. Result: 6 sections vs 7-8 current.
