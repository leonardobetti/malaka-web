# Content & Copy

Rewritten for Zeron tone: sober, technical, direct. 40-50% shorter.

## Positioning Statement

Offline file encryption in Rust. Lock any file into a standalone .mlk file before uploading it to cloud storage or a USB drive. Malaka runs on the desktop and in the terminal.

(This statement appears only here in docs. Hero uses the lead version below.)

## Hero
Heading: Offline file encryption in Rust
Lead (single source): Lock any file into a standalone .mlk file before uploading it to cloud storage or a USB drive. Malaka runs on the desktop and in the terminal.
Buttons: Download {latest-release-tag} (primary) | View on GitHub (ghost)
Cut: "Protect your data", "simple tool for digital self-defense", multiple CTAs, header Download CTA (header is navigation only)

Note: Version tag fetched at build time from https://github.com/leonardobetti/malaka latest release (currently v0.1.0-beta.2). Never hardcode.

## Use Cases
Heading: Use cases

Card 1: Identity documents. Keep passport scans and tax returns in your existing cloud backup. Example: 2026-passport.mlk

Card 2: Work drafts. Share sensitive contracts or board documents on a USB drive with no account required. Unlock requires the passphrase. Example: contract-draft.mlk

Card 3: Private photos. Store family photos on a shared plan without exposing private images. Example: private-album.mlk

Cut: "When you need offline encryption" heading, "No separate cloud vault" contrast points, "No virtual drives or kernel extensions", "The .mlk file stays unreadable until you unlock it on your computer", "Anyone with the passphrase can unlock it" (replaced with "Unlock requires the passphrase"), repeated negatives

## Security
Heading: Security
Intro: Malaka documents every cipher, chunk size, and rule in SPEC.md and SECURITY.md. The Rust compiler and CI enforce them.

Spec 1: Authenticated cipher: XChaCha20-Poly1305. 256-bit key with 192-bit nonce. Each 64 KiB chunk includes a Poly1305 tag.
Spec 2: Key derivation: Argon2id, 64 MiB. Derives a file-specific key from a random 16-byte salt. The 64 MiB memory cost slows guessing.
Spec 3: Offline proof: deny.toml network ban. CI fails the build if reqwest, hyper, ureq, rustls, or native-tls enter the dependency graph.
Spec 4: Memory safety: #![forbid(unsafe_code)]. Core and CLI crates forbid unsafe Rust. Keys live in zeroize::Zeroizing buffers that zero RAM on drop.

Links: Read SPEC.md | Read SECURITY.md

Boundaries box: What Malaka does not do: No key recovery. Not endpoint protection. Beta release (keep verified backups).

Cut: "Verifiable security" heading (now "Security"), "Don't trust, verify" section, "Post-quantum ready" duplication, repeated Argon2id mentions, long threat model explanations, repeated "offline" (kept only in hero heading and spec 3)

## CLI
Heading: In the terminal
Body: malaka-cli runs in your shell with no desktop window. It uses Ratatui for keyboard navigation and the same malaka-core library as the desktop app.

Install commands (verified against malaka repo README):
Row 1: Shell script for Linux and macOS, SHA-256 verified. Command: curl -fsSL https://raw.githubusercontent.com/leonardobetti/malaka/main/scripts/install.sh | sh
Row 2: Homebrew formula. Command: brew install --formula https://raw.githubusercontent.com/leonardobetti/malaka/main/packaging/homebrew/malaka-cli.rb
Row 3: Build from source with mise and Cargo. Command: git clone https://github.com/leonardobetti/malaka && cd malaka && mise exec -- cargo build --release --workspace

Cut: "Fast in the terminal" heading (now "In the terminal"), long Ratatui explanations, detailed subcommand docs, malaka.dev references

## Roadmap
Heading: Release 2 roadmap
Intro: The .mlk v1 header reserves modes for FIDO2 keys and mobile unlock, so files locked today stay forward-compatible.

Feature 1: iOS and Android apps. Run the same malaka-core Rust crate through UniFFI. Files locked on desktop unlock on mobile.
Feature 2: FIDO2 hardware keys. Unlock files with USB security keys using hmac-secret.
Feature 3: Local device PIN. Use device secure storage for PIN-based unlock.

Cut: "What comes next" verbosity, technical UniFFI details, repeated byte 5 header explanations ("Auth mode 0x02/0x03 is reserved" dropped from cards, intro covers forward compatibility), timeline speculation

## Final CTA
Heading: Download Malaka
Body: Free and open source. Ships with SHA-256 checksums.
Button: Download {latest-release-tag}

Cut: "Ready when you are", long open source paragraph, multiple CTAs, repeated license info (license appears as footer link plus at most one mention), repeated SHA-256 (kept only here)

Note: Version tag fetched at build time (same as hero).

## Footer
Brand: Malaka
Links: GitHub | Releases | SHA256SUMS.txt | AGPL-3.0

Cut: Repeated branding, unnecessary sections, social links, copyright notice, repeated license prose (kept as link)

Overall: 40-50% word reduction. Tone: technical precision, no marketing fluff, no exclamation marks, professional restraint. Information architecture: each section single purpose, no repetition, no redundant CTAs. Download buttons only in hero and final CTA (header button is navigation only, component unchanged).
