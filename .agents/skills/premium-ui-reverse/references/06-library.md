# 06 — Template & Reusable Design Point Library

Read this when extracting reusable UX/UI Design Points (`设计点`) or in Workspace mode after/during a build.

## Why Two Library Layers Exist

| Layer | Key | What it stores | Why it matters |
|-------|-----|----------------|----------------|
| **Template Library (`模板卡`)** | run ID | One complete product carrier复盘 per run | Records how full-page IA, tokens, and all regions worked together as a whole |
| **Design Point Library (`设计点`)** | point ID | Cross-run reusable **UX/UI Design Regions** with live `demo/index.html` | Captures the exact regional blocks (构图 + 样式 + 交互) that made the reference great so any future product can reuse them and converge toward high craft |

Each run gets its own Template Card because different runs/models can pick different verticals (across everyday consumer, culinary, fashion, media, travel, or creative software). **Design Point cards (`设计点`)** are shared cross-run because great regional UX/UI solutions (e.g., *Centered Display + 4-Col Opposing Marquee*, *Dual-Image Hover Crossfade*, *Borderless 3-Col Matrix*, *Typographic Category Cloud*, *Interactive Teamspace Ledger*, *Dark Multi-Axis Asset Grid*) are completely industry-agnostic assets.

---

## Template Card (`模板卡`)

Path: `library/templates/<run-id>.md`

Use `templates/library-card.md`. It must record:

- Library ID (run ID), title
- Source site, source URL
- Model / agent, run ID, variant, prompt version
- Analysis date, design genre, tags
- Run path, product path, status, code path, evidence path
- Site type, audience, business goal, core loop
- Locked IA skeleton, Hero geometry, container boundary rule, type scale ratios
- Core Design Points with trigger, geometry, feedback, timing/easing, fidelity
- Reusable Design Point pointers
- Token snapshot, conversion path, Preserve/Adapt/Replace decisions
- Use cases & known gaps

---

## Design Point Card (`设计点卡片`)

Path: `library/design-points/<point-slug>/card.md` *(legacy `library/patterns/<slug>/card.md` remains supported for backward compatibility)*

Use `templates/design-point-card.md` (or `templates/pattern-card.md` alias). It must record:

- **Design Point ID & Name** (clear region-oriented name, e.g., `opposing-portrait-marquee`, `borderless-editorial-matrix`, `typographic-category-cloud`)
- **Source site, source run, source product**
- **Related signature moment / region role**
- **Tags, Demo path (`demo/index.html`)**
- **Problem / Intent**: what user or aesthetic problem this region solves; where to use / not use
- **Spatial & Container Grammar**: exact column count, aspect ratio, borderless vs. carded rules, slot budget
- **Interaction Spec**: trigger, feedback, timing/easing, states, constraints, input methods
- **Reusable UX/UI Prompt (`promptZh` / `promptEn` — Prompt-First Standard)**:
  - Every Design Point MUST be reusable **independent of any business industry, brand copy, or code framework**.
  - Write `promptZh` and `promptEn` in **pure UX/UI experience language** (composition proportion, visual focus, surface restraint, motion feel/timing, state feedback, mobile adaptation, and what NOT to do). Use `{{target}}` as the replaceable product placeholder.
  - **Strictly exclude implementation/tech terms**: no CSS properties, no hex codes, no `px`/`vw`/`rem`/`fr`, no HTML/SVG/Canvas/WebGL/React/Tailwind mentions, no reference site names, and no domain-specific business nouns.
  - Normalize `regionRole` to the 6 canonical UX/UI dimensions: `hero`, `nav`, `showcase`, `matrix`, `interactive`, `narrative`.
- **Implementation**: concise notes pointing to `demo/` HTML/CSS/JS and dependencies *(kept strictly in `demo/` — never leaked into the reusable prompt)*
- **Adaptation**: mobile/touch, reduced-motion, performance, accessibility
- **Use Cases**: suitable verticals, variations, related Design Points

### Live Region Demo (`demo/index.html` — Required for Reusable Value)

Every Design Point card should ship `library/design-points/<point-slug>/demo/index.html` + local CSS/JS (or in a host repository's standalone catalog directory, e.g., `design-points/<point-slug>/index.html`).

- **Stage Hygiene (Critical for Iframe Embedding)**:
  - **Zero Duplicate Chrome**: Do not put a synthetic top meta/toolbar bar inside the demo HTML (the outer viewer/modal already displays title, viewport switch, and pop-out controls). If the region needs runtime controls (e.g. Play/Pause or Speed), float a minimal capsule in the bottom-right corner (`position: fixed` or `absolute`, unobtrusive).
  - **Zero Nested Scrollbars on Stage Roles**: `hero` and full-bleed kinetic stages (`diagonal conveyor`, `3D/canvas hero`) must fill `height: 100vh` (`min-height: 100vh`) with `overflow: hidden` so the live viewer never stacks nested vertical scrollbars. Non-stage regions (`matrix`, `discovery`, `showcase`, `narrative`) should use natural fluid vertical padding (`min-height: 100vh` flex centering or clean scrollable height) without inner fixed-height scroll traps.
  - **Reliable Media & Reduced Motion**: Never depend on fragile external image hotlinks (use local project assets or inline SVG/Canvas with `referrerpolicy="no-referrer"` + `onerror` fallback), and always handle `@media (prefers-reduced-motion: reduce)`.
- A Design Point without a clickable live preview is just prose; **seeing and interacting with the isolated region** paired with a **zero-tech, copy-ready UX/UI prompt** is what makes it immediately reusable across any project.
- Keep long code out of `card.md`; keep the real component in `demo/` and the business-agnostic prompt + design intent in `card.md`.

---

## Workspace Indexing

After writing Template and Design Point cards:

```bash
python <skill-dir>/scripts/workspace.py sync-library --root <project-root>
python <skill-dir>/scripts/workspace.py validate --root <project-root>
```

`sync-library` scans `library/templates/*.md` and `library/design-points/*/card.md` (plus legacy `library/patterns/*/card.md`), rebuilds `library/index.json` and `.ui-reverse/index.html`, and preserves existing tags.

A card that is not indexed is not in the library. If validation warns about an unindexed card, run `sync-library`.

---

## Comparing Runs

The run comparison table lives at `sites/<site-slug>/runs/README.md`:

| Run | Model / Agent | Variant | Prompt | Product | Status | Template |
|-----|---------------|---------|--------|---------|--------|----------|

Use it to compare different models, prompts, and reruns without merging their analyses or products.

---

## Quick Mode & Host Catalog Bridge

In Quick mode, do not create `.ui-reverse/` library files unless the user explicitly asks to save workspace assets. However, **if the host repository already maintains a standalone Design Point catalog** (e.g., `design-points/<point-slug>/index.html` + `src/data/design-points.json`), emit **3–6+ regional Design Point live demos** spanning top, mid, and lower zones and register their catalog entries into that host schema so the user can inspect and reuse every key region immediately.
