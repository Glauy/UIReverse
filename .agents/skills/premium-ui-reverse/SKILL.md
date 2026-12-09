---
name: premium-ui-reverse
description: Reverse-engineer high-end UI/UX websites by extracting design decision logic (the why) and signature experience mechanics (the what/how), then recreate a soulful single-page product with different content. Supports Quick mode (one-off chat or current-directory output, no workspace) and Workspace mode (persistent multi-site, multi-run template/inspiration library). Use when the user provides a website URL and wants deep understanding, a soulful recreation, a reusable template, or validation of design theory instead of surface copying.
---

# Premium UI Reverse-Engineering & Soulful Recreation

## What this is

Understand **why** a high-end site works, extract transferable decision principles and signature experience mechanics, then build a new product with different content that preserves the experience DNA.

This is not a surface clone. The page and report are outputs; the real goal is transferable design judgment and reusable library assets.

## Two modes

| Mode | Use when | Workspace | Output |
|------|----------|-----------|--------|
| **Quick** | One URL, one-off chat, current-directory output, no library needed | None | Report + product + code in chat or current directory |
| **Workspace** | Multiple sites/runs, compare models, resume, template/inspiration library | `.ui-reverse/` | Site/run tree + report + product + library cards + evidence |

Default for a single URL in chat: **Quick mode**. Do not create a workspace unless the user asks for one or a workspace already exists and they want to continue it.

- **Quick mode**: one reference → one fresh run → report + product + code. No `.ui-reverse/`, no index, no library cards.
- **Workspace mode**: one site → many independent runs. Each run re-analyzes and may produce a different report and product. Template cards are keyed by run; patterns are cross-run.

## Hard rules

- Never start by copying colors, fonts, or spacing. Answer **why** first.
- The new product must use different content and a different vertical. No reskins.
- Preserve **signature experience mechanics**, not just abstract principles. Silent loss is a failure.
- Respect the reference's genre. Playful collage and quiet luxury can both be high quality; do not force one "premium" aesthetic.
- Every execution is a **fresh run**. In Workspace mode, never reuse another run's report, signature moments, product, or build.
- Code must be split: `index.html` + `styles.css` + `main.js` (optional `tokens.css`). A monolithic HTML file is forbidden.
- The analysis report is written in **Chinese**. Product copy supports **Chinese and English**.
- Do not add generic modal / FAQ / scroll-progress patterns unless the reference or product genuinely needs them.
- If an observation, decision, or artifact is not written to the output or workspace, it did not happen.

## Process at a glance

| Phase | What | Quick mode | Workspace mode |
|-------|------|------------|----------------|
| 0 | Product & content context | Report section | `work/01-product-context.md` |
| 1 | 8-dimension dissection | Report section | `work/02-eight-dimensions.md` |
| 1.5 | Signature experience inventory | Report section | `work/03-experience-inventory.md` |
| 2 | Decision principles + 3–6 signature moments + preservation contract | Report section | `work/04-principles.md`, `work/05-signature-moments.md` |
| 3 | New product, content role mapping, mechanism translation | Report section | `product/product.md`, `work/06-07` |
| 4 | Design tokens | Report + optional `tokens.css` | `product/design/tokens.json`, `tokens.css` |
| 5 | Split HTML/CSS/JS implementation | Chat or current directory | `product/build/` |
| 6 | Chinese report + validation | Inline / `analysis-report.md` | `analysis/report.md`, `product/evidence/`, library card |

Details are in the references below. Read only what the current mode and phase need.

## Read on demand

| Situation | Read |
|-----------|------|
| Choose mode, output location, promotion to workspace | `references/01-modes.md` |
| Workspace mode: site/run tree, status, resume, commands | `references/02-workspace.md` |
| Phase 0–2: context, 8 dimensions, inventory, principles, signature moments | `references/03-dissection.md` |
| Phase 3–4: divergence, new product, content mapping, tokens | `references/04-recreation.md` |
| Phase 5–6: implementation, i18n, delivery, validation checklist | `references/05-implementation.md` |
| Template cards, pattern cards, library indexing, run comparison | `references/06-library.md` |

If the chat has no file access, use the self-contained playbook below and ignore the reference paths. Otherwise, do not load all references at once: in Quick mode read `03`, `04`, and `05`; load `02` and `06` only for Workspace mode or library work.

## Quick mode playbook (self-contained)

Use this compact sequence when the chat cannot load the reference files. It is the same run, just condensed.

1. **Context**: site type, audience, business goal, content roles, conversion path, trust devices, tone.
2. **Dissect 8 dimensions**: information weight, spatial rhythm, contrast precision, component states, micro-interactions/time, content-interface fit, consistency/breaks, brand/emotion. Record observation + why.
3. **Inventory signature experiences**: direct manipulation, hover/cursor, motion, decorative systems, media treatment, navigation, forms, responsive/reduced-motion. Note trigger, feedback, timing/easing.
4. **Pick 3–6 signature moments**: original mechanism, why it works, what must be preserved, new-product translation, fallback.
5. **Extract 5–8 decision principles** (logic, not values).
6. **Define a new product** in a different vertical; map content roles; translate each preserved mechanism.
7. **Tokens**: color, typography, spacing, radius, shadow, motion, interaction.
8. **Build** split `index.html` / `styles.css` / `main.js` (+ optional `tokens.css`); implement the preserved moments; add bilingual copy and touch/reduced-motion fallbacks.
9. **Deliver** the Chinese report + product definition + code; run the validation checklist in `references/05-implementation.md` or the condensed checklist below.

Condensed validation: one primary focus per section; rhythm breathes; contrast fits the genre; core states covered; motion purposeful; real content holds; consistency with intentional breaks; tone survives without logo/color; signature moments preserved; code split; Chinese + English supported.

## Output contracts

### Quick mode

- Chat: full Chinese analysis report + product definition + separate fenced code blocks labelled `index.html`, `styles.css`, `main.js` (and optional `tokens.css`).
- Files: default to `analysis-report.md`, `index.html`, `styles.css`, `main.js` (and optional `tokens.css`) in the current directory, or a user-specified path.
- No `.ui-reverse/`, no `index.json`, no statuses, no library cards unless the user asks.

### Workspace mode

- Use `python <skill-dir>/scripts/workspace.py ...`; see `references/02-workspace.md`.
- Outputs live under `sites/<site-slug>/runs/<product-slug>/`; the run ID/directory is the product slug by default, not the timestamp-model.
- Timestamp, model, agent, variant, prompt version, and original ID live in `run.md` and `index.json`.
- Workspace dashboard: `.ui-reverse/index.html` lists every site, run/product, status, and artifact link; regenerate with `python <skill-dir>/scripts/workspace.py dashboard --root <project-root>`.
- Markdown artifacts also get generated `.html` reader pages (report, checklist, product, evidence, template/pattern cards); the dashboard links the HTML reader, while `.md` remains the source of truth.
- Template cards: `library/templates/<product-slug>.md`.
- Pattern cards: `library/patterns/<pattern-slug>/`; they may ship `demo/index.html` + local CSS/JS. The dashboard embeds each demo in a fixed live stage, and the card keeps only short implementation notes and file pointers.
- Run status: `initialized → captured → analyzed → designed → built → verified → archived`.

## Minimum report contents

- Reference URL, site/run identity, timestamp
- Reference product context
- Full 8-dimension dissection
- Signature experience inventory
- 5–8 decision principles
- 3–6 signature moments + preservation contract
- New product definition, content role mapping, mechanism translation
- Token system
- Bilingual strategy
- Validation checklist

## Success criteria

- The new page does not look like a reskin.
- A professional can feel the same underlying decision quality.
- Signature experience mechanics survive in a new form.
- Real content does not break the layout.
- The page feels intentional rather than generated.
- In Workspace mode, the run is resumable from disk, and the library card/pattern cards are reusable.

## Resources

- `references/` — mode, workspace, dissection, recreation, implementation, library details
- `templates/library-card.md` — template/inspiration card schema
- `templates/pattern-card.md` — reusable UX/UI pattern card schema
- `templates/dashboard.css` / `dashboard.js` — workspace dashboard assets
- `scripts/workspace.py` — workspace initializer, run creator, status, dashboard, validation, library sync
- `docs/README.md` — human rationale, architecture, decisions, case study (not needed for execution)
