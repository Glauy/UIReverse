---
name: premium-ui-reverse
description: Reverse-engineer high-end UI/UX websites by extracting their UX/UI information architecture, composition grammar, and reusable signature design-point regions (设计点), then build an original diverged product in an isomorphic adjacent vertical or distinct sub-domain that serves as a natural content carrier for that experience DNA. Supports Quick mode and Workspace mode.
---

# Premium UI Reverse-Engineering & Soulful Recreation

## Core Principle (The Painter Analogy)

> Like a painter studying a masterwork: copying brushstrokes only mimics the surface; true mastery captures the **composition, light-and-shadow proportions, spatial rhythm, and brushstroke energy**, then paints an original new subject that fits that exact visual grammar.

**The diverged product is an authentic, natural content carrier for the reference site's UX/UI, Information Architecture (IA), and visual grammar.**  
Never destroy the reference site's winning Hero geometry, borderless vs. carded discipline, typographic scale ratios, or section pairing just to look "different"—and equally, **never jump to an absurdly distant unrelated industry that breaks form–content harmony**. Divergence is mandatory (never clone or translate the original brand), yet the new product should sit within an **isomorphic adjacent domain or distinct vertical niche (1–2 degrees of separation)** where the original UX mechanics feel native rather than forced.

## Two Modes

| Mode | Use when | Workspace | Output |
|------|----------|-----------|--------|
| **Quick** | One URL, one-off chat or standalone directory output | None (unless project/user asks for design-point demos) | Chinese report + product + split code (plus standalone region demos if requested) |
| **Workspace** | Multiple sites/runs, model comparison, resume, reusable template & design-point library | `.ui-reverse/` | Site/run tree + report + product + template card + **Design Point cards (`demo/index.html`)** + evidence |

Default for a single URL in chat: **Quick mode**. Do not create `.ui-reverse/` unless the user asks for a workspace or `.ui-reverse/` already exists and they want to continue it.

- **Quick mode**: one reference → one fresh run → report + product + code. No `.ui-reverse/`, no `index.json`.
- **Workspace mode**: one site → many independent runs. Each run re-analyzes and may produce a different report and product. Template cards are keyed by run; **Design Point cards (设计点)** capture reusable regional UX/UI mechanics with live interactive demos (`demo/index.html`) across runs.

## Hard Rules

- **Product = Natural Carrier (Zero Zone-1 Clone & Zero Zone-3 Distortion)**: Divergence is mandatory (never translate the reference into the *same* industry under a Chinese brand—e.g. longevity clinic → Chinese longevity clinic, mountain cabins → mountain cabins, or bespoke kitchen studio → bespoke kitchen studio is **Zone-1 FORBIDDEN**), while **preserving** the reference's IA skeleton, header/footer topology, Hero geometry, color polarity, container discipline, type scale contrast, and overall region pairing. Shift **1–2 industry degrees into a fresh adjacent domain** where *every* physical mechanic and recurring metric (e.g. biological survival/care cadence, daylight measurement, weekly bulk bag logistics, pet/child safety) transfers natively without forcing biological/subscription metaphors onto inanimate or one-off objects.
- **Anti-Convergence, Live DOM Proof & Multi-URL Differentiation (反趋同、实测原站DOM与防套壳)**: Never guess layout from memory or collapse distinct Framer/Webflow sites into a uniform "dark-scrim rounded photo hero + left H1 + floating corner cards" template. Always inspect the live HTML/CSS of each reference site to lock its true Hero container mode (solid colored box vs. daylight top-rounded photo vs. centered paper stack), header height/tier count, and brand palette; when analyzing multiple URLs in one batch, verify that their **Hero archetypes, surface tints, accent hues, photography lighting, and target industries** remain sharply distinct side-by-side.
- **Capture Reusable Design Points (设计点区域) First**: A compelling site is powered by its overall composition plus 3–6 distinct **Design Point Regions** (complete reusable regional blocks—not vague adjectives and not generic boilerplate). Extract and verify each Design Point before/during full-page assembly so the final product naturally converges toward them.
- **Silent Loss or Template Regression Is Failure**: Never collapse a Centered Hero into a Split Hero, never wrap a Solid Colored Hero Container inside a generic dark-overlay full-bleed photo, never omit signature bottom wordmarks or dashed guarantee seals, never flip Light/Dark canvas polarity, never inject unrequested pill badges (`kicker pills`), and never wrap borderless editorial blocks into bordered rounded cards.
- **Respect the Reference's Genre**: Playful collage and quiet luxury can both be high quality; calibrate contrast, density, and motion amplitude strictly to the reference's genre.
- **Fresh Run Discipline**: In Workspace mode, never reuse another run's report, signature design points, product, or build.
- **Split Output Files**: `index.html` + `styles.css` + `main.js` (+ optional `tokens.css`). Monolithic single-file HTML is forbidden.
- **Bilingual & Chinese Reporting**: Analysis report is written in **Chinese**. Product copy supports **Chinese and English** cleanly (without cluttering a minimal reference header).
- **No Unsolicited Boilerplate**: Do not add generic modal / FAQ / scroll-progress chrome unless the reference or product genuinely needs it.
- **Write to Disk**: If an observation, decision, or artifact is not written to the output or workspace, it did not happen.

## Process at a Glance

| Phase | What | Quick mode | Workspace mode |
|-------|------|------------|----------------|
| 0 | Product & content context | Report section | `work/01-product-context.md` |
| 1 | 8-dimension UX/UI dissection | Report section | `work/02-eight-dimensions.md` |
| 1.2 | **IA, Hero, header/footer & container grammar lock** | Report section | `work/02b-ia-grammar.md` |
| 1.5 | **Design Point (设计点区域) inventory** | Report section | `work/03-experience-inventory.md` |
| 2 | Decision principles + 3–6 Design Points preservation contract | Report section | `work/04-principles.md`, `work/05-signature-moments.md` |
| 3 | New product carrier, content role mapping, region translation | Report section | `product/product.md`, `work/06-07` |
| 4 | Design tokens (relational scale & motion) | Report + optional `tokens.css` | `product/design/tokens.json`, `tokens.css` |
| 5 | **Design Points live demos (workspace or host catalog) → Split full-page build** | Chat or directory | `library/design-points/*/demo/` + `product/build/` |
| 6 | Chinese report + parity validation | Inline / `analysis-report.md` | `analysis/report.md`, `product/evidence/`, template & design-point cards |

## Read on Demand

| Situation | Read |
|-----------|------|
| Choose mode, output location, promotion to workspace | `references/01-modes.md` |
| Workspace mode: site/run tree, status, resume, commands | `references/02-workspace.md` |
| Phase 0–2: context, 8 dimensions, IA/container grammar, Design Points inventory | `references/03-dissection.md` |
| Phase 3–4: divergence boundary (Preserve/Adapt/Replace), product carrier, tokens | `references/04-recreation.md` |
| Phase 5–6: implementation, i18n, delivery, parity validation checklist | `references/05-implementation.md` |
| Template cards, Design Point cards + live region demos, library indexing | `references/06-library.md` |

If the chat has no file access, use the condensed playbook below and ignore the reference paths. Otherwise, load `03`, `04`, and `05` in Quick mode; load `02` and `06` as well for Workspace mode or Design Point library work.

## Quick Mode Playbook (Self-Contained)

1. **Context**: site type, audience, business goal, content roles, conversion path, trust devices, tone.
2. **Dissect 8 dimensions + IA/Container Grammar**: information weight, spatial rhythm, contrast precision, component states, motion/time, content-interface fit, consistency/breaks, brand/emotion — PLUS lock **Section Cadence Map (`S1..Sn`), Header/Footer topology, Hero geometry, color polarity, borderless vs. carded discipline, card slot budget, and display-to-body scale ratio**.
3. **Inventory Reusable Design Points (设计点区域)**: extract 3–6 region-level UX/UI design points and their overall pairing (trigger, geometry, visual grammar, feedback, timing/easing).
4. **Extract 5–8 decision principles** (logic, not raw hex/px values) and bind the **Preservation Contract** for IA + every Design Point.
5. **Define a new product carrier** in an **isomorphic adjacent vertical or specific niche** that shares the reference's UX mechanics, emotional lightness, and commercial logic (avoiding both lazy translation clones AND forced far-field jumps into unrelated industrial tropes); map content roles; translate every Design Point Region faithfully.
6. **Tokens**: color (preserving surface polarity), relational typography scale, spacing, radius, shadow, motion, interaction.
7. **Build**: verify/build the Design Point regions first (or into the host repo's `design-points/` catalog when present), then assemble split `index.html` / `styles.css` / `main.js` (+ optional `tokens.css`) with bilingual support and touch/reduced-motion fallbacks.
8. **Deliver & Verify Parity**: Chinese report + product definition + code; verify **Hero & Header/Footer parity**, **color polarity**, **container borderless/card parity**, **slot-budget parity**, and **Design Point survival** before concluding.

## Output Contracts

### Quick mode

- Chat: full Chinese analysis report + product definition + separate fenced code blocks labelled `index.html`, `styles.css`, `main.js` (and optional `tokens.css`).
- Files: default to `analysis-report.md`, `index.html`, `styles.css`, `main.js` (and optional `tokens.css`) in the current directory or user-specified path (`sites/<slug>/`). If the host repository maintains a standalone Design Point catalog (e.g. `design-points/` + `src/data/design-points.json`), also emit 3–5 live Design Point demos cleanly into that catalog without creating `.ui-reverse/`.
- No `.ui-reverse/`, no `.ui-reverse/index.json` unless the user asks for persistent workspace tracking.

### Workspace mode

- Use `python <skill-dir>/scripts/workspace.py ...`; see `references/02-workspace.md`.
- Outputs live under `sites/<site-slug>/runs/<product-slug>/`; run ID defaults to the product slug.
- Workspace dashboard: `.ui-reverse/index.html` lists sites, runs/products, statuses, template cards, and **Design Points (`设计点`)** with live embedded region demos; rebuild with `python <skill-dir>/scripts/workspace.py dashboard --root <project-root>`.
- Template cards: `library/templates/<product-slug>.md`.
- **Design Point cards (`设计点`)**: `library/design-points/<point-slug>/` (`card.md` + `demo/index.html` + local CSS/JS). Each card captures one reusable regional design point with a live interactive region preview stage.
- Run status: `initialized → captured → analyzed → designed → built → verified → archived`.

## Resources

- `references/` — mode, workspace, dissection, recreation, implementation, library details
- `templates/library-card.md` — template card schema
- `templates/design-point-card.md` (and `templates/pattern-card.md` alias) — reusable Design Point card schema
- `templates/dashboard.css` / `dashboard.js` — workspace dashboard assets
- `scripts/workspace.py` — workspace initializer, run creator, status, dashboard, validation, library sync
- `docs/README.md` — human rationale, architecture, decisions, case study (not needed for execution)
