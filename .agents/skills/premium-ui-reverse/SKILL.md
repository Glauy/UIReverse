---
name: premium-ui-reverse
description: Composable 6-stage UX/UI reverse-engineering & product translation workflow. Understands why a reference works (and what is flawed/irrelevant), pairs brief auto-inference with critical Adopt/Adapt/Reject translation, preserves authentic craft over AI card templates, and verifies commercial-grade desktop + mobile quality in live headless Chromium.
---

# Premium UI Reverse-Engineering & Design Translation

> A reference site is **methodological inspiration, never unquestionable scripture**. Understand *why* its composition, hierarchy, rhythm, and interactions solve human problems—critically filter out weak or irrelevant parts—and translate what fits into a mature, domain-authentic commercial product.

## Composable 6-Stage Pipeline (`Standard Input → Contract → Output`)

Each stage is an independent, strictly formatted module connected cleanly in sequence—**avoiding tight single-template coupling**. Compose all stages for new URL+Brief builds, or compose `Stage 1 + Stage 1B + Stage 3..5` when auditing and upgrading existing products:

| Stage | Input | Core Method & Professional Focus | Output Contract | Reference |
|---|---|---|---|---|
| **Stage 0 · Zero-Nudge Intake** | URL(s) + brief (even 1 sentence) or existing product URL | Autonomous visual-affordance pre-read, user/task/density inference (zero nudging) + Quick vs. Workspace routing | Mode decision + Target User, Scene & Density Spec | `01-modes.md`, `03-dissection.md` |
| **Stage 1 · Design Reverse Engineering** | Reference URL(s) (and optional current app URL) | Live full-scroll (`0% → 100%`, desktop + `--width 390` mobile) exploration across **5 Dimensions** + **Decoupled Visual Read & Flaw Filter** | `S1..Sn` Ledger + Visual Affordance vs. Copy Audit + Flaw Filter | `03-dissection.md`, `03a-design-point-audit-lens.md` |
| **Stage 2 · Product Archetype & CJK IA** | Stage 0 Spec + Stage 1 Dual Read | **70/30 Synthesis** (Visual Affordance First × Ref Domain Logic), Product Archetype selection, buyer flow & **True CJK Localization** | Divergent Product Archetype + Chinese-Native IA | `04-recreation.md` |
| **Stage 3 · Selective Design Translation** | Stage 1 Methods + Stage 2 IA | Per-mechanism evaluation: *Problem solved → Why effective → Target fit* → **`Adopt / Adapt / Reject`** decision | Selective Translation Matrix + Preserved Craft & Interaction Spec | `04-recreation.md` |
| **Stage 4 · Relational Tokens & Build** | Stage 3 Spec | Derive brand palette, typographic scale/measure, varied module proportions, surface layering, kinetic physics + split files (`tokens/html/styles/main.js`) | Split Source + Bilingual ZH/EN + Local Media + Region Demos (if catalog active) | `04-recreation.md`, `05-implementation.md` |
| **Stage 5 · Visual Critique & 10-Dim Gate** | Built desktop + mobile Chromium captures | Root-cause diagnosis of "no breathing room" / AI template look + **10-Dimension Commercial Review Rubric** | Desktop & Mobile verified build + Chinese `analysis-report.md` | `03a-design-point-audit-lens.md`, `05-implementation.md` |

### Bidirectional `DESIGN.md` Spec Contract (`输入直通 · 输出可复用`)
- **Inbound Fast-Track (`外部 DESIGN.md / Tailwind v4 / CSS 变量输入`)**: When the user supplies a structured style spec (e.g., Refero `DESIGN.md`, Tailwind `@theme`, or CSS `:root` tokens) instead of a live URL, **Stage 1 skips headless URL crawling** and parses the spec directly into a constrained Token Contract (`colors`, `fonts`, `radii`, `density`, `motion`), then proceeds cleanly through **Stage 2 (Product Archetype & CJK IA) → Stage 3 (`Adopt/Adapt/Reject` guardrail check) → Stage 4 → Stage 5 live verification**.
- **Outbound Export Ready (`sites/<slug>/tokens.css`)**: Every completed site MUST keep clean semantic `:root` variables with brief `/* group */` comments in `sites/<slug>/tokens.css`, because the Hub's **`设计规范 · DESIGN.md`** tab and design-point **`复制风格变量`** action parse it live into `DESIGN.md` (Compact/Extended), `Tailwind v4`, `CSS Variables`, and W3C `Design Tokens` JSON.

---

## Core Design Principles & Anti-AI-Slop Red Lines

1. **Understand Why, Not Just Pixels (`理解决策，而非抄表`)**
   Never collapse Reverse Engineering into hex codes and padding numbers, and never force 1:1 cloning of reference sections that fail the target product's IA or Chinese users' reading habits.
2. **True "Breathing Room" Diagnosis (`没有呼吸感 ≠ 单纯加大留白`)**
   "No breathing room" stems from faulty **content density, uniform card sizing, missing focal hierarchy, cramped typographic measure, or redundant container borders**—never "fix" layout by blindly inflating vertical gaps into hollow emptiness.
3. **Anti-AI-Template Taboos (`六项禁止捷径`)**
   - Do **not** equate extra whitespace alone with visual sophistication.
   - Do **not** pile on cards, drop shadows, gradients, badges, or decorative icons to simulate polish.
   - Do **not** invent filler stats, fake charts, or redundant modules to pad length.
   - Do **not** trap distinct content types inside identical repeated card grids.
   - Do **not** rigidly copy one fixed spacing scale across sections that need dense-vs-sparse rhythm contrast.
   - Do **not** merely swap colors, rounded corners, and font names and call it UX/UI optimization.
4. **Zero-Nudge Minimal Input Execution (`极简描述即可一步到位`)**
   When given only a reference URL and a brief description (e.g. `"参考 xx，做个面向中文用户的XX工具"`), autonomously infer authentic commercial positioning, realistic data density, varied module hierarchy, full interactive states, desktop + mobile layout harmony, and pass Stage 5 review without needing multi-round user corrections.
5. **Visual-First Divergence & Anti-Agency Trap (`视觉承载优先 · 禁止默认工坊化`)**
   - Unless the user explicitly mandates an industry or studio brief, product divergence MUST follow **70/30 Dual-Axis Synthesis**: prioritize **what product types the visual atmosphere, layout tension, and slot anatomy actually suit (`70%`)**, then calibrate conversion rhythm and buyer trust against the reference's underlying business logic (`30%`). When reference visuals clash with literal agency copy, **Visual Affordance wins**.
   - **Never lazily collapse showcase/portfolio references into `"XX设计所 / 工作室 / 创意工坊 / 实验室"` custom B2B agencies, and avoid steering future divergences toward hardware/scientific equipment (`后续生成避免偏向硬件与科学题材`，已有历史作品正常保留收录).** Rotate future builds across the 6 common, high-reuse categories: **电商与零售 (`ecommerce`)**, **摄影与影像 (`photo`)**, **空间与文旅 (`spatial`)**, **SaaS 与 AI (`saas`)**, **教育与服务 (`service`)**, and **品牌与出版 (`editorial`)**. Same-source sibling variants (`01/02/03`) MUST differ in **product archetype**, not just trade nouns.
   - Keep Chinese display headings crisp and upright (`font-style: normal`), avoid orphaned single characters, replace blurry Unicode symbols (`✦★`) in marquees with inline `<svg>`, build dual-group `width: max-content` infinite tracks, use `overflow-x: clip` above `position: sticky`, and verify `brokenImages === 0`.
   - **Active Manipulation & Stacking Parity (`主动物理交互不可遗漏`)**: Never audit motion via passive scroll alone. Always inspect `<canvas>` / pointer-reactive reveal masks (`pointerRevealAudit`), `cursor: grab` / draggable collage transforms (`dragAudit`), and shared-parent cumulative sticky deck stacking (`stickyDeckGroups >= 1` vs. broken single-card sticky wrappers).
6. **Pass-1 Effect Physics & Source Mechanism Comprehension (`首轮吃透动效生命周期与源码参数 · 拒绝多轮试错`)**
   - **Inspect Motion Frames, Not Just Rest Slices**: Static `slice-00` misses canvas shaders and spring inertia. Always inspect `motion-hover-sweep.png`, `motion-hover-hold.png` (`+1.75s` dwell), `motion-drag-before.png`, and `motion-drag-after.png` emitted by `audit_url.mjs`.
   - **Peek Runtime Script/Shader Logic When `<canvas>` or Custom Drag Exists**: Whenever `heroCanvases.length > 0` or `dragCandidates.length > 0`, inspect `audit.json -> scriptSources` on Pass 1 to extract exact physics/shader math (e.g., WebGL2 Navier-Stokes FBO + Simplex noise `smoothstep`, `2×2` infinite tiled wrapping, spring damping `ease ~0.06`, per-item parallax differential) before coding—never guess with blurry low-alpha circles or cramped clamped divs.
   - **Four Non-Negotiable Motion Contracts**:
     1) **Dwell Stays Alive + Slow Tail Decay (`停顿常亮 · 划过慢消 · 边缘锐利`)**: Hover reveal masks keep illuminating under a stationary pointer, interpolate across fast pointer sweeps, dissipate smoothly over `~3–4s` with organic fluid swirl, and use noise/thresholded crisp boundaries rather than muddy gray gradient blurs.
     2) **Whole-Stage Infinite Drag + Inertia (`全域可拖 · 无界回绕 · 阻尼分层`)**: Grabbing *anywhere* in a draggable canvas zone (blank obsidian or card) glides seamlessly (`ease ~0.06`, press zoom, hover parallax, `<6px` click-vs-drag guard), never clamping into stiff dead-ends or card-only grabs.
     3) **Airy Cloud Negative Space (`负空间呼吸感`)**: Panoramic floating galleries maintain `~65–75%` open canvas void with zero corner collisions and a center radial scrim protecting overlaid typography.
     4) **Shared-Parent Cumulative Sticky Stacking (`共享高父容器叠层推进`)**: Sequence cards share one tall parent container with ascending `z-index` and subtle recede fade behind incoming rows.

---

## Reference Map (Load Cleanly Per Stage)

- **Quick vs. Workspace Mode Contracts**: `references/01-modes.md` *(plus `references/02-workspace.md` only in Workspace mode)*
- **Stage 0–1 (Zero-Nudge Intake, `--step 450` Desktop/Mobile Audit, 5 Dimensions & Flaw Filter)**: `references/03-dissection.md`
- **Stage 1 / Stage 5 Lenses ("Breathing Room" 5-Factor Diagnosis, AI Failure Audit, Visual Diff)**: `references/03a-design-point-audit-lens.md`
- **Stage 2–4 Tokens (Product/CJK IA, `Adopt/Adapt/Reject` Translation Matrix, Calibration)**: `references/04-recreation.md`
- **Stage 4–5 Execution (Split Code, Dual-Track Marquees, 10-Dimension Review Rubric)**: `references/05-implementation.md`
- **Standalone / Library Region Demos**: `references/06-library.md`
