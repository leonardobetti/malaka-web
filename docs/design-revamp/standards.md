# Design Standards

Extracted from zeron.sh and linear.app via extract-taste skill.

## Typography
Inter Variable (sans), JetBrains Mono (mono). Remove Bricolage Grotesque.

Fluid scale (375-1440px):
- Display: clamp(2.25rem, 1.25rem + 4vw, 4rem); lh 1.0; ls -0.025em; fw 510
- H1: clamp(1.875rem, 1rem + 3.5vw, 3rem); 1.05; -0.022em; 510
- H2: clamp(1.5rem, 0.875rem + 2.5vw, 2.375rem); 1.18; -0.02em; 510
- Body: clamp(0.9375rem, 0.875rem + 0.25vw, 1rem); 1.60; 0; 400

## Colors
Dark theme: #08080a bg, #0e0e10 surface, #ededef text, rgba(255,255,255,0.08) borders, #6b7bd2 accent

## Layout
8px spacing base, 1280px max-width, 4-6px radii (sm preferred), 100-120ms transitions

Full CSS variables and Tailwind config in taste/zeron/index.html and taste/linear/index.html
