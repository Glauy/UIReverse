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
| **Zone 1 · Direct Clone / Same-Industry Translation** | Same exact product & industry merely rebranded into Chinese (`Notion → 中文团队笔记`, `UI8 → 中文 Figma 市场`, `Longeva 长寿诊所 → 中文抗衰长寿诊所`, `Cabino 山居木屋 → 莫干山木屋民宿`, `Provence 厨卫定制 → 中文餐厨卫浴工作室`). | **FORBIDDEN** (still feels identical to source!) |
| **Zone 2 · Isomorphic Adjacent Shift (1–2 degrees cross-industry)** | **Leaves the literal source industry completely**, while transferring the **exact UX loop, emotional rhythm, and visual slots** into a distinct neighboring vertical (`Notion → 影视剧组制片工作台`, `UI8 → 中文字体与包装 3D 样机市集`, `Longeva 诊断+90天干预+样本指标 → 跑者步态运动实验室 / 古典乐器恒温声学养护年保 / 伴侣宠精准鲜食实验室`, `Cabino 双栋包院+四季房价+周边探索 → 江南古运河双船泊宿 / 葡萄园复古露营双位 / 景德镇陶艺驻留双院`, `Provence 空间造作 → 独立书房声学壁柜与光影阅读空间`). | **OPTIMAL TARGET** (fresh domain + zero structural friction) |
| **Zone 3 · Over-Diverged Leap** | Jumping across unrelated chasms that clash with the layout's lightweight or digital nature (`Notion → 古建木构测绘`, `UI8 → 重型液压机械拟音`). Forces stiff terminology into sleek UI frames and fuels an LLM bias toward hardware/architecture/labs. | **AVOID** (breaks form–content fit) |

### Anti-Convergence & Industry Audit Check

1. **Zero Zone-1 Same-Industry Check (硬性换行业自检)**: Before locking a product idea, state `Source Industry` vs `Target Industry`. If both belong to the same category (`Longevity Clinic == Clinic`, `Vacation Cabin == Mountain Homestay`, `Kitchen Carpentry == Kitchen Carpentry`), **REJECT immediately** and shift 1.5 degrees sideways.
2. **Audit Existing Catalog First**: If the host repository or workspace already has previous runs (`src/data/sites.json`, `sites/`, `.ui-reverse/`), check recent verticals first so consecutive outputs do **not** cluster in already crowded spaces (neither architectural/timber/homestay tropes nor precision/medical clinic tropes).
3. **Match Reference Temperament & Workflow Topology**:
   - **Workspace / Knowledge / Productivity SaaS** → diverge into an authentic **content/knowledge/team workflow niche** (film & podcast crew pre-production, academic paper & thesis library, indie publishing & comic serialization desk, brand launch & retail pop-up planner, culinary R&D & menu costing workspace).
   - **Digital Design & Creative Marketplace** → stay inside **vibrant digital-creative trades** (CJK display typefaces & packaging mockups, cinema photography LUTs & lighting rigs, 3D apparel patterns & cloth shaders, broadcast motion graphics & podcast packs, digital brush & game UI kits).
   - **Diagnostic Coaching / Subscription Retainer** → shift away from human clinics into **sport biomechanics, musical instrument luthier care, specialty coffee/tea roasting calibration, pet nutrition programs, or acoustic/lighting studio tuning**.
   - **Boutique Stay / Experiential Retreat (2-unit / seasonal)** → shift away from generic mountain cabins into **converted canal boathouses, vineyard airstream retreats, potter-in-residence kilns, stargazing desert domes, or sailing charter vessels**.
   - **Curated E-Commerce / Lifestyle Brand** → rotate across **Tea/Pantry/Bakery, Skincare/Fragrance, Apparel/Footwear/Jewelry, Pet Living, Film/Books/Music, Running/Cycling, Craft Instruments**.
4. **Domain Mechanics & Metric Stress-Test (物理逻辑与指标自检 — 严禁形神错位)**: List the reference's 3–5 concrete operational mechanics/metrics (e.g., *97% living survival rate + light measurement + pet-safety*, or *48h weekly doorstep laundry bag + per-item transparent ledger*) and verify each one maps **literally and credibly** onto the Zone-2 product:
   - Never map biological life, humidity/sunlight vitals, or living survival guarantees onto inanimate objects (such as framed prints, furniture, or hardware).
   - Never map high-frequency weekly household pickup/bag subscriptions onto low-frequency one-off repairs unless the service genuinely solves an ongoing bulky-household chore.
5. **Batch Cross-Site Differentiation Check (多站点同批防撞脸)**: Whenever dissecting 2+ reference URLs in one turn or adding consecutive cards to a gallery, explicitly verify side-by-side contrast across **Hero Surface Mode**, **Header Topology**, **Primary Hue + Surface Tint**, **Photography Lighting**, and **Target Industry** so adjacent cards cannot resemble templates of one another.
6. **Zero Forced Gravity Check**: Ask *"Would a designer immediately see BOTH a genuinely new domain AND a natural home for every UI metric, cadence, and visual slot?"*

### Carrier Definition & Mapping

1. Select a Zone-2 **isomorphic adjacent vertical or sharp sub-domain** that passes the Zero Zone-1 Check and fits catalog diversity.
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

## Phase 4 — Design Token Foundation & Anti-Cloned-Canvas Rule (Required)

Before writing UI code, establish a minimal, coherent token set grounded in the **relational proportions** observed in Phase 1.2:

- **Color (Polarity Lock + Brand Hue/Tint Rotation)**: Preserve the reference's overall canvas **polarity** (Light Editorial vs. Nocturnal Dark Stage) and contrast calibration, **but actively replace exact brand hues and surface tints**. Never repeat pale cream-beige (`#fbf9f0` / `#f4f0e8` / `#fbf6e9`) verbatim across back-to-back light-polarity builds—rotate naturally across **chalk white, cool alabaster (`#F3F5F8`), mist slate (`#EEF2F4`), crisp stone, or warm clay** paired with fresh ink/accent tones (`e.g. midnight track navy + vermilion`, `canal indigo + ochre`, `espresso plum + olive`) so adjacent gallery cards look unmistakably distinct.
- **Audience & Trust Temperament Alignment (先懂原站受众与商业定位再发散)**: Before finalizing any Zone-2 vertical, identify the reference site's **exact buyer persona, price tier, and trust mood** (e.g., calm 1-on-1 diagnostic retainer for discerning urban professionals vs. playful community). Never push a serene quiet-luxury UI into contrived lab gimmicks or jarring startup buzzwords—keep the diverged brand genuinely believable for the exact audience mindset.
- **Anti-Cliché Subject & Photography Guardrail (严禁默认套进“暖木禅意会所风”)**: Never default unrelated verticals (e.g., fitness/sport labs, waterfront retreats, SaaS, medical tech) into warm beige wood-paneled tea rooms or soft Songti poetry photography. Art-direct each site's visuals, material textures, and CJK typographic voice to belong authentically to its own industry.
- **Anti-Chinese-AI-Typography & Copy Rules (彻底杜绝“一眼 AI 模板味”四宗罪)**:
  1. **Zero CJK Faux-Italic (`<em>` 不得斜体倾斜汉字)**: Never apply `font-style: italic` to Chinese characters (`无伤步态` / `每一餐鲜食` look machine-tilted and cheap). In Chinese headings, achieve emphasis strictly via upright weight (`400` regular refined Songti/sans) and restrained muted accent color (`font-style: normal`).
  2. **2-Line Hero Headline & Zero Lone Orphan Character**: Match the reference H1 visual compactness (`8–16 Chinese chars`, balanced intentionally across `1–2` crisp lines—never wrap onto 3 lines with a lone dangling character like `"食。"` or `"间。"`).
  3. **Authentic Human Copy & Real Brand Naming**: Ban `[PINYIN ALLCAPS] · [XX工坊/食研所]` template naming, ban `[A]不是宿命。用[B]校准[C]。` antithesis formulas, and ban `"专为拒绝……的……打造："` AI sales pitches. Write plain, grounded, restrained founder/advisor prose matching the reference word count.
  4. **Native Reference Button Precision**: Match the reference button's sleek silhouette and subtle hairline arrow (`10px`) instead of adding bloated filled circular ball badges inside buttons.
- **Above-the-Fold Fingerprint Balance**: Avoid excessive top padding (`15rem+`) that pushes the hero's signature data ledger or cards below `800px`; ensure each site's structural signature (stat strips, badges, asymmetric framing) is clearly visible in the initial viewport frame.
- **Typography (Relational Scale + CJK Font Voice Diversity)**: Never default every light-editorial build to `Noto Serif SC` weight 600 bold everywhere. Match font character and **light refined weight (`400`)** where the reference uses quiet luxury (`Instrument Serif` / `Cormorant Garamond` regular 400) while keeping the H1-to-body ratio locked.
- **Spacing**: base unit and vertical section rhythm matching the reference's breathing room
- **Radius**: maximum 2–3 levels (keep `0` or crisp hairline where the reference is editorial/borderless)
- **Shadow**: 0–2 levels (do not add shadows if the reference relies on flat surface contrast)
- **Motion & Interaction**: exact duration tokens + easing calibrated to the preserved Design Points (never fall back to a generic 150–300 ms guess if the reference uses slow linear marquees or snappy springs)

Tokens may be expressed via Tailwind v4 `@theme` / utility classes or CSS custom properties (`tokens.css`).

**Quick mode output:** `tokens.css` (optional) and a token section in the report.

**Workspace mode output:** `runs/<run-id>/product/design/tokens.json` and `tokens.css`.
