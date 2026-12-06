---
name: malaka-ui
description: Project-specific UI, copy, and performance guardrails for malaka-web. Use before editing any page, component, or style in this repository.
---

# Malaka UI Guardrails

Read `DESIGN.md`, `PRODUCT.md`, and `design/tokens.json` before modifying UI in `malaka-web`.

## Non-Negotiable Rules

1. **Zero React islands, zero external requests.** Use Astro components, Tailwind CSS v4, and lean Vanilla TypeScript. Never add Google Fonts, external CDNs, or analytics scripts.
2. **Respect the v2 palette and typography.** Ground `#08080a`, surface `#0e0e10`, elevated `#141418`, hairlines `rgba(255,255,255,0.08)`, primary white buttons (`#ffffff` / `#08080a`), technical yellow (`#eab308`) strictly for monospace labels/values. Fonts are Latin-only `Inter Variable` + `Geist Mono Variable`.
3. **No decorative slop.** No eyebrows/kickers above headings, no gradient text, no neon glows, no exclamation-mark marketing hype. Follow `/unslop`: short active-voice sentences, sentence-case headings, straight quotes.
4. **Product truth only.** Never mention AES. Keep `src/config/release.ts` as the single source of truth for version, license, and GitHub Release URLs.
5. **Verify before shipping.** Always run `bun run build` and `bun run check:budget` to confirm HTML+CSS gzip `< 25 KB`, JS gzip `< 10 KB`, and zero external runtime URLs.
