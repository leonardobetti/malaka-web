# Design Revamp Documentation

**Goal:** Transform malaka-web from a playful, verbose landing page into a sober, restrained, professional product site modeled on https://zeron.sh/ and https://linear.app/.

## References

**Primary reference:** https://zeron.sh/
- Layout, rhythm, type scale, tone of voice
- Section structure and content density
- Overall polish and design-engineering quality

**Secondary reference:** https://linear.app/
- Professional restraint and polish
- High-quality finish

## Principles

1. **Restraint over decoration.** No playful language, no unnecessary elements, no bright colors.
2. **Clarity over cleverness.** Direct, factual copy. Short sentences. Technical precision.
3. **Density without crowding.** High information density, generous white space, clear hierarchy.
4. **Professional throughout.** Sober tone, serious product, no marketing fluff.
5. **Function over form.** Every element serves a purpose. Nothing decorative.
6. **Speed and performance.** Lightweight, fast loading, minimal motion.

## What Changed

**Removed:**
- Playful naming (monolith-*, band-*, etc.)
- Repeated information across sections
- Overly long explanations
- Bright orange accent (#FF4D00)
- Decorative elements and unnecessary styling

**Added:**
- Professional design system with restrained palette
- Fluid typography with clamp()
- Shorter, more direct copy
- Clear, single-purpose sections
- Technical precision where it matters

## Current Issues with the Site

1. **Too playful:** Class names like `monolith-*`, `band-chalk`, decorative beam effects
2. **Repeated information:** Security specs appear in multiple sections
3. **Too long:** Could be 40-50% shorter without losing information
4. **Overly decorative:** Bright orange, specular beams, too many visual effects
5. **Verbose copy:** Many paragraphs could be cut to single sentences

## How to Use These Docs

**For marketing review:**
- Read `content.md` for the new copy and positioning
- Review `sections.md` for structure changes

**For implementation:**
- Start with `standards.md` for design tokens
- Read `sections.md` for layout requirements
- Follow `guidance.md` for coding standards
- Reference `handoff.md` for the implementation plan

**For final review:**
- Check `handoff.md` for open questions that need Leonardo's input
- Review the complete spec against Zeron.sh for alignment

## Stack

- **Framework:** Astro (unchanged)
- **Styling:** Tailwind CSS (unchanged)
- **Typography:** Fluid with clamp() (new requirement)
- **Fonts:** See `standards.md` for proposed changes

## Timeline

This is a **documentation-only** phase. No code changes in this PR. Implementation will follow after review and approval.
