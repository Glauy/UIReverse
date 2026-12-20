# 05 — Stage 4 Split Build, Verification & Stage 5 10-Dim Commercial Review

Read this when coding, auditing built sites, and iterating until commercial design parity is achieved.

---

## Stage 4 (Part B) — Clean Split Architecture & Engineering Discipline

### Required File Split (Zero Monolithic HTML)
Deliver cleanly separated modules (matching host directory rules when inside a repo like `sites/<slug>/`):
- `index.html` — explicit vector webfont `<link>` (`Noto Sans SC` / `Space Grotesk` / `Inter` / `JetBrains Mono` so CJK glyphs never render as bitmap fallback), semantic section landmarks, real Chinese copy + clean ZH/EN toggle (`data-i18n`), local asset paths (`referrerpolicy="no-referrer"` + `onerror` safety)
- `tokens.css` — semantic palette, typography, surface, spacing-rhythm, and motion tokens
- `styles.css` — pure vanilla CSS compositional grids (never `@import "tailwindcss";` in static `<link>` CSS), container discipline, responsive desktop + mobile rules, `@media (prefers-reduced-motion: reduce)`
- `main.js` — interactive state handlers (`default/hover/active/empty/loading/error/success`), smooth `requestAnimationFrame` / scroll-scrubbed choreography (parallax depth, progressive text lighting, sticky stacking), progressive disclosure, zero `window.alert` / `window.open`
- `analysis-report.md` — structured Chinese reverse-engineering, `Adopt / Adapt / Reject` log, and Stage 5 review verdict

### Multi-Product Batch Integrity (`防退化与防趋同`)
When building or optimizing 2+ products in one run:
- Analyze, architect, build, and browser-verify each product **individually**. Never copy-paste identical page skeletons across different products, and never rush the 2nd/3rd deliverable into uniform white cards.

### Seamless Dual-Track Marquee & Vector Ornament Contract
Whenever a design purposefully uses a horizontal/vertical infinite marquee, ticker, or orbital track:
1. Track uses `display: flex; width: max-content;` enclosing **two identical sibling `.group` wrappers** (`aria-hidden="true"` on the duplicate), each spanning at least full viewport width so `-50%` translation never leaves blank gaps (`marqueeIntegrity.singleGroupVoidRisk === false`).
2. Never apply `mask-image` fade gradients onto colored marquee wrappers that dissolve background edges into the page canvas.
3. Replace pixelated Unicode dingbats (`✦`, `★`, `✸`) in running tickers or badges with clean inline `<svg>` vectors (`rawDingbatChars === false`).

### Standalone Region Demos *(Only When Catalog / Workspace Active)*
If the host repo maintains `design-points/<point-slug>/` or `.ui-reverse/` Workspace mode is active, extract 3–6+ reusable regions across Top, Mid, and Lower zones per `references/06-library.md` rules (no redundant inner toolbars, clean `100vh` stage framing where applicable, plus vector CJK webfont `<link>`).

---

## Stage 5 — Live Visual Inspection & 10-Dimension Commercial Design Review

**Never mark work done from code reading alone or because "the page builds cleanly."** Inspect the live rendered app on **both desktop and mobile**:

```bash
node <skill-dir>/scripts/audit_url.mjs http://localhost:3000/<target> --out .tmp_verify/desktop
node <skill-dir>/scripts/audit_url.mjs http://localhost:3000/<target> --width 390 --out .tmp_verify/mobile
```

1. Check runtime telemetry invariants (`overflowX: false` at `1440px` & `390px`, `brokenImages.count === 0`, `stickyAncestorClipViolations.length === 0`, `marqueeIntegrity` warnings `=== 0`, valid `node --check main.js`, lint & build pass).
2. **Side-by-Side Reference Parity Check** *(when reverse-engineering a reference URL)*: Compare your `audit.json`, `slice-*.png`, **AND active motion frames (`motion-hover-sweep.png`, `motion-hover-hold.png`, `motion-drag-before.png`, `motion-drag-after.png`)** against the reference capture across **Motion Lifecycle** (dwell stays alive under stationary cursor, slow organic liquid tail decay, unbroken interpolated strokes, whole-stage infinite drag spring), **Effect Fidelity** (WebGL fluid + noise threshold crispness vs. rejecting blurry circle hacks, sculptural crest, borderless photography), **Editorial Photography Realism** (single calm subject, authentic optical film/soft-daylight texture, zero "pointing-at-monitor" stock clichés or symmetrical cluttered tool benches), **Negative Space & Contrast** (`~70%` breathable void in panoramic clouds, clean center typography over subtle radial scrims), **Typography** (crisp vector CJK glyphs, poised font weights), **Layering**, and **Pacing/Margins** before accepting the result.
3. Inspect Top / Mid / Lower / Footer PNG captures for **both Desktop & Mobile** critically—checking the **5-Factor Breathing-Room Diagnosis** (`03a`) and fixing real compositional/density flaws before finishing (delete all temporary `.tmp_*` folders afterward).

### 10-Dimension Commercial Product Design Rubric (Evidence-Backed)

Every product deliverable must satisfy **all 10 dimensions** with concrete observations grounded in the rendered page (never rubber-stamped):

| # | Dimension | Honest Verification Standard (Desktop & Mobile) |
|---|---|---|
| 1 | **产品合理性 (Product Fit)** | Does the chosen product archetype genuinely match the visual atmosphere & structural affordance (`70/30` rule), avoiding forced "XX工坊/设计所" studio shells on non-studio aesthetics? |
| 2 | **信息架构 (Information Architecture)** | Is top-to-bottom progression effortless, with clear navigation entries and zero buried core tasks? |
| 3 | **布局构成 (Layout Composition)** | Do container widths, asymmetric/balanced splits, and alignment axes feel deliberate rather than stacked uniform grids? |
| 4 | **视觉层级 (Visual Hierarchy)** | Does each viewport establish a clear #1 focal point separating headline, explanation, metrics, and CTA? |
| 5 | **空间节奏 (Spatial Rhythm)** | Do margins, inner gutters, content density, and dense-vs-open module shifts feel cohesive without cramped boxes or hollow voids? |
| 6 | **视觉品质 (Visual Craft)** | Are typography contrast/measure, palette roles, surface layering (no redundant borders/excessive shadows), and media sharp? |
| 7 | **交互体验 (Interaction & States)** | Do tabs, filters, forms, drawers, and motion physics respond crisply with clear feedback, empty/error/success handling, and mobile touch ergonomics? |
| 8 | **一致性 (System Coherence)** | Do all sections follow one unified token/typographic/component language across desktop & mobile? |
| 9 | **差异化 (Product Differentiation)** | Do same-source siblings (`01/02/03`) or side-by-side products diverge across distinct **product archetypes & business models** (DTC hardware, SaaS, media, ticketing, directory) rather than reskinning one agency skeleton? |
| 10 | **完成度 (Commercial Readiness)** | Does every band from header through footer hold realistic detail depth, zero broken assets, and zero "AI Demo" feel? |

*(If working inside `.ui-reverse/` Workspace mode, run `workspace.py sync-library`, `set-run-status --status verified`, and `validate` after completing the rubric.)*
