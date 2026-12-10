# AGENTS.md — `ui-reverse` Project Instructions

> **Priority Rule**: When working in this repository, project-local skills and rules in this file take precedence over generic platform templates whenever they conflict.

---

## 1. Mandatory Skill Routing

Whenever the user provides a reference URL, asks to reverse-engineer a website, or requests creating/rebuilding a divergent site under `sites/<slug>/`:

1. **MUST read and follow `/.agents/skills/premium-ui-reverse/SKILL.md`** first (and load its `references/03-dissection.md`, `references/04-recreation.md`, and `references/05-implementation.md` as required).
2. **Do NOT substitute generic `frontend-design` SaaS/B2B layout rules** over the reference site's authentic visual grammar. Specifically:
   - Never collapse a reference site's unique top bar, oversized display scale, centered atmospheric hero, scroll/parallax motion, blur/pastel layering, or interaction patterns into a uniform 3-zone header + split hero + `01/02/03` list + bottom contact form template.
   - Follow `premium-ui-reverse`'s core rule (**Product = Content Carrier**): **Preserve** the reference site's UX/UI Information Architecture, Hero geometry, container boundary rules (borderless vs. carded), type scale ratios, and 3–6 Signature Design Point Regions; **Adapt** only domain semantic mappings & responsive/reduced-motion fallbacks; **Replace** industry, brand, copy, imagery, and palette completely. Silent loss or generic template collapse is a failure.

---

## 2. Repository Architecture

- **Hub Application (`src/`)**: React + Vite + Tailwind v4 curation index.
  - Design system tokens & 3 visual themes (`atelier`, `swiss`, `botanical` × Light/Dark) live in `src/styles/tokens.css` and `src/styles/themes/*.css`.
  - Site catalog index lives in `src/data/sites.json`, mapped to the 4 gallery genres via `CATEGORY_MAP` in `src/App.tsx`.
- **Isolated Divergent Sites (`sites/<slug>/`)**: Each recreation is 100% physically isolated with 5 files:
  - `index.html`, `tokens.css`, `styles.css`, `main.js`, and `analysis-report.md` (Chinese report + checklist).
  - Vite multi-entry build (`vite.config.ts`) auto-discovers every `sites/<slug>/index.html`.
  - Multi-variant divergence rule: Same-source recreations sit as sibling directories (`<prefix>-<variant>/`) sharing identical `referenceUrl` in `src/data/sites.json` with `variantLabel` / `variantLabelEn`.
- **Reusable Design Points (`design-points/<point-slug>/index.html` + `src/data/design-points.json`)**: For new sites, extract 3–6 reusable regional UX/UI design points as interactive standalone region demos (auto-discovered by `vite.config.ts`) and register them in `src/data/design-points.json` linked by `sourceSiteSlug`.
- **Assets (`src/assets/images/`)**: All images must live locally under `/src/assets/images/` (no fragile external URLs) with `referrerpolicy="no-referrer"` and `onerror` fallback.
- **Documentation (`docs/`)**: Read `/docs/README.md` for architecture decisions, multi-variant rules, SOP, site catalog, and design system specs.

---

## 3. Verification Commands

Before completing any site or hub change:

```bash
node --check sites/<slug>/main.js
npm run lint
npm run build
```
