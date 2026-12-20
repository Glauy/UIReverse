# 03a — Design Concept Lenses, "Breathing Room" Diagnosis & Anti-AI-Slop Gate

> **Core Premise**: Never treat checklists or fixed spacing presets as automatic taste. Inspect both **reference inspiration** and **your built product** as a senior UX/UI designer, diagnosing root causes before changing a single CSS property.

---

## 1. The 7 Professional Design Concepts (Unified Vocabulary)

Every critique and design decision must anchor in these exact concepts—not vague adjectives like *"more modern"* or *"more high-end"*:

1. **Design Reverse Engineering (`设计逆向分析`)**: Understanding *why* a reference organizes content, proportions, and hierarchy that way—not merely copying *what* it looks like.
2. **Visual Hierarchy (`视觉层级`)**: Establishing an unambiguous reading priority across headline, supporting copy, proof metrics, and actions in every viewport.
3. **Layout Composition (`布局构成`)**: Mastering container allocation, content density, alignment axes, outer margins, inner gutters, and focal weight.
4. **Visual Rhythm (`视觉节奏`)**: Varying module proportions, dense-vs-open alternation, and visual weights across sections so the page never feels mechanical.
5. **Information Architecture (`信息架构`)**: Structuring navigation, section order, and content grouping around how target users actually think and locate answers.
6. **Interaction Design (`交互设计`)**: Ensuring responsive feedback, state completeness (`default/hover/active/empty/error/success`), and progressive disclosure lower cognitive effort.
7. **Design Translation (`设计转译`)**: Transforming effective methods from a reference into a bespoke layout tailored to the **target product's own positioning and users**—never blindly cloning the source layout.

---

## 2. True "Breathing Room" (`呼吸感`) — 5-Factor Root-Cause Diagnosis

> **"No breathing room" cannot be fixed merely by inflating vertical padding (`margin/padding`).** Over-inflated margins without structural order only turn cramped templates into empty, disconnected blocks.

Whenever a page feels stifling, flat, or rushed, diagnose which of these **5 actual root causes** is guilty:

| Root Cause | What It Looks Like on Screen | Real Architectural Fix |
|---|---|---|
| **1. Excessive Container Nesting (`容器嵌套与线框冗余`)** | Borders around groups inside bordered cards inside gray boxes; visual static steals focus from content. | Strip redundant inner frames (`borderless` or single surface shift); separate via typography and whitespace before adding borders. |
| **2. Uniform Module Sizing (`卡片与网格尺码千篇一律`)** | Five sections in a row all using identical `3-col rounded cards` of equal height and icon-title-paragraph slot count. | Vary scale and composition deliberately: follow a tight scannable table with an asymmetric hero feature or open hairline ledger. |
| **3. Flattened Typographic Hierarchy (`字阶坍塌与断行过宽`)** | Oversized body paragraphs competing with timid headings; 50+ Chinese chars per line with squeezed line-height. | Sharpen `display → H2 → H3 → body` scale/weight contrast cleanly; cap readable text measure (`~18–34 CJK chars` or comfortable `58–68ch`) and calibrate `line-height`. |
| **4. Missing Visual Anchor / Density Mismatch (`重心模糊与密疏失衡`)** | Too many competing pills, badges, buttons, and thumbnails yelling at equal visual weight in one band. | Assign **one dominant visual anchor per band**; demote secondary tags/controls; alternate information-dense work zones with calm open anchor breaks. |
| **5. Misaligned Alignment Axes & Edge Cramping (`轴线错乱与边缘挤压`)** | Elements sitting flush against viewport or card borders while empty middle gaps float awkwardly. | Lock clean structural grid edges (`margins` proportional to inner gutters) and give focal subjects purposeful edge breathing space or intentional bleed. |

---

## 3. Common AI-Template Failure Audit (`AI 模板感与退化体检`)

Inspect rendered desktop (`1440px`) and mobile (`390px`) screenshots side-by-side against these failure modes—and diagnose **only what truly exists** in the inspected page:

1. **Template-Stack Syndrome**: Did distinct sections collapse into interchangeable SaaS cards (`icon + bold H3 + 2-line body`) instead of genuine domain-fit varied layouts?
2. **Surface Decoration Over Substance**: Are gradients, multi-stop box-shadows, corner pills, or decorative mini-charts compensating for thin real product content?
3. **Fake Breathing Space**: Were giant empty gaps (`150–250px` blank voids) added between bands instead of fixing internal module hierarchy, container nesting, and measure?
4. **Top-Bar Collision / Broken Sticky**: Does a sticky header float clumsily over content below, or do `overflow-x: hidden` wrappers kill sticky reveals? (`overflow-x: clip` fixes sticky breakage.)
5. **Motion Blindness & Broken Marquees**: Were interactive tabs, accordions, scroll choreography, or orbital/marquee loops lost—or did a single-track `-50%` marquee show a half-screen blank gap, outer edge fading (`mask-image` on dark banner), or blurry Unicode dingbats (`✦★✸`) instead of crisp SVG vectors? (`marqueeIntegrity` telemetry must show zero issues.)
6. **Surface-Only Reskinning (Batch Twins)**: Do two products in the same project still look structurally identical except for swapped hex colors, fonts, and icons?
7. **Unidiomatic CJK Copy & Layout**: Does Chinese copy read like stiff English translation (`"了解更多"`, `"赋能工作流"`), apply faux-italics (`font-style: italic`), or strand single orphan glyphs at the end of display lines?
8. **Missing Interactive States**: Do forms, filters, tabs, modals, or drawers silently fail or lack loading/empty/validation/success feedback?
9. **Effect, Physics & Stacking Downgrade (`质感、物理生命周期与叠层退化`)**: Were high-craft reference mechanics—especially **Navier-Stokes / crisp noise-threshold pointer reveals that stay alive while cursor rests still and decay slowly (`~3–4s`)**, **whole-stage infinite `2×2` draggable spring galleries with `~70%` breathable void and center text scrims**, sculptural 3D chrome crests, word-lit manifestos, and **shared-parent cumulative sticky stacking**—downgraded into muddy low-alpha circle blurs, instant-vanishing hover spots, stiff card-only/clamped drags, overcrowded card soup behind text, or static boxed grids?
10. **Bitmap Fallback Typography (`点阵回退与字重失调`)**: Did missing CJK webfonts cause Linux headless browsers to render pixelated bitmap Chinese glyphs (`Unifont`), or did overly heavy `700–800` display weights flatten a reference's poised `400–500` Swiss grotesque elegance?

---

## 4. Runtime Browser Inspection Protocol

```bash
node <skill-dir>/scripts/audit_url.mjs <url> --out <capture-dir>/desktop
node <skill-dir>/scripts/audit_url.mjs <url> --width 390 --out <capture-dir>/mobile
```

Check telemetry, **active hover/drag captures**, AND visual PNG slices (`slice-00..slice-N` at 450px overlap):
- Technical invariants: `overflowX === false` (desktop & mobile), `brokenImages.count === 0`, `stickyAncestorClipViolations.length === 0`, zero `marqueeIntegrity` warnings.
- Kinetic & Manipulation parity: inspect `motion-hover-sweep.png` + `motion-hover-hold.png` (confirm unbroken trail, crisp noise/threshold edges, and stationary dwell glow—never a dim translucent smudge), `motion-drag-before.png` + `motion-drag-after.png` (confirm whole-stage displacement, spring lag, generous void around tiles, and readable center copy), `motionAudit.pointerRevealAudit`, `motionAudit.dragAudit.draggableVerifiedCount`, `stickyDeckGroups`, and `scrollReactiveCount`. Inspect CJK headline pixels for crisp vector antialiasing and verify zero unintended borders or dark photo slabs.
- Visual judgment: Read every Top / Mid / Lower / Footer screenshot critically from a user's eyes—fixing real hierarchy, density, or responsive fractures rather than mechanically matching reference pixel height.
