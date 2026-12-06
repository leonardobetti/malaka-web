# Page Structure & Sections

Based on Zeron section order and Zen rhythm.

## Header
Purpose: Nav + CTA. Layout: Flex space-between, 60px h, sticky. Components: Logo (Inter 20px 600), Download button (pill, accent). Mobile: Same, 20px padding.

## 1. Hero
Purpose: Value prop. Layout: Center, max-w 960px, 80px v-padding. Components: Display heading, lead text (max-w 54ch), primary button. Copy: "Offline file encryption in Rust. Lock any file into a .mlk file on your computer before uploading to cloud."

## 2. Use Cases (3 cards)
Purpose: Specific scenarios. Layout: 3-col grid (1-col mobile), 32px gap. Components per card: H3, body (2-3 sentences), mono example. Copy: Identity documents, Work drafts, Private photos.

## 3. Security
Purpose: Technical credibility. Layout: 2-col 5/7 split. Components: Intro + spec list (term, value, detail). Copy: Verifiable security, 4 specs (cipher, KDF, offline proof, memory safety).

## 4. CLI
Purpose: Terminal interface. Layout: 2-col 5/7 split, below: install table. Components: Intro, demo, install commands with copy buttons. Copy: "Fast in the terminal" + 3 install methods.

## 5. Roadmap
Purpose: Future plans. Layout: Single col centered, max-w 1024px. Components: H2, intro, 3 feature cards. Copy: Release 2 roadmap, iOS/Android, FIDO2, local PIN.

## 6. Final CTA
Purpose: Convert. Layout: Centered, max-w 1024px, 100px v-padding. Components: Display heading, body, large button. Copy: "Download Malaka" + license note.

## Footer
Purpose: Links. Layout: Flex space-between, 32px v-padding. Components: Brand, links row. Copy: GitHub | Releases | SHA256SUMS.txt | MIT-0

Removed: "Built for folders" section, "Don't trust verify" section, Bento grid, repeated CTAs, security repetition. Result: 6 sections vs 7-8 current.
