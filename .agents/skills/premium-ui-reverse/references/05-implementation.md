# 05 — Implementation, Delivery & Parity Validation

Read this when building and delivering. The same craft and parity standards apply in both modes; only the output location changes.

## Phase 5 — Implementation Requirements

### Technical constraints

- Code **must** be split into multiple files. A single monolithic HTML file is forbidden:
  - `index.html` (structure)
  - `styles.css` (or `styles/`)
  - `main.js` (interaction logic)
  - Optional: `tokens.css`
- Use Tailwind CSS (Vite/PostCSS or CDN) cleanly.
- Full scrollable single page matching the reference's section cadence (not first-screen only).
- **Build Design Points First when library/workspace enabled**: When producing reusable Design Points (Workspace mode or project Design Point library), construct each Design Point's standalone live region demo (`demo/index.html`) first or in lockstep, then ensure the full product page matches those exact regional implementations.
- Must implement **every** Design Point marked **Preserve** or **Adapt**—preserving both its **spatial/container geometry** and its **interaction mechanics**.
- Do not bolt on generic boilerplate interactions (extra modals, FAQs, scroll-progress bars, floating theme/language toolbars) that break the reference's header or section purity.
- Provide touch and `prefers-reduced-motion` fallbacks for all interactive regions.
- Code must be semantic, clean, and maintainable.

### Quick mode output location

- **Chat:** separate fenced code blocks labelled `index.html`, `styles.css`, `main.js` (and optional `tokens.css`). Do not claim files were written.
- **Files:** write to the current directory by default, or a user-specified output directory (such as `sites/<slug>/`). Do not create `.ui-reverse/` unless requested.

### Workspace mode output location

- Full product build: `sites/<site-slug>/runs/<run-id>/product/build/`.
- Tokens: `runs/<run-id>/product/design/`.
- Reusable Design Points (`设计点`): `library/design-points/<point-slug>/` (`card.md` + `demo/index.html` + local CSS/JS).
- Verification evidence: `runs/<run-id>/product/evidence/`.

### Internationalization (mandatory)

- Default delivery supports both **Chinese** and **English** copy (`data-i18n` + lightweight JS toggle, or clean equivalent).
- Keep the language toggle visually subordinate so it **never** violates the reference's header zone count or minimalism.
- The Chinese report must explain the bilingual strategy.

### Visual & interaction discipline

- Strictly follow the **Phase 1.2 IA & Container Grammar Lock** and **Phase 2.1 Preservation Contract**.
- Micro-interactions must match the reference's calibrated amplitude and easing.
- Real-content readiness: realistic domain copy and local imagery must not break alignment, aspect ratios, or line balance.

---

## Phase 6 — Delivery

### Required artifacts

1. **Chinese Analysis Report**
   - Quick chat: inline or `analysis-report.md`.
   - Workspace: `sites/<site-slug>/runs/<run-id>/analysis/report.md`.
   - Must contain: site/run identity, source URL, timestamp, product context, full 8-dimension dissection, **Phase 1.2 IA/Composition/Container Grammar Lock**, **Design Points inventory**, principles, **3–6 Core Design Points + preservation contract**, product carrier definition, content role & region convergence map, relational token system, bilingual strategy, parity validation checklist, artifact map.

2. **Product carrier definition**
   - Quick mode: in the report.
   - Workspace: `runs/<run-id>/product/product.md`.

3. **Code files**
   - `index.html`, `styles.css`, `main.js` (and optional `tokens.css`).

4. **Template Card & Reusable Design Point Cards (`设计点`)**
   - Workspace mode: mandatory `library/templates/<run-id>.md` + 3–6 `library/design-points/<point-slug>/card.md` with real `demo/index.html` region previews.
   - Quick / standalone mode: produce Design Point demos if the user or project workflow requests reusable region assets.

5. **Verification evidence** (workspace `verified` only)
   - `runs/<run-id>/analysis/checklist.md`
   - `runs/<run-id>/product/evidence/verification.md`
   - screenshots for desktop, mobile, and key interactive states.

### Workspace close-out (workspace mode only)

```bash
python <skill-dir>/scripts/workspace.py sync-library --root <project-root>
python <skill-dir>/scripts/workspace.py set-run-status --root <project-root> --run <run-id> --status verified
python <skill-dir>/scripts/workspace.py validate --root <project-root>
```

---

## Parity & Craft Validation Checklist

Execute this checklist in both modes. Any failed **Structural Parity** item requires fixing the build before delivery.

### A. Structural & Visual Grammar Parity (Objective Diff vs. Reference)
- [ ] **Header, Footer & Hero Geometry Parity**: Header zone count/tiering, Hero alignment (`centered + bottom stage` vs `left-split`), **Hero Surface Mode** (solid colored container vs. bright daylight photo vs. dark stage—zero unrequested dark-scrim hero collapse), signature overlays (giant bottom wordmark, dashed circular seal, scalloped badge), and footer form match Phase 1.2 `observed` spec?
- [ ] **Color Polarity & Multi-Site Contrast**: Light/dark canvas polarity, neutral-to-accent proportion, and numbered section cadence (`S1..Sn`) match the reference—AND when built alongside sibling URLs, Hero silhouette, surface tint, and accent hue look unmistakably distinct side-by-side?
- [ ] **No Unrequested Chrome**: Zero invented kicker pills above headings, zero extra corner tags/chips on clean cards, zero unsolicited navbar toolbar clutter?
- [ ] **Container Boundary Parity**: Sections that are borderless editorial in the reference remain borderless (no accidental card borders, background boxes, or drop shadows)?
- [ ] **Category/Filter Form Parity**: Navigation & discovery controls match the reference form (e.g., typographic word-cloud or mega-dropdown rather than generic bordered pills)?
- [ ] **Type Scale Ratio Parity**: Display H1-to-body and H2-to-body contrast ratios preserve the reference's visual drama?
- [ ] **Slot-Budget Parity**: Repeating cards/items hold no more data slots than the reference permits?

### B. Experience DNA, Craft & Reusability
- [ ] **One Primary Focus**: Each major section maintains deliberate hierarchy and breathing room?
- [ ] **Component States & Motion**: Default/Hover/Active/Focus states complete; motion amplitude & timing calibrated to the reference genre?
- [ ] **All Design Points Preserved**: Every Core Design Point marked Preserve/Adapt survives in both spatial geometry and interaction feel?
- [ ] **Live Region Demo Stage Hygiene** *(workspace or host catalog)*: Every extracted Design Point (`设计点`) ships an isolated, interactive live region (`demo/index.html` or `design-points/<slug>/index.html`) with zero duplicate chrome bars, zero nested inner scrollbars on `100vh` stages, local media fallbacks, and `prefers-reduced-motion` support?
- [ ] **Adjacent Divergence & Physical Mechanics Fit**: Brand, copy, vertical focus, and imagery are 100% original (no reskin/translation clone), stay within an isomorphic Zone-2 adjacent vertical, AND every operational metric/cadence (survival rate, light check, weekly bag pickup, safety lock) fits the diverged product naturally without absurdity?
- [ ] **Real Content & Responsive Fallbacks**: Realistic Chinese/English copy (zero faux-italic Chinese `<em>`, zero 3-line H1 orphan chars, zero AI copywriting templates like `不是…而是…` / `专为…打造`) and mobile touch/reduced-motion fallbacks work without layout breakage?
- [ ] **Split Code & Bilingual**: `index.html`, `styles.css`, `main.js` (+ optional `tokens.css`) split cleanly; Chinese + English supported?
