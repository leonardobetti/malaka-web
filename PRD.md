# PRD — Malaka Landing Page (`malaka-web`)

- **Status:** Draft v1.0 (Ready for Implementation)
- **Owner:** Leonardo Betti
- **Target Repository:** `malaka-web` (separate from [`leonardobetti/malaka`](https://github.com/leonardobetti/malaka))
- **Deployment URL:** `https://leonardobetti.github.io/malaka/` (GitHub Pages subpath on `leonardobetti/malaka`)
- **Language:** English only
- **Product Version Referenced:** `v0.1.0-beta.1` (`AGPL-3.0-only`)

---

## 1. Executive Summary & Goal

Build a single-page landing site for **Malaka**—an open-source, offline, single-file encryption app built in Rust (`gpui-ce` native desktop GUI + `ratatui` TUI/CLI).

The page must achieve two simultaneous goals:
1. **Product Clarity (Everyday User First):** Immediately communicate digital self-defense in plain language—pick any file, lock it into one portable `.mlk` file with post-quantum-ready symmetric encryption, store it anywhere (cloud or local), and unlock it without accounts, vaults, or virtual drives.
2. **Design Engineer Showcase ("WOW" Impression):** Deliver Awwwards-level front-end craft, tactile motion, and engineering restraint—proving obsessive attention to detail while staying simple, direct, ultra-fast, and 100% zero-tracker.

### Success Criteria (v1)
- A first-time visitor understands what Malaka does and can **try locking a sample file inside the browser** within 5 seconds of landing.
- Visitors can reach the exact desktop download for their OS (or CLI installer) in **1 click** via the Download Overlay Panel.
- **Technical accuracy:** Zero misleading copy (no AES claims, no Cryptomator vault phrasing). Every cryptographic and architectural claim matches `malaka`'s `SPEC.md`, `SECURITY.md`, and `concept.md`.
- **Zero-network privacy posture:** Zero third-party runtime requests (no analytics, no external font CDNs, no runtime GitHub API calls).
- **Performance & Craft:** Lighthouse ≥ 98 Performance / 100 Best Practices / 100 SEO; initial JS payload < 30 KB gzipped; 60fps GPU-composited motion.

---

## 2. Product Truth & Messaging Pillars

All copy must stay strictly grounded in the real Malaka codebase:

| Pillar | Truthful Claim | Proof Point |
| --- | --- | --- |
| **Single-File Simplicity** | Turn any file (`alice.png`) into one portable `.mlk` file (`alice.mlk`). No vaults, no FUSE drivers, no background daemons. | Original filename & extension encrypted inside Chunk 0; original file stays untouched; auto-suffixing prevents silent overwrites. |
| **Post-Quantum Ready** | Symmetric-only encryption (`XChaCha20-Poly1305`, 256-bit key, 192-bit nonce) + memory-hard `Argon2id` (64 MiB, 3 iterations, 4 lanes). | No RSA/ECC key exchange (immune to Shor's algorithm); ~128-bit security margin under Grover's bound. |
| **Verifiably Offline** | Zero accounts, zero telemetry, zero network capability by construction. | `deny.toml` fails CI if `reqwest`, `hyper`, `ureq`, `rustls`, or HTTP crates enter the dependency graph; `#![forbid(unsafe_code)]` in core & CLI; `zeroize::Zeroizing` memory hygiene. |
| **Open Source & Auditable** | Licensed under `AGPL-3.0-only`. Don't trust blindly—inspect the code, wire spec, and threat model. | Links directly to GitHub repo, `SPEC.md`, `SECURITY.md`, and `SHA256SUMS.txt`. |
| **Honest Beta Posture** | Clearly labeled `v0.1.0-beta.1` with a concise beta notice (keep plaintext backups of irreplaceable files during beta). | Builds trust rather than hiding pre-1.0 status. |

### Explicit Non-Goals (Do Not Claim)
- Do **not** mention AES.
- Do **not** claim cloud sync, account recovery, password reset, or protection against compromised/keylogged hosts.
- Do **not** put Mobile or FIDO2 in the Hero (belongs strictly in the lower Release 2 Roadmap section).

---

## 3. Target Audience & Priority

1. **Primary (Hero & Core Flow):** Everyday privacy-conscious individuals protecting personal documents, photos, and work files before uploading to Google Drive, iCloud, Dropbox, or USB drives. **Desktop GUI (`malaka-desktop`) is the star.**
2. **Secondary (Lower Technical Sections):** Developers, security-minded users, and Design Engineers who inspect the architecture, verify `deny.toml` / `SPEC.md`, and install `malaka-cli` / `ratatui` TUI.

---

## 4. Visual Direction & Design System

Strictly extends Malaka's native desktop aesthetic (Linear + ArtsCraftLauncher utilitarian precision, dark-first):

### Color Tokens
- **Canvas:** `#0B0D11`
- **Elevated Card / Window:** `#13161D`
- **Interactive Surface:** `#1A1E28`
- **Hairline Borders:** `1px solid #252A36` (subtle hover highlight `#333A4A`)
- **Primary Accent (Radix Blue):** `#0090FF` (hover `#3B9EFF`, subtle glow `rgba(0, 144, 255, 0.16)`)
- **Semantic Status Tokens:**
  - Emerald (Strong / Verified / Unlocked): `#10B981`
  - Amber (Fair / Beta Notice): `#F59E0B`
  - Rose (Weak / Error): `#F43F5E`
- **Typography Colors:** Primary `#F3F5F8`, Secondary `#9BA3B4`, Muted `#646D80`

### Geometry, Typography & Craft Rules
- **Corner Radius:** Crisp, restrained `4px` maximum (`2px`–`4px`) on windows, cards, buttons, and inputs—no bubbly pill bloat.
- **Typography & Fluid Type Scale:** Self-hosted clean geometric/neo-grotesque sans (e.g., Inter or Geist Sans via local WOFF2 / `@fontsource`) paired with a crisp monospace (e.g., JetBrains Mono or Geist Mono) using `font-variant-numeric: tabular-nums` for byte sizes, crack-time estimates, and hex headers. All headings, display copy, and body text use **fluid CSS `clamp()` scaling** (e.g., `clamp(min, preferred-vw, max)` tokens in `@theme`) so typography scales smoothly across viewports without jarring breakpoint jumps.
- **Motion Philosophy:** Fast, mechanical, tactile—inspired by precision hardware and Linear. Exclusively GPU-composited properties (`transform`, `opacity`, `clip-path`).

---

## 5. Signature "WOW" Architecture (Unifying Variants #1, #4, #6, #7)

To avoid visual clutter while delivering all four requested signature concepts, **#1, #4, and #6 are unified into a single cohesive Hero Centerpiece**, and **#7 anchors the "How It Works" section** immediately below.

### A. Hero Centerpiece — Unified Interactive GUI Stage (#1 + #4 + #6)
1. **Spatial Precision Stage (#4):**
   - The `malaka-desktop` simulator sits centered on a subtle `1px` coordinate/dot grid canvas.
   - Restrained cursor-tracked specular `1px` border beam follows pointer proximity along the window chrome.
   - 3 tactile sample file chips sit above/beside the dropzone (`passport.pdf` · `family-photo.png` · `work-notes.docx`). Clicking or dragging a chip animates it smoothly flying into the window dropzone.
2. **Live Interactive `malaka-desktop` Simulator (#1):**
   - Pixel-faithful HTML/CSS/TS replica of the native GPUI desktop window with working **`Encrypt`**, **`Decrypt`**, and **`Inspect`** mode tabs.
   - Selecting a sample file + locking it transforms e.g. `passport.pdf` → `passport.mlk` (showing that the original `.pdf` extension is now hidden).
   - Clicking **Inspect** on the generated `.mlk` chip reads its simulated 56-byte header (`MLK\0`, `v1`, `Auth: Passphrase`, `Cipher: XChaCha20-Poly1305`, `KDF: Argon2id 64 MiB`) before any passphrase prompt.
   - Includes a subtle label: *"Interactive preview — runs locally in your browser."*
3. **Kinetic Passphrase & Lock Micro-Interactions (#6):**
   - Live passphrase input with mask/reveal toggle (`Ctrl+R` / eye icon).
   - Real-time 4-segment strength meter (Rose → Amber → Blue → Emerald) with estimated offline crack time and concise actionable hint—updating smoothly on every keystroke.
   - Clicking **Lock File** triggers a crisp Argon2id key-derivation pulse + chunk progress sweep + tactile lock completion detent, followed by Malaka's authentic **"Original file untouched"** confirmation state.

### B. Scroll-Choreographed Sticky GUI Walkthrough (#7)
- Positioned in Section 2 (**How It Works**), using **native CSS `position: sticky`** (zero scroll-jacking, natural scroll feel).
- Left column: 4 concise narrative steps:
  1. **Drop any file** — Documents, photos, archives up to 1 GiB. No vault setup.
  2. **Choose a passphrase** — Live strength feedback guides you without locking you out.
  3. **Lock to one `.mlk` file** — Original filename & extension hidden; original file left untouched.
  4. **Store or send anywhere** — Upload to any cloud or USB; inspect & unlock offline anytime.
- Right column: Sticky visual frame that smoothly transitions its state via `IntersectionObserver` / scroll progress to mirror each active step—ensuring visitors who scroll straight past the hero still experience the full GUI workflow effortlessly.
- Mobile (`< 768px`): Gracefully stacks into clean step cards with inline visual previews (no cramped sticky layout).

---

## 6. Page Structure (6-Section One-Pager)

1. **Top Navigation Bar (Sticky, Minimal)**
   - Malaka mark (`malaka.svg`) + wordmark + subtle `v0.1.0-beta.1` badge.
   - Anchor links: `How it works`, `Security`, `CLI`, `Roadmap`.
   - Right actions: GitHub icon link + compact **Download** button (opens Download Overlay).
2. **Section 1 — Hero & Interactive GUI Centerpiece**
   - Eyebrow badge: `Open Source · Offline · Post-Quantum Ready`
   - Headline: Direct, human, punchy (e.g., *"Encrypt any file. Store it anywhere."*).
   - Subheadline: One sentence explaining single-file `.mlk` digital self-defense without accounts, vaults, or cloud lock-in.
   - Primary CTA: **OS-detected Download button** (e.g., `Download for macOS` / `Linux` / `Windows`, fallback `Download Malaka`) → opens the **Download Overlay Panel**.
   - Secondary CTA: `Inspect on GitHub` (subtle ghost button).
   - Below CTAs: The **Unified Interactive GUI Stage (#1 + #4 + #6)**.
3. **Section 2 — How It Works (Sticky Walkthrough #7 + Single-File Advantage)**
   - The 4-step sticky GUI walkthrough (#7).
   - Compact 3-column contrast strip underneath: **No Vaults** (vs. multi-file cloud vaults), **No Mount Drivers** (vs. FUSE/WinFsp block volumes), **No Accounts** (100% local, zero lock-in).
4. **Section 3 — Security, Post-Quantum & Verifiably Offline**
   - Clean bento grid (sharp `4px` cards, `1px` hairlines) covering:
     - **Post-Quantum Symmetric Margin:** `XChaCha20-Poly1305` (256-bit key, 192-bit nonce) + `Argon2id` (64 MiB).
     - **Hidden Filenames & Tamper-Proof Framing:** Original name/extension encrypted in Chunk 0; 56-byte header bound as AAD; chunk index + final-bit prevent truncation/reordering.
     - **Offline by Construction:** Highlight `deny.toml` compile-time network crate ban (`reqwest`, `hyper`, `rustls` blocked in CI), `#![forbid(unsafe_code)]`, and `zeroize::Zeroizing`.
     - **Open Source (`AGPL-3.0-only`):** Direct links to `SPEC.md` and `SECURITY.md`, plus honest threat-model boundaries (no key recovery, beta notice).
5. **Section 4 — Built for the Terminal Too (Secondary CLI & TUI Section)**
   - Compact, high-craft section showcasing `malaka-cli` (`lock`, `inspect`, `unlock`) and the interactive `ratatui` TUI (can feature a crisp terminal window preview or the repo's `demo.gif` lazily loaded + copyable one-liners).
   - Explicitly secondary—cleanly separated so it never overwhelms everyday GUI users.
6. **Section 5 — Roadmap / Pipeline (Release 2 Teaser)**
   - Concise 3-item pipeline card row showing what's already reserved in `.mlk` v1 for **Release 2**:
     - **Mobile Apps (iOS & Android):** Cross-device lock/unlock powered by the same Rust `malaka-core` via UniFFI + Expo / React Native.
     - **FIDO2 Hardware Keys (`hmac-secret`):** Header `auth_mode 0x02` already reserved in `.mlk` v1.
     - **PIN Authentication:** Header `auth_mode 0x03` already reserved for fast mobile/local workflows.
7. **Section 6 — Final CTA & Open Source Footer**
   - Clean closing CTA to open the Download Overlay Panel.
   - Footer: `AGPL-3.0-only` license, `v0.1.0-beta.1` beta disclaimer, links to GitHub Repo, Releases, `SPEC.md`, `SECURITY.md`, and a subtle *"Zero trackers · Zero third-party requests"* badge.

---

## 7. Download Overlay Panel Specification

Triggered by any primary **Download** CTA on the page. Implemented as a native HTML `<dialog>` element with smooth entrance/exit transitions, `::backdrop` blur, `Esc` dismissal, click-outside dismissal, and focus restoration.

### Features
- **OS Auto-Detection:** Lightweight client-side `navigator.userAgentData` / `navigator.userAgent` detection pre-selects the visitor's platform tab (macOS, Linux, or Windows), while allowing manual switching.
- **Platform Tabs:**
  1. **macOS:** Direct download buttons for **Apple Silicon (`aarch64`)** and **Intel (`x86_64`)** `.app.tar.gz` desktop bundles.
  2. **Linux:** Direct download button for **`x86_64.AppImage`** + 3-line `chmod +x` & checksum snippet.
  3. **Windows:** Direct download button for **`x86_64-pc-windows-msvc.zip`**.
  4. **CLI / Script:** Copyable one-liners for:
     - Shell installer (`curl -fsSL .../install.sh | sh` and `--with-desktop` flag)
     - Homebrew (`brew install ...`)
     - Build from source (`mise install && mise exec -- cargo build --release --workspace`)
- **Integrity & Honesty Strip (Footer of Overlay):**
  - Direct link to `SHA256SUMS.txt` on the GitHub Release.
  - Compact beta notice (`v0.1.0-beta.1` — keep verified plaintext copies of irreplaceable data during beta).
- **Single Source of Truth Config:**
  - All release version strings and GitHub Release asset URLs live in `src/config/release.ts` (zero runtime API fetches; trivial 1-line bump per release).

---

## 8. Technical Architecture & Constraints

- **Framework:** **Astro** (latest stable, `output: 'static'`).
- **Package Manager:** **Bun** (`bun install`, `bun run dev`, `bun run build`).
- **Styling:** **Tailwind CSS v4** (`@tailwindcss/vite`) with design tokens mapped in `@theme`.
- **Interactivity & Motion:** **Ultra-lean — Zero React/Preact.** Vanilla TypeScript modules (or lightweight native Web Components) + modern CSS + `motion` (vanilla JS `motion` package, tree-shaken) for spring micro-interactions and scroll triggers.
- **GitHub Pages Subpath Config:**
  - `astro.config.mjs`: `site: 'https://leonardobetti.github.io'`, `base: '/malaka'`.
  - All internal asset paths and links must respect `import.meta.env.BASE_URL`.
- **Assets:**
  - Reuse vector icon `malaka.svg` and favicon assets from `/home/leonardobetti/code/malaka/assets/icons/`.
  - Self-host all fonts (WOFF2 subsetted or `@fontsource-variable/*`).
- **Privacy Guarantee:**
  - Strictly **0 external network requests** on page load (verified via DevTools Network tab).
  - No Google Fonts, no analytics scripts, no third-party CDNs, no runtime GitHub API calls.
- **Deployment (serving at `/malaka` from `malaka-web`):**
  - GitHub Pages maps `https://leonardobetti.github.io/<repo>/` to the repository name. To serve at `/malaka` while keeping `malaka-web` separate, `.github/workflows/deploy.yml` builds `dist/` with Bun and pushes it to the `gh-pages` branch of `leonardobetti/malaka` (using a scoped deploy key or PAT), with GitHub Pages enabled on `leonardobetti/malaka` from `gh-pages`. *(Alternative: host inside a `/web` subfolder of `leonardobetti/malaka` for zero cross-repo tokens.)*

---

## 9. Responsive & Quality Bar

- **Responsive Breakpoints:**
  - Desktop (`>= 1024px`): Full spatial stage, cursor border beam, sticky 2-column walkthrough.
  - Tablet (`768px–1023px`): Adjusted grid spacing, touch-friendly sample chips.
  - Mobile (`< 768px`): Stacked walkthrough cards, touch-optimized simulator controls, full-width Download Overlay sheet.
- **Verification Checklist Before Launch:**
  - `bun run build` and `astro check` pass with 0 errors.
  - All GitHub Release asset links in `src/config/release.ts` match published release filenames.
  - DevTools Network tab confirms **0 third-party requests** and `< 30 KB` gzipped JS.
  - Fluid `clamp()` typography verified cleanly across mobile (`375px`), tablet (`768px`), and desktop (`1440px+`) viewports.
  - Tested on Chromium & Firefox across desktop and mobile viewports.
