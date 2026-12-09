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

## Phase 1.5 — Signature Experience Inventory (Mandatory)

The 8 dimensions explain the design logic, but they do not reliably capture the specific interactions and effects that give a site its character. Inventory them explicitly before extracting principles.

| ID | Pattern | Location | Trigger | Feedback / Behavior | Timing / Easing | Purpose | Implementation hint | Decision |
|----|---------|----------|---------|---------------------|-----------------|---------|---------------------|----------|

`Decision` must be one of **Preserve / Adapt / Replace / Drop**, with a short reason.

Cover at least:

- **Direct manipulation**: drag, swipe, tilt, peel, rearrange, draw.
- **Cursor & hover**: grab/grabbing, magnetic buttons, custom cursors, hover reveals.
- **Motion**: entrance, scroll-linked, parallax, marquee, looping, page transitions.
- **Decorative systems**: paper textures, stickers, tape, grain, collage, hand-drawn marks.
- **Media treatment**: polaroid frames, masks, stacked cards, aspect ratios, image reveals.
- **Navigation**: underline animations, sticky headers, anchors, progress indicators.
- **Forms & feedback**: focus states, validation, success/error, loading.
- **Responsive adaptation & reduced motion**: what changes on mobile, what falls back.

**Rule:** if a user would describe it when telling a friend why the site feels good, it belongs in this inventory — even if it is not covered by the 8 dimensions.

**Output:** the inventory table in the report (workspace: `work/03-experience-inventory.md`).

---

## Phase 2 — Decision Principles

Distill **5–8 high-level decision principles** from the dissection. Principles must be decision logic, not concrete values.

Examples:

- "Only one primary information weight is allowed per major section."
- "High quality prioritizes precise contrast — weak when restraint is the goal, bold when playfulness is the goal — over generic strong contrast."
- "Motion exists to communicate state change or deliberate delight; duration and amplitude are calibrated to the site's genre."
- "Layout must survive real-content stress testing."
- "The system is highly consistent; breaks occur only at moments of intentional emphasis."

**Output:** `work/04-principles.md` and the report.

---

## Phase 2.1 — Signature Moments & Preservation Contract

From the inventory, select **3–6 signature moments** that define the reference's soul. These are not necessarily the biggest visual elements; they are the moments that make the experience memorable.

For each moment, record:

- **Original mechanism**: what the user does and what happens.
- **Why it works**: the emotional or functional role (delight, orientation, pacing, trust, etc.).
- **What must be preserved**: the interaction grammar, not the exact artwork.
- **New-product translation**: how it will be re-expressed in the new content carrier.
- **Fallback**: mobile, touch, reduced-motion, and performance behavior.
- **Fidelity status**: Preserve / Adapt / Replace / Drop, with a reason.

The new product **must implement an equivalent of every moment marked Preserve or Adapt**. Changing the visual form is allowed; losing the mechanism is not.

Example: draggable hero stickers (free drag, grab cursor, peel/lift, springy release) can become draggable ingredient specimen tags around a central product. The sticker artwork changes; the direct-manipulation grammar survives.

**Output:** `work/05-signature-moments.md` and the preservation contract in the report.

---

## Evidence discipline

- Mark observations as `observed`, `inferred`, or `unknown` when evidence is incomplete.
- Do not present a hypothesis as a measurement.
- Do not copy reference flaws (missing reduced-motion, inaccessible drag, etc.); preserve the intent, improve the execution.
