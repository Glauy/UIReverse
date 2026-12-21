# 03 — Stage 0 Intake & Stage 1 Full-Scroll Design Reverse Engineering

Read this before dissecting any reference site (or auditing an existing product). Record outputs in `analysis-report.md` (Quick mode) or `runs/<run-id>/work/` (Workspace mode).

---

## Stage 0 — Brief & Zero-Nudge Auto-Inference Intake

**Goal**: Make minimal user input (`URL + 1-sentence brief`, or `Ref URL + Existing Site(s)`) execute cleanly end-to-end without back-and-forth clarifications.

### Standardized Input → Output Contract
- **Accepts**:
  1. *(Creation mode)* Reference URL + brief domain idea (even 1 phrase like *"面向中文独立书店的线上选书俱乐部"*).
  2. *(Optimization / Audit mode)* Reference URL(s) + existing target product URL/codebase.
  3. *(Style-Spec Fast-Track mode)* External `DESIGN.md` / Tailwind v4 `@theme` / CSS `:root` tokens + optional product brief (e.g., exported from style reference libraries).
- **Auto-Infers & Locks Before Building** *(without starting blindly from the reference's literal industry)*:
  1. **Visual-First Affordance Signal**: When no fixed product domain is prescribed by the user, hold product archetype open until Stage 1A assesses what real product types the reference's visual atmosphere, dramatic tension, and slot anatomy actually belong to.
  2. **Real Target User & Job-to-be-Done**: Who actually pays or converts, their budget/trust threshold, and their first 10-second question.
  3. **Content & Data Density Profile**: Should this product feel *high-craft sparse editorial*, *structured decision workbench*, *boutique DTC flagship store*, *portrait photography & darkroom booking*, or *kinetic cultural ticketing*? (Never force one density, hardware spec sheet, or generic studio archetype on every domain.)
  4. **Chinese Localization Frame**: Natural CJK information flow, decision proof Chinese users trust, and scannable copy length.
  5. **Stage Composition Plan**: Pick `Stage 0 → 1 → 2 → 3 → 4 → 5` for fresh builds, `Stage 0 → 1 (Ref + Current Product Audit) → 2 → 3 → 4 → 5` for existing-app deep optimization, or **`Stage 0 → 1 (Spec Parse only, no crawl) → 2 → 3 → 4 → 5`** when given an external `DESIGN.md` / token spec without a live URL.

---

## Stage 1 — Full-Scroll Design Reverse Engineering (`0% → 100%`)

**Core Rule**: Never evaluate from `y = 0` alone, and never mistake raw pixel counts for design understanding. Study **why** the reference's choices solve user & business problems—and **where the reference itself is flawed, bloated, or unsuitable**.

### Live Exploration Protocol (Desktop + Mobile)
1. Capture full-scroll desktop (`1440px`, `--step 450` half-viewport overlap) AND mobile responsive slices (`--width 390` when layout changes significantly on phone):
   ```bash
   node <skill-dir>/scripts/audit_url.mjs <url> --out <dir>/ref-desktop
   node <skill-dir>/scripts/audit_url.mjs <url> --width 390 --out <dir>/ref-mobile
   ```
2. Visually inspect Top (`0%–18%`), Mid (`18%–75%`), Lower & Footer (`75%–100%`) slices **PLUS live active-motion captures** (`motion-hover-sweep.png`, `motion-hover-hold.png`, `motion-drag-before.png`, `motion-drag-after.png`) alongside DOM telemetry (`motionAudit`, `marqueeIntegrity`, `sections[].forms`, `dividers`).
3. **Pass-1 Source & Shader Peek (`复杂动效必须查底层算法`)**: Whenever a reference contains a large `<canvas>` (`heroCanvases.length > 0`) or custom draggable/parallax/sticky stage (`dragCandidates.length > 0`), fetch or grep the runtime JS listed in `audit.json -> scriptSources` on **Pass 1** to identify the real engine (e.g., WebGL2 Navier-Stokes FBO advection + 3D Simplex `smoothstep`, `2×2` modulo infinite tiling, damping constants like `0.06`, hold duration `~3.8s`)—never guess physics from a static `y=0` screenshot.
4. If multiple reference URLs are studied, audit **each reference independently**—never blend multiple distinct sites into one muddy composite unless the user explicitly asks to fuse specific mechanics.

---

## The 5 Reverse-Engineering Analysis Dimensions (`不仅看长什么样，更理解为什么`)

### 1. Visual Affordance Read & Product/IA Logic (`视觉承载优先研判与产品架构`)
- **Step 1A — Decoupled Visual & Structural Affordance Read (`脱敏视觉与结构承载研判`)**: Temporarily mask out the reference's brand names and literal industry copy. Ask strictly from aesthetics, hero proportion, contrast energy, and component slots: *What high-reuse commercial product archetypes (boutique DTC retail, portrait photography studio, SaaS/creator tool, hospitality venue, paid archive, ticketing pass) does this UI natively feel designed for?* (Never classify references into electronic/industrial hardware specs.)
- **Step 1B — Declared Domain & Conversion Logic (`原站字面行业与转化逻辑`)**: Now inspect what problem the reference actually solves, who pays, and how its scroll steps move from orientation → comprehension → proof → CTA.
- **Step 1C — Aesthetic-vs-Industry Alignment Check (`视觉气质与行业背景是否错位`)**: Explicitly flag mismatches (e.g., an ordinary B2B agency or freelancer page dressed in luxury retail or exhibition spectacle). Record this flag so Stage 2 resolves the divergence in favor of **Visual Affordance Priority (`70%`) + Domain Calibration (`30%`)**.

### 2. Layout Composition & Spatial Engineering (`布局构成与空间节奏` — Focus)
- **Overall Structure**: Container widths, asymmetrical splits vs. balanced grids, sidebar/toc proportions, full-bleed bands vs. inset modules.
- **Why Spacing Works**: Do **not** reduce spacing to static px values (`"padding: 160px"`). Explain **why** module proportions, outer canvas margins, internal card padding, and negative space calibrate readability and visual focus. For floating collage bands, quantify open void ratio (`~70%` darkroom negative space) and center headline safe zones.
- **Spatial Rhythm & Variation**: Where does the page vary module dimensions, mix asymmetric cards, overlap elements, or alternate dense information bands with quiet calm passages? Where does it avoid redundant nested containers?

### 3. Visual Design Language (`视觉设计语言`)
- Font families, type scale contrast (`H1 : H2 : H3 : body`), font weight restraint, line-height, and line measure (`字宽`).
- Palette role discipline: background canvas layers, elevated surfaces, borders/hairlines/dividers, and strategic accent allocation.
- Corners, illustration/icon style, photography art direction, and how surface styling reinforces product positioning.

### 4. Interaction, State Completeness & Active Kinetic Lifecycle (`交互、状态与主动物理生命周期`)
- **Inspect Passive + Active Captures Together**: Scroll-only screenshots miss cursor-reactive shaders, whole-stage drag springs, and shared-parent sticky stacking. Document **all 4 states** for every interactive visual band before designing:
  1. **Pointer-Trailing Reveal / Fluid Mask (`motion-hover-sweep.png` & `motion-hover-hold.png`)**: Record **Idle State**, **Fast Sweep Interpolation** (unbroken trail), **Stationary Dwell Behavior** (MUST remain illuminated/breathing under held cursor—never vanish mid-hover), **Leave Decay (`~3–4s` slow fade)**, and **Edge Quality** (crisp noise-perturbed shader / metaball threshold—never muddy translucent circle smudges).
  2. **Direct Manipulation & Infinite Drag Cloud (`motion-drag-before.png` & `motion-drag-after.png`)**: Record **Drag Hit Area** (whole-stage void + cards, never card-only), **Wrap Topology** (`2×2` seamless infinite matrix vs. clamped pan), **Spring & Parallax Physics** (glide `ease`, per-item velocity lag, hover counter-pan, press-to-zoom, click-vs-drag `<6px` threshold), and **Card Breathing Density** (`~70%` open canvas void + soft radial scrim behind center copy).
  3. **Cumulative Sticky Deck Stacking (`stickyDeckGroups`)**: Stacked sequence rows (`01–04`) share **one common tall sticky parent** (`z-index` ascending, identical `top`) so incoming rows glide *over* pinned predecessors cleanly with subtle recede depth—never isolated single-card wrappers.
- Exact user steps to complete primary tasks, progressive disclosure patterns (tabs, accordions, hover reveals, drawers), and complete interactive states (`default/hover/active/focus/loading/empty/validation/error/success`).

### 5. Professional Craft Details & Reference Flaw Filter (`专业细节与不合理处剔除`)
- Inspect details AI commonly misses: natural measure control, clear alignment between headlines/descriptions/metrics/CTAs, module size variation across the scroll, and genuine content completeness without filler charts or decorative bloat.
- **CRITICAL — Reference Flaw & Mismatch Audit (`参考站本身的不合理之处`)**: Explicitly flag parts of the reference that are **weak, over-decorated, mobile-broken, marketing-bloated, or mismatched for Chinese users**, so Stage 3 intentionally improves on them instead of copying flaws blindly!

---

## Stage 1 Deliverables (`S1..Sn` Ledger + Regional Design Points)

Record in structured tables:
1. **`S1..Sn` Full-Scroll Section Ledger**: Scroll zone, functional role, spatial geometry, container boundary, surface treatment, and kinetic/interactive behavior.
2. **Regional Design Point Census**: Top, Mid, and Lower mechanics—recording **Problem Solved**, **Why It Works**, and **Candidate Value** (never labeling sections vaguely like *"Nice cards"*).
3. **Reference Critique Summary**: Top strengths worth learning vs. flawed/non-transferable reference elements to leave behind.
