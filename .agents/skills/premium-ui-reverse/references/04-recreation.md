# 04 — Stage 2 Product/CJK IA, Stage 3 Selective Translation & Stage 4 Tokens

Read this after Stage 0–1. Never force a target product into an alien template just to look visually similar to a reference site.

---

## Stage 2 — Target Product Positioning & Chinese-Native Information Architecture

### 2.1 Product & Domain Fit (`双轴加权发散规则：视觉承载优先 × 原站逻辑校准`)
Whether conceiving a new Zone-2 divergent product from a brief OR auditing an existing product:

1. **Two-Axis Weighted Synthesis (`70% 视觉气质与结构承载 + 30% 原站产品逻辑校准`)**:
   - **Primary Axis (~70% Weight — Visual-First Affordance)**: Start from Stage 1A's *desensitized* visual read, NOT the reference's literal business label. Diagnose which high-reuse commercial product forms genuinely match its emotional atmosphere, hero energy, typographic tension, and module anatomy (e.g., high-contrast 16:9 reel + spec ledger + marquee fits a boutique DTC retail flagship, portrait photography studio, creative SaaS, or live cultural pass far better than a generic agency or obscure industrial device).
   - **Secondary Axis (~30% Weight — Domain & Conversion Calibration)**: Cross-check against Stage 1B's underlying functional flow (trust hierarchy, ticket size, decision proof, CTA cadence) so the chosen product legitimately utilizes the layout's conversion mechanics rather than fighting them.
   - **Mismatch Arbitration (`气质与原站行业冲突时的裁决`)**: When a reference's visual mood feels nothing like its stated industry (e.g., editorial spectacle paired with ordinary agency quote copy), **Visual Atmosphere & Structural Affordance take priority**—pivot into the commercial category the UI naturally elevates.
2. **6 Common High-Reuse Categories (`后续发散优先六大常见高复用分类 · 避免偏向硬件与科学`)**:
   Prioritize repeatable commercial categories whose layouts and modules transfer cleanly across real projects (while preserving any existing `hardware` works normally in the archive):
   - **A. 电商与零售 (`ecommerce`)** — Specialty food/tea/pantry, skincare/fragrance, home goods, apparel capsule drops, asset & typeface storefronts (SKU swatches, bundle builder, variant drawer, cart/order flow).
   - **B. 摄影与影像 (`photo`)** — Medium-format portrait studios, darkroom labs, film/stage production, visual/cinema festivals (portrait series, tonal comparison, session format/paper tiers, booking).
   - **C. 空间与文旅 (`spatial`)** — Cafes/teahouses, saunas, boutique cabins/stays, exhibitions, field trips, interior showrooms (atmosphere gallery, seasonal rates, pass schedule, booking drawer).
   - **D. SaaS 与 AI (`saas`)** — AI/creative workbenches, design systems, workflow apps, language & productivity tools (interactive live sandbox, plan comparison, install/trial CTA).
   - **E. 教育与服务 (`service`)** — 1-on-1 mentoring, specialty repair/restoration, pet/home care services, financial/health coaching & logistics platforms (transparent tiering, workflow steps, consultation intake).
   - **F. 品牌与出版 (`editorial`)** — Independent magazines, art books/monographs, printmakers, personal creative portfolios (issue catalog, reader view, membership/archive subscription).
   - **Dual Red Lines**:
     - **No Hardware/Science Default (`避免偏向硬件与科学`)**: Unless explicitly requested, do NOT steer new divergences into electronic devices, batteries, industrial sensors, or scientific equipment.
     - **Anti-Agency Red Line (`拒绝默认工坊化`)**: Unless the user's brief explicitly asks for an agency/consultancy, **DO NOT collapse references into generic `"XX设计所 / XX工作室 / XX创意工坊"` quote sites.**
3. **Same-Source Variant & Multi-Product Rotation (`同源与批量强制跨形态分化`)**:
   - Sibling variants derived from the same reference URL (`01 / 02 / 03+`) and multi-product runs **must occupy distinct Product Archetype Buckets (`A–F`)** with visibly different navigation, conversion actions, density, and surface polarity—never swap craft nouns inside a shared skeleton.

### 2.2 True Chinese User Localization (`产品级中文化，而非字面翻译`)
Chinese adaptation shapes IA, density, and visual rhythm before copywriting:
1. **Navigation & Entry Scannability**: Use concise, unambiguous 2–5 char action/category labels reflecting how Chinese users browse and verify reliability (e.g., direct capability tabs, transparent pricing/quota tiers, real case proof, instant sandbox or booking paths).
2. **CJK Information Density & Typography**: Chinese packs higher semantic density per glyph—tune paragraph measure (`~18–34 chars` narrow column / `32–42 chars` wide article), generous line-height (`1.6–1.78`), crisp upright headings (`font-style: normal` — zero faux italics), and avoid awkward dangling single characters on wrapped display lines.
3. **Idiomatic Business Tone**: Write believable, domain-specific human prose and realistic metrics tailored to local user mental models—banning empty translationese (`"赋予未来体验"`, `"解锁无限可能"`).

---

## Stage 3 — Selective Design Translation (`Adopt / Adapt / Reject` Matrix)

Every reference method or section must pass a **rational fit judgment** before entering the build spec:

| Ref Mechanism / Band | Problem It Solved | Why It Worked (or Failed) | Does Target Product Share This Need? | Decision (`Adopt` / `Adapt` / `Reject`) | Target Module & Translation Plan |
|---|---|---|---|---|---|
| e.g. Asymmetric split showcase | Separates scan index from deep preview | Cuts scroll fatigue without tiny cards | Yes (case proof vs. narrative) | **`Adopt`** | Case study ledger + live preview pane |
| e.g. 6-item fluff logo strip | Generic B2B social proof | Low specificity; adds visual clutter | No (better replaced with concrete outcome numbers) | **`Reject`** | Dropped; replaced by 3 verified workflow benchmarks |

### Selective Translation Rules
- **Adopt (`直接借鉴`)**: High-craft mechanisms (e.g., borderless hairline comparison tables, sticky narrative tracks, progressive disclosure tabs, asymmetric hero framing, scroll-scrubbed parallax/lighting, sculpted emblems) that directly solve an active UX/UI or density problem in the target product.
- **Adapt (`调整后转译`)**: Mechanics whose underlying logic is sound, but slot density, proportions, motion speed, mobile stack order, or typography must adapt to fit Chinese copy length or the target user's task flow.
- **Reject (`主动舍弃`)**: Reference fluff, decorative filler, over-cramped badges, weak contrast glass slabs, mobile navigation dead-ends, or redundant promotional blocks that add zero value to the target product. **Omitting weak/irrelevant reference noise intentionally is good design—never pad sections just to match reference `scrollHeight`.**

### Safe-Fix ≠ Effect-Downgrade Rule (`安全修复严禁降级动效与质感`)
When fixing a genuine flaw in a reference (overlapping collage photos on text, clipped top-bar CTAs, broken marquees, dense paragraphs):
1. **Fix the Geometry, Preserve the Craft**: Solve photo-text overlap via **peripheral outer-lane coordinates + `z-index` safe corridors**, NEVER by collapsing a floating borderless parallax cloud into a stiff bordered 3×3 card grid.
2. **Preserve Tactile & Direct-Manipulation Physics**: Preserve **cursor-following fluid/organic Hero reveal masks** (`<canvas>` / SVG morph cutout), **true pointer-draggable collage stills** (`cursor: grab`, momentum + drag-vs-click guard), sculptural 3D/chrome focal crests, **shared-parent cumulative sticky deck stacking** (sibling `position: sticky` rows inside one common tall parent with ascending `z-index` so cards glide *over* pinned predecessors cleanly), scroll-lit word manifestos, and clean edge-to-edge unboxed photography rather than downgrading to static 2D blocks.
3. **Respect Hero & Header Spareness**: If the reference uses a calm, transparent top bar and sparse lower-deck hero with massive edge-to-edge typography and ~40% dark breathing air, **do not inject SaaS uppercase kickers, 4-line pitch paragraphs, chunky rectangular CTA stacks, or opaque bordered header chrome.**

---

## Stage 4 (Part A) — Relational Tokens & Rhythmic Calibration

Derive a concise, meaningful CSS token architecture (`tokens.css` or CSS `:root`) calibrated to your Stage 2–3 choices:

1. **Surface Hierarchy & Color Purpose (`色彩用途与层级`)**:
   - Define primary canvas, elevated surface, inset muted surface, hairline divider (`rgba`), ink primary/secondary/muted, and strict interactive accent roles.
   - Do **not** slap shadows/borders on every block when a subtle surface shift or open margin suffices.
   - **Export-Ready `tokens.css` Hygiene**: Place core semantic custom properties inside `:root { ... }` grouped by short `/* Group */` comments (colors, fonts, layout/radius, motion) so the Hub **`设计规范 · DESIGN.md`** tab and design-point token copy button automatically parse them into `DESIGN.md`, `Tailwind v4`, `CSS Variables`, and W3C `Design Tokens` JSON.
2. **Typographic Scale, Weight & CJK Vector Mandate (`字阶、字重与矢量字库强校验`)**:
   - Isolated HTML pages (`sites/<slug>/index.html` and standalone design-point demos) **MUST explicitly load crisp vector fonts** (`Noto Sans SC` / `Noto Serif SC` + `Space Grotesk` / `Inter` / `JetBrains Mono`) via Google Fonts `<link>` in `<head>`—never relying on unimported local names that fall back to pixelated bitmap fonts (`Unifont`) in Linux headless browsers, and never inserting `@import "tailwindcss";` into plain CSS files loaded via `<link>`.
   - Match the reference's weight discipline: if the reference relies on poised `400/500` Swiss grotesque display numerals and giant titles, do **not** muddy them with cramped `700/800` heavy weights.
3. **Rhythmic Spacing Tokens (Not Uniform Padding)**:
   - Define internal module gutters, generous dark/open showcase zones, sticky row travel corridors, and reading container widths so open atmospheric bands and dense operational zones contrast rhythmically—without manufacturing giant hollow empty gaps or squeezing a `10,000px` editorial pace into a cramped `7,000px` strip.
4. **Kinetic & State Tokens**:
   - Define `--ease-spring` / `--ease-expo`, continuous scroll-scrubbed drivers (parallax speeds, word-illumination thresholds, sticky card stacking), marquee track speed, and `@media (prefers-reduced-motion: reduce)` fallbacks.
   - **Sticky Rule**: Ancestors of `position: sticky` nodes MUST use `overflow-x: clip`, never `overflow-x: hidden`.
5. **Anti-AI-Slop Editorial Photography Mandate (`去 AI 味实拍级美术指导`)**:
   - Never prompt generic AI stock scenes ("team smiling & pointing at monitors", "symmetrical workbench full of tools", "neon teal-orange rim glow", "HDR hyper-sharp CGI textures", or legible/gibberish screen UI inside photos—UI lives in DOM, photography captures physical space & material).
   - Specify physical camera/film optics (`Hasselblad 500C/M Planar 80mm`, `Mamiya 7 II 65mm + Portra 400`, `Leica M6 35mm + Ilford HP5`, `Phase One Macro`), **single calm focal subject with 35–45% breathing negative space**, single directional overcast/window light, and tonal alignment with the site's light/dark polarity. Record prompt specs in the host asset manifest (`src/data/image-manifest.json` when present).
