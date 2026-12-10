# 04 — Divergence, Product Carrier & Tokens

Read this after the dissection. In **Quick mode**, the product definition and tokens go into the report and code. In **Workspace mode**, they live in `runs/<run-id>/product/`.

## Core Philosophy: The Painter Analogy & Content Carrier

> Just like a painter studying a masterwork: copying individual brushstrokes only produces a flat imitation; understanding **composition, light-and-shadow contrast, spatial rhythm, and brushstroke energy** lets you paint an entirely new subject with equal mastery.

**The diverged product is a content carrier for the reference site's UX/UI, Information Architecture, and visual grammar.**  
You change the subject matter (industry, brand, copy, imagery, domain data) completely—**not** by scrambling the reference's proven Hero geometry, borderless discipline, or section pairing into a generic web template.

## Divergence Boundary (Preserve / Adapt / Replace)

| Layer | Action | What belongs here |
|-------|--------|-------------------|
| Experience, IA & Visual Grammar | **Preserve** | **Header/Footer & Hero geometry**, **section cadence (`S1..Sn`) & pairing**, **color polarity & surface contrast mood** (light-paper vs. dark-stage + accent cadence), **container boundary policy** (borderless editorial vs. carded surfaces), **relational type scale** (H1/body contrast ratio), **card slot budget**, and the **3–6 Signature Design Point Regions (设计点区域)** with their interaction mechanics & motion feel |
| Carrier Semantics & Fallbacks | **Adapt** | Mapping domain labels, conversion copy length, and data fields into the preserved structure; mobile/touch responsive reflow; `prefers-reduced-motion` and accessibility fallbacks |
| Subject Matter & Brand Skin | **Replace** | Vertical/industry, product name, narrative copy, photography/illustration assets, logo/mark, **specific brand hue palette & font family selection** (keeping the reference's light/dark polarity and contrast calibration intact) |

### Explicit Anti-Regression Rules (Forbidden "Adaptations")

Do **NOT** mistake template destruction for "divergence":

- **Never collapse a Centered Atmospheric Hero into a 2-column Split Hero** to look "different."
- **Never flip canvas polarity** (e.g., turning a warm off-white editorial site dark, or turning a nocturnal dark stage into flat white SaaS cards) unless explicitly requested.
- **Never inject unrequested eyebrow/kicker pill badges** above headlines when the reference uses clean open typography.
- **Never wrap borderless editorial sections (e.g., open 3-column value blocks, horizontal text strips) inside bordered, rounded, shadowed cards.**
- **Never downgrade typographic category/tag word-clouds into uniform bordered pill buttons.**
- **Never exceed the reference item's element-slot budget** (e.g., adding extra corner tags, hover chips, or stat badges onto clean 3:4 image cards).
- **Never clutter a minimal reference top bar** with extra toolbar buttons unless explicitly required—fold secondary controls cleanly so header cadence survives.
- If a distinctive experience or region is adjusted or dropped, record the exact reason. **Silent loss is failure.**

---

## Phase 3 — Define the New Product Carrier

### The Adjacent Divergence Principle (同构近邻发散原则 · 避免套皮与过度偏离双陷阱)

Every high-performing site's layout, slot count, filter axes, and tone grew organically out of its own industry workflow. Divergence **must** create a distinct original product—never a translated reskin—**yet jumping too far into an unrelated industry creates Form–Content Friction (界面皮肤与业务灵魂打架)**. Operate strictly inside **Zone 2**:

| Divergence Zone | Definition | Verdict |
|---|---|---|
| **Zone 1 · Direct Clone / Reskin** | Same broad & exact product (`Notion → 中文团队笔记`, `UI8 → 中文 Figma UI 套件市场`). | **FORBIDDEN** (no product originality) |
| **Zone 2 · Isomorphic Adjacent / Specific Sub-Vertical (1–2 degrees away)** | Shares the **same UX workflow gravity, audience sophistication, and buyer/user loop**, while carving out a fresh, concrete vertical niche, medium, or brand positioning (`Notion → 播客/影视分镜制作协同中枢 / 高校科研与阅读第二大脑 / 消费品牌门店企划工作台`, `UI8 → 中文字体排版与品牌包装 3D 样机市集 / 摄影胶片 LUT 与灯光工程库 / 独立游戏立绘与动效片头资产店`, `Daylight → 护眼墨水屏桌面阅读伴侣 / 低蓝光桌面读写灯`, `Good Garms → 东亚本土银盐人像写真与暗房版画选品店`). | **OPTIMAL TARGET** (zero friction, authentic utility) |
| **Zone 3 · Over-Diverged Leap** | Jumping across unrelated chasms that clash with the layout's lightweight or digital nature (`Notion → 古建木构测绘`, `UI8 → 重型液压机械拟音`, `Daylight → 建筑天窗工程`). Forces stiff terminology into sleek UI frames and fuels an LLM bias toward hardware/architecture/labs. | **AVOID** (breaks form–content fit) |

### Anti-Convergence & Industry Audit Check

1. **Audit Existing Catalog First**: If the host repository or workspace already has previous runs (`src/data/sites.json`, `sites/`, `.ui-reverse/`), check recent verticals first so consecutive outputs do **not** cluster in already crowded spaces (especially *architecture/timber restoration, precision metrology, industrial power grids, titanium hardware, or wet labs*).
2. **Match Reference Temperament & Workflow Topology**:
   - **Workspace / Knowledge / Productivity SaaS** → diverge into an authentic **content/knowledge/team workflow niche** (film & podcast crew pre-production, academic paper & thesis library, indie publishing & comic serialization desk, brand launch & retail pop-up planner, culinary R&D & menu costing workspace).
   - **Digital Design & Creative Marketplace** → stay inside **vibrant digital-creative trades** (CJK display typefaces & packaging mockups, cinema photography LUTs & lighting rigs, 3D apparel patterns & cloth shaders, broadcast motion graphics & podcast packs, digital brush & game UI kits).
   - **Curated E-Commerce / Lifestyle Brand** → rotate within **relatable high-frequency consumer & cultural goods** (Tea/Pantry/Bakery, Skincare/Fragrance, Apparel/Footwear/Jewelry, Pet Living/Home, Film/Books/Music, Running/Tennis/Cycling, Family/Education, Travel/Events).
   - **Consumer Hardware / Calm Tech** → keep hardware carriers scaled to **personal, human-scale everyday devices** unless the reference explicitly is industrial infrastructure.
3. **Zero Forced Gravity Check**: Ask *"Would a designer or product manager immediately feel this product belongs organically inside the reference site's IA and UI slots?"* If it feels bolted on or overly heavy, pick a closer Zone-2 adjacent niche.

### Carrier Definition & Mapping

1. Select a Zone-2 **isomorphic adjacent vertical or sharp sub-domain** that fits the reference's IA rhythm, emotional lightness, and catalog diversity.
2. Define:
   - Product name
   - One-sentence positioning
   - Core value loop (must map cleanly to the reference's core loop)
   - Primary use cases
   - Target user
3. Map the reference's **locked IA skeleton (Phase 1.2)** onto the new product's content structure while preserving spatial geometry and container discipline.

### Content Role & Region Mapping

Map the reference's content roles and spatial regions cleanly: e.g., *"centered manifest + 4-col opposing vertical lookbook"* becomes *"centered botanical skincare ethos + 4-col opposing vertical ritual archive"*; *"stacked live workspace + teamspace tabs"* becomes *"live film-crew pre-production desk + cinematography/casting/wardrobe tabs"*; *"dark 4:3 asset grid + all-access pass"* becomes *"CJK font & packaging 3D mockup vault + studio pass"*. Preserve both the **rhetorical job** and the **regional form**.

### Design Point Convergence Map (反逼靠拢契约)

For every Design Point Region marked **Preserve** or **Adapt**, define:

- Where it lives in the page cadence (matching the reference's section role & geometry).
- Its preserved visual/container constraints (borderless vs. carded, aspect ratio, slot limit).
- What the user manipulates or experiences (trigger, feedback, timing/easing).
- How the new vertical's content populates it without overflowing or breaking proportions.
- How it adapts on mobile and `prefers-reduced-motion`.

**Region-First Convergence Rule:** Whenever building reusable assets (Workspace mode or Design-Point-enabled project deliverables), build and verify each **Design Point's isolated live region demo (`demo/index.html`)** *before or alongside* full-page assembly. Assembling the final product page from verified Design Point modules prevents generic-template drift and forces the finished page to stay faithful to the reference's best UX/UI regions.

**Quick mode output:** product definition + IA/content role map + Design Point convergence map in the report.

**Workspace mode output:** `runs/<run-id>/product/product.md`, `work/06-new-product.md`, `work/07-translation-map.md`, and `product/design/translation-map.md`.

---

## Phase 4 — Design Token Foundation (Required)

Before writing UI code, establish a minimal, coherent token set grounded in the **relational proportions** observed in Phase 1.2:

- **Color**: canvas/background, elevated surface, foreground ink, muted text, accent, accent-soft, 1px hairline border
- **Typography**: brand-new font family pairing aligned to the genre, **relational size scale** (preserving H1-to-body and H2-to-body contrast ratios), weights, line heights, letter-spacing
- **Spacing**: base unit and vertical section rhythm matching the reference's breathing room
- **Radius**: maximum 2–3 levels (keep `0` or crisp hairline where the reference is editorial/borderless)
- **Shadow**: 0–2 levels (do not add shadows if the reference relies on flat surface contrast)
- **Motion & Interaction**: exact duration tokens + easing calibrated to the preserved Design Points (never fall back to a generic 150–300 ms guess if the reference uses slow linear marquees or snappy springs)

Tokens may be expressed via Tailwind v4 `@theme` / utility classes or CSS custom properties (`tokens.css`).

**Quick mode output:** `tokens.css` (optional) and a token section in the report.

**Workspace mode output:** `runs/<run-id>/product/design/tokens.json` and `tokens.css`.
