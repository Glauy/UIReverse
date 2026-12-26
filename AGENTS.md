# AGENTS.md — `ui-reverse` Project Instructions

> **Priority Rule**: When working in this repository, project-local skills and rules in this file take precedence over generic platform templates whenever they conflict.

---

## 1. Mandatory Skill Routing

Whenever the user provides a reference URL, gives a brief product description with aesthetic inspiration, asks to audit/optimize existing sites against references, or requests creating/rebuilding a divergent site under `sites/<slug>/`:

1. **MUST read and follow `/.agents/skills/premium-ui-reverse/SKILL.md`** first (and load its composable stage modules: `references/03-dissection.md`, `references/03a-design-point-audit-lens.md`, `references/04-recreation.md`, and `references/05-implementation.md`, plus `01-modes.md` / `06-library.md` as needed).
2. **Composable 6-Stage Standard Pipeline**: Chain standardized, loosely-coupled stages (**Stage 0 Zero-Nudge Intake → Stage 1 Full-Scroll Design Reverse Engineering → Stage 2 Product-First & Chinese-Native IA → Stage 3 Selective `Adopt / Adapt / Reject` Translation → Stage 4 Relational Tokens & Split Build → Stage 5 Live Desktop/Mobile Inspection & 10-Dim Review**). When optimizing existing products rather than creating from scratch, compose `Stage 1 + Product Diagnosis → Stage 3..5`.
3. **Reference = Methodological Inspiration, Never Mandatory Blueprint**:
   - Understand *why* a reference's layout composition, visual hierarchy, spatial rhythm, and interactions work—and explicitly filter out weak, bloated, mobile-broken, or unsuitable parts (`Reject`). Never blindly clone 1:1 sections just to match pixel height when they weaken the target product's IA.
   - Simultaneously, never collapse authentic regional craft into a generic AI SaaS template (uniform `bg-white rounded-card` grids, redundant nested borders, fake "breathing room" via empty gaps alone, or surface-only color/font swaps).
   - Diagnose and fix spatial comfort across all 5 actual levers: *content density, module size variation, single clear focal point, typographic measure/scale, and container restraint*.
4. **Zero-Nudge Minimal Input Execution**: When given only a reference URL plus a short product description, autonomously infer authentic target users, Chinese-native IA, realistic data depth, complete interactive states, and desktop + mobile quality without requiring multi-round user nudging.
5. **Visual-First Divergence, Anti-Agency & Anti-Hardware Archetype Rule**:
   - When the user does not lock a specific product category, NEVER start divergence solely from the reference's literal business industry (e.g., cloning a portfolio/studio site into another `"XX设计所 / 工作室 / 创意工坊"`).
    - **Avoid Hardware & Science Bias for Future Generations (`后续生成不再偏向硬件与科学`)**: Do NOT default new divergences to consumer electronics, batteries, industrial sensors, or scientific equipment unless explicitly requested by the user (previously created `硬件与科学` entries remain normal, active catalog items without archival/hiding treatment). Prioritize the 6 common, high-reuse commercial categories: **① `ecommerce` (电商与零售)**, **② `photo` (摄影与影像)**, **③ `spatial` (空间与文旅)**, **④ `saas` (SaaS 与 AI)**, **⑤ `service` (教育与服务)**, and **⑥ `editorial` (品牌与出版)**.
   - Apply **70/30 Dual-Axis Synthesis**: first diagnose what **product types** the reference's visual mood, hero tension, and slot anatomy natively serve (**70% Visual-Structural Affordance priority**), then cross-calibrate conversion cadence and trust signals against the reference's functional logic (**30% Domain Calibration**). When reference aesthetics conflict with plain agency copy, **Visual Affordance wins**.
   - Rotate across legitimate non-hardware product archetypes (DTC retail/pantry/apparel storefront, portrait/photography studio & visual lab, SaaS/desktop utility, hospitality/venue booking, education/local services, independent media/publications). Same-source siblings (`01 / 02 / 03+`) **must** vary in product archetype.

---

## 2. Repository Architecture

- **Hub Application (`src/`)**: React + Vite + Tailwind v4 curation index.
  - Design system tokens & 3 visual themes (`atelier`, `swiss`, `botanical` × Light/Dark) live in `src/styles/tokens.css` and `src/styles/themes/*.css`.
  - Site catalog index lives in `src/data/sites.json`, mapped to the 7 common gallery categories (`ecommerce`, `photo`, `spatial`, `saas`, `service`, `editorial`, `hardware`) via `CATEGORY_MAP` in `src/App.tsx`.
- **Isolated Divergent Sites (`sites/<slug>/`)**: Each recreation is 100% physically isolated with 5 files:
  - `index.html`, `tokens.css`, `styles.css`, `main.js`, and `analysis-report.md` (Chinese report + `Adopt/Adapt/Reject` matrix + 10-Dim review checklist).
  - Vite multi-entry build (`vite.config.ts`) auto-discovers every `sites/<slug>/index.html` and copies `analysis-report.md` + `/src/assets/` into `dist/`.
  - Multi-variant divergence rule: Same-source recreations sit as sibling directories (`<prefix>-<variant>/`) sharing identical `referenceUrl` in `src/data/sites.json` with `variantLabel` / `variantLabelEn`.
- **Reusable Design Points (`design-points/<point-slug>/index.html` + `src/data/design-points.json`)**: For new sites when catalog registration is needed, extract **3–6+ high-reuse regional UX/UI design points** (covering Top, Mid, and Lower zones) as interactive standalone region demos (auto-discovered by `vite.config.ts`) and register them in `src/data/design-points.json` linked by `sourceSiteSlug`.
- **Assets (`src/assets/images/`)**: All images must live locally under `/src/assets/images/` (no fragile external URLs) with `referrerpolicy="no-referrer"` and `onerror` fallback.
- **Documentation (`docs/`)**: Read `/docs/README.md` for architecture decisions, multi-variant rules, SOP, site catalog, and design system specs.

---

## 3. Verification Commands & Browser Loop

Before completing any site or hub change:

```bash
# Live desktop + mobile verification (inspect PNGs visually, then remove temp .tmp_* dirs)
node .agents/skills/premium-ui-reverse/scripts/audit_url.mjs http://localhost:3000/sites/<slug>/index.html --out .tmp_audit/desktop
node .agents/skills/premium-ui-reverse/scripts/audit_url.mjs http://localhost:3000/sites/<slug>/index.html --width 390 --out .tmp_audit/mobile

# Code & bundle checks
node --check sites/<slug>/main.js
npm run lint
npm run build
```

---

## 4. Context Budget & On-Demand Loading Rules

To keep chat turns fast, responsive, and free from unnecessary context bloat:

1. **Strict Targeted Reads (No Blanket Scans)**: NEVER call `list_dir`, `view_file`, or broad `grep` across all of `sites/`, `design-points/`, `backups/`, `dist/`, or `node_modules/`. Only read the exact `sites/<slug>/` or `design-points/<slug>/` directory and files explicitly named or requested by the user.
2. **Never Load Full Data JSONs into Context**: NEVER call `view_file` on large catalog files (`src/data/sites.json`, `src/data/design-points.json`, `src/data/image-manifest.json`). Query, validate, append, or update them strictly via concise `node -e` commands that print only counts, matching slugs, or the single target record.
3. **Read Docs On Demand**: Consult `/docs/README.md` only when architecture or SOP context is actually needed, then open only the single relevant doc (e.g., `docs/07-performance-and-lifecycle-sop.md` or `docs/08-standalone-design-points-sop.md`).
4. **Exclude Heavy Folders from Searches**: Always exclude `node_modules`, `dist`, `backups`, and `src/assets` when running `grep` or directory checks.
5. **Clean Up & Keep Outputs Small**: Remove temporary directories/files (`/tmp/*`, `.tmp_audit/`) right after finishing a task, and avoid dumping full file contents or verbose build logs back into the conversation.
6. **Fresh Session Hygiene**: Because project rules (`AGENTS.md`), docs (`docs/`), and all code live on disk, starting a new chat session for unrelated tasks keeps conversation history lean while preserving 100% of project context.

