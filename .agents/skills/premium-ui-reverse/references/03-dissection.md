# 03 — Dissection Framework

Read this for both modes. In **Quick mode**, write these findings into the Chinese report (chat or `analysis-report.md`). In **Workspace mode**, write them into `runs/<run-id>/work/01-05` and assemble the report in `analysis/report.md`.

## Phase 0 — Product & Content Context

A site is not only a visual object; it is a product serving a business goal. Before analyzing pixels, answer:

1. **Site type & category** — brand site, portfolio, e-commerce, editorial, SaaS, community, etc.
2. **Business goal & primary conversion** — buy, subscribe, book, contact, apply, etc.
3. **Target audience & intent** — who they are, what they want, what objections they bring.
4. **Content inventory & content roles** — hero, proof, product, story, events, contact, newsletter; what each section is doing.
5. **Content tone & density** — playful, authoritative, intimate, editorial; sparse or dense.
6. **Trust & persuasion devices** — social proof, press, testimonials, credentials, guarantees.
7. **Primary/secondary CTAs and conversion path** — what the site wants the user to do next.
8. **What the site is optimizing for** — attention, desire, credibility, or action.

**Output:** a "Reference Product Context" section in the report (workspace: `work/01-product-context.md`).

---

## Phase 1 — Professional Dissection (8 dimensions)

For every dimension, record both the **observation** and the **design intent hypothesis**.

### 1. Information Architecture & Visual Weight

- What is the single most important piece of information in each major section?
- How are primary, secondary, and tertiary information weighted?
- Is there deliberate restraint ("one primary focus per section")?
- Does hierarchy still hold when color is removed (grayscale + size only)?

### 2. Spatial Rhythm & Breathing

- Overall tightness versus openness.
- Where is whitespace used intentionally (focus, separation, premium feel)?
- Relationship between internal component spacing, inter-component spacing, and page margins.
- Stress test: does increasing content density by ~30% immediately make the page feel cheap?

### 3. Precision of Contrast

- Are weight, size, and color contrasts "just enough" to establish hierarchy?
- Is there over-contrast (cheap) or under-contrast (muddy)?
- Ratio of neutral colors to accent colors.
- High quality often comes from precise contrast — sometimes weak and restrained, sometimes bold and playful — not from generic strong contrast.

### 4. Component Completeness & State Logic

- Do core components cover the necessary states (Default / Hover / Active / Focus / Disabled / Loading / Error / Empty)?
- Do state changes have clear intent and calibrated amplitude?
- Is there a consistent standard of completeness across components?

### 5. Micro-interactions & Time Dimension

- Do motions serve state change, pacing, or deliberate delight?
- Duration, easing, and movement amplitude — record what the site actually uses. Do not assume a universal 150–300 ms rule; a playful site may use longer, springier motion.
- Does removing motion make the interface feel suddenly stiff?

### 6. Content–Interface Fit

- Does the layout still hold when real or near-real content is inserted?
- How does it behave with varying text lengths, image ratios, and data volumes?
- Are there signs the design was optimized only for placeholder content?

### 7. Consistency & Conscious Breaks

- How consistent is the overall system?
- Where are rules deliberately broken? What is the reason for each break?

### 8. Brand & Emotional Tone

- What emotional quality does the site convey?
- Through which concrete means is that tone built?
- Does the tone remain readable after removing the logo and brand color?

**Output:** the full dissection in the report (workspace: `work/02-eight-dimensions.md`).

---

## Phase 1.2 — Page IA, Composition & Container Grammar (Mandatory Lock)

Prose adjectives ("airy", "high contrast") fail to survive into code unless accompanied by a **geometric & container grammar lock**. Whenever the reference URL is reachable, **fetch and inspect the actual reference HTML/DOM & CSS rules** (section sequence, Hero layout vs split/centered/sticky, dark contrast bands, sticky-stacking cards, progress bars, sliders, marquees, card border/radius rules) rather than guessing layout structure from screenshots or domain names; if a dynamic SPA shell hides styles/nodes, inspect its bundled CSS/DOM scripts or note what could not be measured as `inferred`/`unknown` — never fabricate exact px/ms measurements. Explicitly record:

1. **Global Composition & Section Cadence Map (`S1..Sn` 整体构图与组合搭配)**:
   - Number every section `S1..Sn` in exact vertical order with its **spatial topology & surface** (e.g., `S1: Centered Stacked Hero + Full-width 4-col Marquee`, `S2: Borderless 3-col Grid on Off-White`, `S3: Horizontal Bleed Strip`, `S4: Deep Accent Full-bleed Band`).
2. **Header & Footer Topology Lock**:
   - **Header**: zone count & structure (e.g., `single centered wordmark + subtle drawer trigger`, `3-zone wordmark / centered nav / right CTA`, or `editorial masthead`), height/border behavior, and whether sticky/transparent.
   - **Footer**: spatial form (e.g., `minimal 1-row colophon`, `multi-col ledger + oversized display wordmark`, `interactive print-fan stage`).
3. **Hero Geometry Lock**:
   - Alignment (`centered` vs `left-split` vs `editorial-asymmetric` vs `centered-headline + 3-col bottom stage`)
   - **Hero Surface & Media Mode (`observed` from live DOM/CSS)**: explicitly distinguish whether the Hero sits inside a **solid colored rounded container with framed center media**, a **bright daylight full-width photo without dark scrim**, a **nocturnal photo stage**, or a **clean text header above media**. Never replace a solid colored hero container or bright daylight hero with a generic dark-overlay full-bleed photo box.
   - **Signature Hero Overlays**: record exact decorative/conversion anchors (`top-center status pill`, `dashed circular guarantee seal`, `giant edge-to-edge bottom display wordmark`, `scalloped corner sticker`, `3-avatar review card`, etc.) and their exact corners.
   - Above-the-fold composition (headline position, column count, media width vs container width)
   - Eyebrow/kicker pill policy: **Explicitly record whether a top pill badge exists (`none` vs `present`) — never invent one if the reference omits it.**
4. **Color Polarity & Surface Contrast Lock**:
   - Record canvas polarity (`Warm Light Paper` vs `Crisp Studio White` vs `Nocturnal Dark Stage`), primary ink contrast ratio, and how accent bands punctuate the scroll (the *hue* changes for the new brand; the *polarity & neutral-to-accent proportion* stays locked).
5. **Container & Chrome Discipline (容器边界纪律)**:
   - Which sections are **Borderless Editorial** (open typography/grids separated only by whitespace or 1px hairlines, **NO enclosing card border, background box, or shadow**) vs **Carded Surfaces**?
   - Category/Filter presentation form: e.g., `oversized typographic word-cloud with light counts` vs `underlined tabs` vs `boxed pills`.
6. **Element-Slot Budget per Repeating Item**:
   - Count the exact data slots per card/item (e.g., `Portrait 3:4 image + Brand + Title + Price = max 4 slots`) and record forbidden overlays (e.g., `no extra corner chips or hover-hint pills over photos`).
7. **Relational Type Scale**:
   - Ratio of Hero H1 to body font size (e.g., `~4.6rem / 1rem ≈ 4.6×`), section H2 to body (`~3×`), and stroke/outline or serif/sans pairing rules.

**Output:** "IA, Composition & Container Grammar Lock" section in the report (workspace: `work/02b-ia-grammar.md`).

---

## Phase 1.5 — Reusable Design Points Inventory (设计点区域清单 · Mandatory)

A great site is defined by its **overall composition pairing** plus **extractable, reusable Design Point Regions (设计点区域)** — complete regional UX/UI solutions (geometry + visual grammar + interaction) that users remember and can reuse across products.

| ID | Design Point (Region / Mechanic) | Section Role | Spatial Geometry & Container Form | Trigger / Feedback / Timing | Purpose (Why it works) | Decision |
|----|----------------------------------|--------------|-----------------------------------|-----------------------------|------------------------|----------|

`Decision` must be one of **Preserve / Adapt / Replace / Drop**, with a short reason.

Cover at least:

- **Hero stage & visual centerpiece**: centered/split composition, opposing marquees, depth collage, interactive stages.
- **Direct manipulation**: drag, swipe, tilt, peel, rearrange, draw.
- **Cursor & hover**: grab/grabbing, dual-image crossfade, magnetic buttons, hover reveals.
- **Navigation & discovery**: dropdown mega-menus, typographic index/word-cloud filters, sticky/anchor rhythms.
- **Scroll & motion choreography**: entrance reveals, scroll-linked transforms, marquee loops, footer fans.
- **Decorative & media systems**: paper grain, hand-drawn SVG underlines, polaroid/3:4 frames, editorial dividers.
- **Forms & feedback**: focus states, validation, inline feedback.
- **Responsive adaptation & reduced motion**: mobile geometry shifts and reduced-motion fallbacks.

**Rule:** if a designer would point to a region on the screen and say *"this block's layout + interaction is brilliant and worth reusing in future products"*, it belongs here as a named **Design Point** — never reduced to an abstract adjective.

**Output:** the inventory table in the report (workspace: `work/03-experience-inventory.md`).

---

## Phase 2 — Decision Principles

Distill **5–8 high-level decision principles** from the dissection. Principles must be decision logic, not concrete values.

Examples:

- "Only one primary information weight is allowed per major section."
- "Openness is achieved through borderless typography and 1px section dividers rather than boxed cards."
- "Motion exists to communicate state change or deliberate delight; duration and amplitude are calibrated to the site's genre."
- "Layout must survive real-content stress testing."
- "The system is highly consistent; breaks occur only at moments of intentional emphasis."

**Output:** `work/04-principles.md` and the report.

---

## Phase 2.1 — Core Design Points & Preservation Contract (3–6 Reusable Regions)

From Phase 1.2 and Phase 1.5, lock **3–6 Core Design Points (设计点)** that form the reference's signature architecture and regional appeal.

For each Design Point, record:

- **Region identity & spatial grammar**: its exact layout proportions, alignment, and borderless/carded rule (not just a small JS effect).
- **Interaction spec**: what the user does, feedback/behavior, timing/easing, and states.
- **Why it works**: the emotional or functional role (orientation, desire, pacing, trust, delight).
- **What must be preserved**: both its **composition/visual grammar** AND its **interaction grammar**.
- **New-product carrier translation**: how the new industry/content fits inside this exact region without breaking its slot budget or container discipline.
- **Reusability & Demo spec**: how this region is isolated as a standalone, previewable Design Point module (`demo/index.html` in library/workspace workflows).
- **Fallback**: mobile, touch, reduced-motion, and performance behavior.
- **Fidelity status**: Preserve / Adapt / Replace / Drop, with a reason.

The new product **must implement an equivalent of every Design Point marked Preserve or Adapt** — preserving both its **regional layout structure** and **interaction mechanics**. Silent loss or generic template fallback is failure.

**Output:** `work/05-signature-moments.md` and the preservation contract in the report.

---

## Evidence discipline

- Mark observations as `observed`, `inferred`, or `unknown` when evidence is incomplete.
- Do not present a hypothesis as a measurement.
- Do not copy reference flaws (missing reduced-motion, inaccessible drag, etc.); preserve the intent and geometry, improve accessibility and execution.
