# Content & Copy

Rewritten for Zeron tone: sober, technical, direct. 40-50% shorter.

## Hero
Heading: Offline file encryption in Rust
Lead: Lock any file into a standalone .mlk file on your computer before uploading to cloud storage or USB drives. Malaka runs offline on desktop and in the terminal.
Buttons: Download Malaka (primary, use current implementation) | View on GitHub (ghost)
Cut: "Protect your data", "simple tool for digital self-defense", multiple CTAs

## Use Cases (Approved)
Heading: When you need offline encryption

Card 1: Identity documents. Keep passport scans and tax returns in your existing cloud backup. The .mlk file stays unreadable until you unlock it on your computer. Example: 2026-passport.mlk

Card 2: Work drafts. Share sensitive contracts or board documents on a USB drive with no account required. Anyone with the passphrase can unlock it. Example: contract-draft.mlk

Card 3: Private photos. Store family photos on a shared plan without exposing private images. No virtual drives or kernel extensions. Example: private-album.mlk

Cut: "No separate cloud vault" contrast points, "No FUSE drivers" negatives, repeated "ordinary folders" messaging

## Security
Heading: Verifiable security
Intro: Malaka documents every cipher, chunk size, and offline rule in SPEC.md and SECURITY.md. The Rust compiler and CI enforce them.

Spec 1: Authenticated cipher: XChaCha20-Poly1305. 256-bit key with 192-bit nonce. Each 64 KiB chunk includes a Poly1305 tag.
Spec 2: Key derivation: Argon2id, 64 MiB. Derives a file-specific key from a random 16-byte salt. The 64 MiB memory cost slows offline guessing.
Spec 3: Offline proof: deny.toml network ban. CI fails the build if reqwest, hyper, ureq, rustls, or native-tls enter the dependency graph.
Spec 4: Memory safety: #![forbid(unsafe_code)]. Core and CLI crates forbid unsafe Rust. Keys live in zeroize::Zeroizing buffers that zero RAM on drop.

Links: Read SPEC.md | Read SECURITY.md

Boundaries box: What Malaka does not do: No key recovery. Not endpoint protection. Beta release (keep verified backups).

Cut: "Don't trust, verify" section, "Post-quantum ready" duplication, repeated Argon2id mentions, long threat model explanations

## CLI
Heading: Fast in the terminal
Body: malaka-cli runs in your shell with no desktop window. It uses Ratatui for keyboard navigation and the same malaka-core library as the desktop app.

Install commands:
Row 1: Shell script for Linux and macOS, SHA-256 verified. Command: curl -fsSL https://malaka.dev/install.sh | sh
Row 2: Homebrew formula. Command: brew install malaka-cli
Row 3: Build from source with Cargo. Command: git clone https://github.com/leonardobetti/malaka && cd malaka && cargo build --release

Cut: "Faster in the terminal", long Ratatui explanations, detailed subcommand docs

## Roadmap
Heading: Release 2 roadmap
Intro: The .mlk v1 header reserves modes for FIDO2 keys and mobile unlock, so files locked today stay forward-compatible.

Feature 1: iOS and Android apps. Run the same malaka-core Rust crate through UniFFI. Files locked on desktop unlock on mobile.
Feature 2: FIDO2 hardware keys. Unlock files with USB security keys using hmac-secret. Auth mode 0x02 is reserved in the header.
Feature 3: Local device PIN. Use device secure storage for PIN-based unlock. Auth mode 0x03 is reserved.

Cut: "What comes next" verbosity, technical UniFFI details, repeated byte 5 header explanations, timeline speculation

## Final CTA
Heading: Download Malaka
Body: Free and open source under AGPL-3.0. Ships with SHA-256 checksums.
Button: Download v0.1.0 (use current Download button implementation)

Cut: "Ready when you are", long open source paragraph, multiple CTAs, repeated license info

## Footer
Brand: Malaka
Links: GitHub | Releases | SHA256SUMS.txt | AGPL-3.0

Cut: Repeated branding, unnecessary sections, social links, copyright notice

Overall: 40-50% word reduction. Tone: technical precision, no marketing fluff, no exclamation marks, professional restraint. Information architecture: each section single purpose, no repetition, no redundant CTAs.
