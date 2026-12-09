# 05 — Implementation, Delivery & Validation

Read this when building and delivering. The same standards apply in both modes; only the output location changes.

## Phase 5 — Implementation Requirements

### Technical constraints

- Code **must** be split into multiple files. A single monolithic HTML file is forbidden:
  - `index.html` (structure)
  - `styles.css` (or `styles/`)
  - `main.js` (interaction logic)
  - Optional: `tokens.css`
- Use Tailwind CSS (CDN + custom config, or built CSS).
- Full scrollable single page (not first-screen only).
- No multi-page navigation or drill-down.
- Must implement every signature moment marked **Preserve** or **Adapt**.
- Add meaningful interactions appropriate to the product. Examples: scroll-linked feedback, modals, accordions, direct manipulation, marquees, cursor/hover physics, form feedback. Do not bolt on generic interactions (modal, FAQ, scroll progress) that the reference or the product does not need.
- Provide touch and reduced-motion fallbacks for signature interactions.
- Where practical, isolate signature interactions into reusable pattern modules.
- Code must be semantic, clean, and maintainable.

### Quick mode output location

- **Chat:** separate fenced code blocks labelled `index.html`, `styles.css`, `main.js` (and optional `tokens.css`). Do not claim files were written.
- **Files:** write to the current directory by default, or a user-specified output directory. Do not create `.ui-reverse/`.

### Workspace mode output location

- Everything goes to `sites/<site-slug>/runs/<run-id>/product/build/`.
- Use `runs/<run-id>/product/design/` for tokens.
- Use `runs/<run-id>/product/evidence/` for screenshots and verification.

### Internationalization (mandatory)

- Default delivery supports both **Chinese** and **English** copy.
- Preferred implementation: `data-i18n` attributes + a lightweight JS language switcher, or an equivalent clean approach.
- On load, detect browser language or provide a clear language toggle.
- The Chinese report must describe the bilingual strategy.

### Structural expectations

- Clear section separation.
- Design tokens defined early.
- Interaction logic kept organized.
- Basic accessibility: semantic elements, keyboard support, sufficient contrast.

### Visual & interaction discipline

- Strictly follow the decision principles and preservation contract.
- Micro-interactions must be purposeful and calibrated to the genre; restraint is one valid choice, playful excess is another.
- Real-content readiness: placeholder structure should be replaceable with real assets without breaking the layout.

---

## Phase 6 — Delivery

### Required artifacts

1. **Chinese Analysis Report**
   - Quick chat: inline or `analysis-report.md`.
   - Workspace: `sites/<site-slug>/runs/<run-id>/analysis/report.md`.
   - Must contain: site/run identity, source URL, timestamp, product context, full 8-dimension dissection, experience inventory, principles, 3–6 signature moments + preservation contract, product definition, content role mapping, mechanism translation map, token system, bilingual strategy, validation checklist, artifact map.

2. **Product definition**
   - Quick mode: in the report.
   - Workspace: `runs/<run-id>/product/product.md`.

3. **Code files**
   - `index.html`
   - `styles.css` (or `styles/`)
   - `main.js`
   - optional `tokens.css`
   - Quick mode: chat code blocks or current-directory files.
   - Workspace: `runs/<run-id>/product/build/`.

4. **Template / Inspiration Library Card** (optional in Quick mode, mandatory in Workspace mode for `verified`)
   - Quick mode: only if the user asks to save to a library.
   - Workspace: `library/templates/<run-id>.md`; see `06-library.md`.

5. **Verification evidence** (workspace `verified` only)
   - `runs/<run-id>/analysis/checklist.md`
   - `runs/<run-id>/product/evidence/verification.md`
   - screenshots for desktop, mobile, and key states.

### Workspace close-out (workspace mode only)

```bash
python <skill-dir>/scripts/workspace.py sync-library --root <project-root>
python <skill-dir>/scripts/workspace.py set-run-status --root <project-root> --run <run-id> --status verified
python <skill-dir>/scripts/workspace.py validate --root <project-root>
```

Quick mode has no index, status, library, or workspace validation.

---

## Validation Checklist

Execute this checklist in both modes. In workspace mode it must also appear in the Chinese report.

- [ ] Information weight: only one clear primary focus per major section?
- [ ] Spatial rhythm: does the page breathe? Does higher density immediately feel cheap?
- [ ] Contrast: precise and appropriate to the design genre, not generic strong or weak?
- [ ] Component states: reasonably complete for core interactive elements?
- [ ] Motion: serves state change or deliberate delight, with amplitude calibrated to the genre?
- [ ] Real content: layout still holds after inserting realistic content?
- [ ] Consistency + conscious breaks: system is coherent, breaks are intentional?
- [ ] Emotional tone: still readable after removing logo and brand color?
- [ ] Overall impression: decision-driven quality, or generic AI/demo feel?
- [ ] Product context: site type, audience, business goal, content model, and conversion path understood?
- [ ] Experience inventory: distinctive interactions and effects documented, not only abstract principles?
- [ ] Signature moments: 3–6 selected with trigger, feedback, and timing?
- [ ] Preservation contract: every moment marked Preserve/Adapt/Replace/Drop with a reason?
- [ ] Divergence boundary: content and brand changed, experience mechanisms preserved?
- [ ] Design genre: the reference's own aesthetic was respected, not forced into one narrow "premium" mold?
- [ ] Interaction fallbacks: touch and reduced-motion behavior specified?
- [ ] Library card: complete, tagged, and reusable? (workspace / requested only)
- [ ] No generic interaction added only to satisfy a checklist?
- [ ] Freshness: this run used its own analysis, not a reused report? (workspace)
- [ ] Separation: report, product, tokens, build, and evidence are in the correct run/product paths? (workspace)
- [ ] Provenance: model, agent, variant, and prompt version recorded? (workspace)
- [ ] Code structure: reasonably split into HTML / CSS / JS?
- [ ] Internationalization: both Chinese and English supported?

If the "overall impression" item fails, return to the dissection and re-examine the decision logic.

---

## Frequently Missed but Required Considerations

- **Typography Scale**: extract the relational system, not isolated sizes.
- **Spacing System**: identify the underlying rhythm and enforce it through tokens.
- **Scroll-linked & Motion Behavior**: record trigger conditions, timing, easing, and amplitude; re-implement the interaction grammar.
- **Component Inventory**: ensure the new product covers the equivalent component set with proper states.
- **Content Tone & Density**: preserve approximate information density and rhetorical style while changing the subject matter.
- **Mobile & Performance Baseline**: acceptable responsive behavior, touch fallbacks, reduced-motion support, and no heavy motion that blocks the core task.
- **Signature Interaction Capture**: a site's soul often lives in a small interaction, not in its palette. Record it before it disappears into abstraction.
- **Design Genre**: playful collage and restrained luxury can both be high quality. Do not apply one aesthetic as a universal standard.
- **Reference Flaws**: preserve the intent, not the mistakes. Add reduced-motion, touch, and performance safeguards the reference may lack.
- **Failure Signal**: a polished but soulless result usually means the "why" was skipped in favor of the "what."
- **Value of the Report**: it is the authoritative basis for later changes. Without it, later changes become chaotic.
