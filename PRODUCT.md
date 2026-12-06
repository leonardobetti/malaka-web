# PRODUCT.md — Malaka

## What Malaka Is

Malaka is an open-source (`AGPL-3.0-only`), offline, single-file encryption tool written in Rust. It locks any file into a standalone `.mlk` container on your computer before you upload it to cloud storage or a USB drive.

## Interfaces

- **malaka-desktop:** Native GPU-rendered desktop app built with Rust and GPUI (`gpui-ce`) for macOS (Apple Silicon and Intel), Linux (AppImage), and Windows.
- **malaka-cli:** Terminal interface built with Rust and Ratatui offering full keyboard navigation plus `lock`, `inspect`, and `unlock` subcommands.

## Cryptographic Truth

- **Cipher:** `XChaCha20-Poly1305` (256-bit key, 192-bit random nonce, 64 KiB authenticated chunks). Symmetric-only design avoids RSA/ECC and preserves a 128-bit post-quantum margin against Grover search.
- **KDF:** `Argon2id` v1.3 (64 MiB RAM, 3 iterations, 4 lanes, fresh 16-byte random salt per file).
- **Wire format:** 56-byte header bound as AEAD AAD; original filename and extension encrypted inside Chunk 0.
- **Offline guarantee:** `deny.toml` blocks `reqwest`, `hyper`, `ureq`, `rustls`, and `native-tls` in CI; `#![forbid(unsafe_code)]`; `zeroize::Zeroizing` buffers zero RAM on drop.

## Explicit Boundaries (Never Claim Otherwise)

- Never mention AES.
- No key recovery: forgetting the passphrase means the file cannot be decrypted.
- Not endpoint protection: does not defend against malware or keyloggers already on the device.
- Beta release (`src/config/release.ts` is the single source of truth for version and asset URLs).
- Mobile apps (iOS/Android via UniFFI), FIDO2 (`auth_mode 0x02`), and local PIN (`auth_mode 0x03`) belong strictly to the Release 2 roadmap.
