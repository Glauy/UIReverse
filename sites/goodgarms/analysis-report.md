# SHIYING 拾影集 — Good Garms 深度逆向分析与跨领域重构报告

- **参考网址 (Reference URL)**：`https://www.goodgarms.com/`
- **站点标识 (Site Slug)**：`goodgarms`
- **产品定位 (Product Carrier)**：**拾影集 SHIYING** — 东方日常人像写真、120 银盐暗房印相与棉浆无酸典藏版画策展选品平台（纯粹采用东亚审美影像与中文消费语境，无任何欧美模特）
- **分析模式**：Quick Mode（单独模式，按要求未创建 `.ui-reverse/` 工作区；独立产出于 `/sites/goodgarms/`）
- **生成时间**：2026-12-10

---

## Phase 0 — 原站产品与内容上下文 (Product & Content Context)

1. **站点类型**：道德消费策展导购电商（Curated Sustainable Fashion Directory）
2. **商业目标与核心转化**：把原本“费时查供应链、难以甄别真实环保品牌”的高阻力购物决策，转化为“可一眼看懂透明标准、逛得轻松”的策展选品导流（并通过 5% 佣金捐助计划强化情感共鸣）。
3. **目标受众与意图**：想“少买但买好”（*Buy less, buy better*）的审美消费群体；既反感硬核说教，也不信任廉价流量榜单。
4. **内容矩阵与角色**：
   - `Split Hero + Opposing Vertical Loops`（价值观宣示 + 视觉样本流动） → `Why Good Garms?`（三大策展理由 + 手绘下划线） → `New In / Featured`（左右渐隐滑轨 + 悬停双图翻看） → `Shop by Category`（带件数角标的分类胶囊星云） → `Deep Plum Quality over Quantity`（深紫色强反差公益闭环） → `Articles`（材质科普） → `Brands Marquee & Quote`（合作品牌与真实推荐） → `Transparency FAQs`（盈利透明度拆解） → `Get the goods 👌`（邮箱通讯）。
5. **信任设备**：不接受品牌买榜、公开佣金比例与 5% 公益捐赠流向、第三方材质认证依据及实名社交赞誉。
6. **核心优化方向**：消解筛选疲劳（Curation Relief）与交易透明度信任（Radical Transparency）。

---

## Phase 1 — 八维专业逆向解构 (8-Dimension Dissection)

### 1. 信息权重与视觉层级 (Information Architecture & Visual Weight)
- **观察 (`observed`)**：每一板块明确只做一件事。最显著的层级手段是在同一句大标题内穿插三种截然不同的视觉形态：实心深梅紫 `#3e012f` + **空心描边字（`.is-outline`）** + 墨绿色点睛（`#00574e`）。
- **设计意图推测 (`inferred`)**：当品类信息很多时，实心粗衬线加上适度的镂空描边能在极大字号下显得既饱满又“透气”，避免页面压迫感。

### 2. 空间节奏与呼吸感 (Spatial Rhythm & Breathing)
- **观察 (`observed`)**：全程依托极温润的奶杏白（`#fefaf1`）与象牙白（`#fefdfb`）交替铺陈，由 `1px rgba(0,0,0,0.1)` 细线隔断；横向商品带两侧采用渐隐遮罩留白。
- **压力测试**：如果把卡片背景改成纯灰或把所有分类堆成密集小表格，手工艺策展集的温润温度会立刻消失。

### 3. 对比精度 (Precision of Contrast)
- **观察 (`observed`)**：放弃大俗的黑配白或高饱和霓虹，采用“奶杏纸底 `#fefaf1` × 深梅紫墨 `#3e012f` × 植物苔绿 `#00574e` × 番木瓜浅橘 `#fcefd5`”的精妙冷暖调和。只在页面 60% 处的 `Quality over quantity` 板块用整块深梅紫 `.background-color-indigo` 做戏剧性明暗翻转。
- **设计意图推测 (`inferred`)**：既有食品级包装纸般的温柔亲和力，又有足够清晰的行动力锚点（`.button-primary` 固定使用 `#00574e`）。

### 4. 组件完备度与状态逻辑 (Component Completeness & State Logic)
- **观察 (`observed`)**：商品卡片具备“Resting 主图 ↔ Hover 细节/副图”平滑叠化；分类胶囊具备数字角标及选中态；手风琴与表单均有清晰 Focus 圈（`3px solid #3e012f`）和成功回馈提示。

### 5. 微交互与时间维度 (Micro-interactions & Time Dimension)
- **观察 (`observed`)**：Hero 右侧双列 `3:4` 竖向图片流分别向上（`.move-up`）和向下（`.move-down`）连续无缝错位滑移，带来“陈列柜画册不断翻动”的生命力，且悬停即可暂停细看。商品卡片切换锁定在精准愉悦的 `0.35s` 透明度渐显，主按钮搭配 `cubic-bezier(.165,.84,.44,1)` `-2px` 上浮。

### 6. 内容与界面贴合度 (Content–Interface Fit)
- **观察 (`observed`)**：以 `3:4` 竖向肖像黄金比例作为核心摄影框，非常适合人像写真、接触印相小样与装裱画作的纵深展示；即便标题采用中英文长句也不会挤压排版骨架。

### 7. 一致性与刻意打破 (Consistency & Conscious Breaks)
- **观察 (`observed`)**：卡片与按钮统一定格在 `0.75rem (12px)` 与胶囊 `48px` 圆角；刻意通过 `Why` 下的有机手绘波浪线 SVG 以及深梅紫反色中段打破浅色阅读疲劳。

### 8. 品牌与情绪基调 (Brand & Emotional Tone)
- **观察 (`observed`)**：不靠炫技 3D，而用温润奶杏底色、镂空古朴衬线、手绘波浪线与实话实说的透明问答建立起“独立选品买手店好友”般的可信赖感。

---

## Phase 1.5 — 标志性体验清单 (Signature Experience Inventory)

| ID | 体验模式 (Pattern) | 位置 | 触发条件 | 视觉/交互反馈 | 时序与缓动 | 设计目的 | 决策 |
|----|---------------------|------|----------|--------------|------------|----------|------|
| E01 | 双列反向无限竖向画廊 (`move-up / move-down`) | Hero 右侧 | 自动轮播 / Hover 暂停 | 左列 3:4 东亚肖像向上、右列向下来回无缝错动，带上下渐隐遮罩 | 24s / 26s `linear` | 首屏即展示丰富摄影质感却不占横向高度 | **Preserve** |
| E02 | 空心描边字 (`.is-outline`) + 有机手绘波浪下划线 | Hero / Why / Deep Plum | 静态排版与标题锚点 | 古典粗衬线中特定词呈透明镂空描边或配手绘弧线下划线 | — | 营造轻量且具印刷画册感的高识别视觉钩子 | **Preserve** |
| E03 | 商品双图悬停交叉叠化 (`image-1 ↔ image-2`) | New In 与分类网格 | Hover 卡片 | 从成品人像/装裱框平顺淡入银盐接触印相原片、双反相机或装裱背面细节 | `350ms ease` | 让用户“像翻看实体样册背面”一样验货 | **Preserve** |
| E04 | 带件数上标的分类胶囊星云 | Categories | 点击分类标签 | 每个质感分类右侧带绿色角标件数（`14 / 9 / 11`），点击即时筛选下方档期与版画 | `220ms ease-gg` | 一眼感知各品类藏品密度并实现零门槛过滤 | **Preserve** |
| E05 | 深梅紫 `.is-outline-inverted` 公益闭环暗段 | How It Works | 滚动入场 | 页面从奶杏白突然切入 `#3e012f` 深梅紫搭配奶油描边大数字 `01 / 02 / 03` | — | 以强烈明暗反差锚定“5% 佣金反哺暗房”品牌承诺 | **Preserve** |
| E06 | 套系选配抽屉与选片清单 (`Selection Bag`) | 点击任意卡片 / 顶栏清单 | Click | 右侧滑出双图实拍细节、胶片材质溯源、规格切换、实时加入选片袋并自动按 5% 核算暗房保育金 | `340ms cubic-bezier` | 把静态展示站闭环为中文可实操的预约与电商下单流 | **Adapt** |

---

## Phase 2 — 提取决策原则 (5–8 Decision Principles)

1. **策展去噪取代全量堆砌律**：真正高级的选品电商不堆叠成百上千个粗糙 SKU，而是用清晰的分类角标与严格的入驻审计帮买家提前减负。
2. **一图正面展示 + 一图背面验货律**：在摄影与实物电商领域，只给精修摆拍远远不够，必须通过悬停即现的接触印相条/相纸工艺图消除信息不对称。
3. **奶杏温润基底 + 单色高反差中段打破律**：全站以高舒适度暖奶油纸面为主，但在中段通过一次纯粹深梅紫 `#3e012f` 反色区重置读者注意力。
4. **实心、镂空与墨绿的文字表情三角律**：标题依靠“深梅紫实心字 + `.is-outline` 镂空描边 + 苔绿高亮”构建印刷排版张力。
5. **透明化即是最高转化力律**：不回避如何抽佣与怎么保证底片原图，通过专设 `Transparency` QA 与实时公益金额核算建立长期复购信赖。

---

## Phase 3 — 新产品定义、内容映射与机制转译

### 新产品定义：`拾影集 SHIYING`
- **目标群体与审美边界**：面向注重自然审美与胶片长久质感的中文用户（独立设计师、都市家庭、文艺爱好者与家居画作藏家），**全站摄影素材统一采用本土东亚与中式建筑光影形象，严格禁止欧美人物出现**。
- **商业闭环**：Browse 3:4 胶片人像风格 → 悬停对照银盐底片小样 → 按画幅/用途筛选 → 选定档期或棉浆无酸挂画装裱规格 → 加入「选片清单」生成专属预约需求单。

### 内容角色映射 (Content Role Mapping)
| 原站内容角色 (Good Garms) | 新产品内容映射 (拾影集 SHIYING) |
|---------------------------|--------------------------------|
| Sustainable Everyday Essentials | 120 银盐自然光人像写真档期 + 棉浆无酸摄影版画 |
| 伦敦买手对服装供应链透明审计 | 28 间中国独立暗房“不磨皮、送全底片、明确胶卷化学流程”审计 |
| `Clean Clothes Campaign` 5% 公益捐赠 | 每季佣金 5% 定向反哺中国社区传统老暗房与老相机修缮基金 |
| Viscose vs Lyocell 环保面料科普 | 100% 棉浆无酸相纸保质期、Portra 400 vs 黑白银盐东亚肤色表现手记 |
| Filippa K / Nudie Jeans 合作品牌跑马灯 | 林溪暗房、木格光室、山外庭院、栖山版画等本土合作工作室名录 |

---

## Phase 4 — 设计令牌体系 (Design Tokens)
严格提取原站 `:root` 定义并收编于 `/sites/goodgarms/tokens.css`：
- **核心色板**：`--floral-white: #fefaf1`、`--off-white: #fefdfb`、`--papaya-whip: #fcefd5`、`--wheat: #fae5b9`、`--seashell: #fcebe3`、`--indigo: #3e012f`、`--dark-slate-grey: #00574e`、`--red: #c23a51`。
- **字体排印**：古朴高张力衬线 `Fraunces / Noto Serif SC`（驱动 `.is-outline` 空心字）搭配高可读现代无衬线 `Plus Jakarta Sans / PingFang SC`。
- **关键圆角与曲线**：`0.75rem (12px)` 主容器/按钮、`48px` 分类胶囊、`0.25rem` NEW 徽章；核心缓动 `cubic-bezier(0.165, 0.84, 0.44, 1)`。

---

## Phase 5 — 双语策略与视觉合规 (Bilingual & Visual Discipline)
- 支持一键实时切换 `zh-CN` / `EN`，默认加载中文语境；人民币定价（`¥1,880` 等）与美元（`$265` 等）随语言状态自动联动换算。
- 全站所有 6 组专属摄影图片资产均由本地高精度生成并存放在 `/src/assets/images/`：
  1. `shiying_courtyard_portrait_a`（中式白墙竹影女像 120 胶片）
  2. `shiying_studio_portrait_b`（木格暖窗东亚青年男像）
  3. `shiying_darkroom_prints`（暗房明胶银盐东亚人像接触印相原片 + 黄铜放大镜）
  4. `shiying_tea_couple_portrait`（江南水廊棉麻夫妻茶席实拍）
  5. `shiying_ceramic_frames`（浅胡桃木框山水版画与棉麻手装书）
  6. `shiying_analog_camera`（Rolleiflex 120 双反、Neopan 400 胶卷与白棉护手手套）
  完全满足 **“无任何欧美形象”** 与本土中文质感要求。

---

## Phase 6 — 验证清单 (Validation Checklist)

- [x] **信息权重**：每屏聚焦单一决策动作，依托空心描边字 `.is-outline` 与墨绿高亮形成轻松主次关系。
- [x] **空间节奏**：奶杏白、象牙白与深梅紫交替流畅，横向带渐隐遮罩透气自然。
- [x] **对比精度**：全盘继承 `#fefaf1 / #3e012f / #00574e / #fcefd5` 高审美选品配比。
- [x] **组件状态**：涵盖双图悬停切换、角标分类胶囊过滤、规格选配抽屉、实时选片袋统计及手风琴 FAQ。
- [x] **动效校准**：反向双列竖排 Hero 循迹平滑且支持悬停暂停及 `prefers-reduced-motion` 关闭动画。
- [x] **图像主题合规**：6 组图片全部严格呈现东亚本土人像与暗房物料，零欧美形象。
- [x] **模式与代码分层**：Quick Mode 独立交付于 `/sites/goodgarms/`（无多余工作区文件夹），拆分为 `tokens.css` / `styles.css` / `index.html` / `main.js` / `analysis-report.md`，中英双语完备。
