# PULSEPATH 脉准医疗器械合规注册所 — Visaro 深度逆向与体验重构报告

- **参考网址 (Reference URL)**：`https://visaro-wbs.framer.website/`
- **站点标识 (Site Slug)**：`visaro`
- **产品定位 (Product Carrier)**：**PULSEPATH 脉准医疗器械合规注册所** — 面向高端有源手术设备、生物植入耗材与 AI 辅助诊断软件（SaMD）的 NMPA 三类、FDA 510(k) 与 EU MDR 一站式临床及法规准入平台
- **生成时间**：2026-12-10
- **执行模式**：Quick Mode（遵循 `/.agents/skills/premium-ui-reverse/SKILL.md` 及 `/AGENTS.md`）

---

## Phase 0 — 原站产品与内容上下文 (Product & Content Context)

1. **站点类型**：高客单价跨国专业服务品牌站 / 精准合规咨询漏斗（Visaro Visa & Immigration Agency）
2. **商业目标与核心转化**：破除申请人对“拒签/补正耗时”的不安，通过诊断归因与透明报价引导其预约 30 分钟免费预审（`Book free consultation`）。
3. **目标受众与意图**：高技术人才、跨国就业者与家庭团聚申请人；最核心焦虑是**时间窗口不可控**与**因材料瑕疵导致拒签延误**。
4. **内容矩阵与角色**：
   - `Nav`（稳重分流） → `Hero`（权威背书 + `mm-pulse` 实况放行条） → `Guidance (7/10)`（精准痛点归因诊断） → `Visas / Scope`（核心业务边界） → `Approval (HERE → THERE)`（信任桥 + 黑卡快约） → `Steps (Step-Green)`（透明可控的四步法） → `Testimonials (Flip Spotlight)`（4.9 分口碑与可翻转实战档案） → `Visa Route`（可按国别/类别检索路径） → `Contact Intake`（完整建档表） → `Pricing`（三档透明收费） → `FAQs`（消解疑虑） → `Bottom CTA / Footer`。
5. **信任机制**：2010 年老牌、OISC 最高监管等级、实时更新获批滚动名单、7/10 量化归因统计、4.9 分实名证言与透明不隐藏的阶段费用。
6. **核心优化指标**：专业可信度（Credibility）与首触即约的预审转化（Action）。

---

## Phase 1 — 八维专业逆向解构 (8-Dimension Dissection)

### 1. 信息权重与视觉层级 (Information Architecture & Visual Weight)
- **观察 (`observed`)**：采用极克制的单一视觉重心控制。首屏左文右图明确分隔；诊断区由硕大的 **`7 / 10`** 数字确立压迫级锚点；价格区通过中间黑底全案卡确立“主推焦点”。
- **设计意图推测 (`inferred`)**：重决策服务最怕平铺直叙造成认知麻木。利用“巨字数字 + 单色高频强调”将访客视线牢牢牵引到每屏的核心结论。

### 2. 空间节奏与呼吸感 (Spatial Rhythm & Breathing)
- **观察 (`observed`)**：弃用冷冰冰的纯白 `#fff` 背景与医院蓝绿，而是建立在暖亚麻 `#faf7f3` 与温暖灰砂 `#f2eee8` 纸基之上，板块间距充裕（80–120px）。
- **设计意图推测 (`inferred`)**：暖调纸面纹理与宽阔留白先在潜意识中降低“行政合规”带来的焦虑感，建立顾问室对话般的从容感。

### 3. 对比精度 (Precision of Contrast)
- **观察 (`observed`)**：表面对比（`#faf7f3` 与 `#f2eee8`）极其克制；而把高反差全数留给三类明确语义——赤陶橙 `#e8703a`（行动与警示聚焦）、深炭黑 `#1f2022`（权威卡片）、鼠尾草绿 `#7c9a7a`（合规放行与步骤完成态）。
- **设计意图推测 (`inferred`)**：不依赖刺眼纯色，做到“低底噪 + 精准功能色聚焦”。

### 4. 组件完备度与状态逻辑 (Component Completeness & State Logic)
- **观察 (`observed`)**：具备完善的标签过滤、交互式发补因果行高亮（`ID 01–06`）、`Step-Green` 激活高亮、可翻转证言卡（`Flip`）、手风琴及表单估算反馈。

### 5. 微交互与时间维度 (Micro-interactions & Time Dimension)
- **观察 (`observed`)**：提取源码真实存在 **`mm-pulse`** 关键帧动画，持续于“认证中 / 实时更新”绿点脉冲；配合平顺跑马灯与 `0fr → 1fr` 零抖动问答展开，一切动效服务于“系统鲜活运转中”的心理确认。

### 6. 内容与界面贴合度 (Content–Interface Fit)
- **观察 (`observed`)**：混合无衬线主体与窄体斜体衬线（`Libre Caslon Text` / `Cormorant Garamond` / `Noto Serif SC`）单字点睛，无论是英文短词还是医疗器械中文专业长句均极度耐看，无截断风险。

### 7. 一致性与刻意打破 (Consistency & Conscious Breaks)
- **观察 (`observed`)**：全站坚守 `10px / 20px / 30px / 100px` 圆角及 `1px` 炭墨微细边框；但在 `Approval` 右侧和 `Pricing` 主推卡中刻意使用大面积深炭黑 `#1f2022`，并在 `Steps` 中用一整块鼠尾草绿 `#7c9a7a`（`Step - Green`）打破素色循环。

### 8. 品牌与情绪基调 (Brand & Emotional Tone)
- **观察 (`observed`)**：移除文字与 Logo 后，凭借暖亚麻纸底、赤陶橙微倾斜体、鼠尾草绿脉冲及高度有序的数据排版，仍呈现出“严谨精密、不焦虑、可托付”的高级专业顾问室格调。

---

## Phase 1.5 — 标志性体验清单 (Signature Experience Inventory)

| ID | 体验模式 (Pattern) | 位置 | 触发条件 | 视觉/交互反馈 | 时序与缓动 | 设计目的 | 决策 |
|----|---------------------|------|----------|--------------|------------|----------|------|
| E01 | `mm-pulse` 实况合规脉冲微点 | Hero / Float Badge / Dark Card | 持续运行 | 鼠尾草绿小点向外周期散发柔和光晕环，停留在“可信赖在线感” | 2.2s 无限脉冲 | 证明机构处于实时审评跟踪状态 | **Preserve** |
| E02 | 实时获批卷宗模糊遮罩跑马灯 | Hero 底部 | 自动轮播 / Hover 暂停 | 最新获批案例横滑展呈，左右采用渐变蒙版隐入背景，悬停即停 | 36s `linear` | 无声展示高频交付实绩 | **Preserve** |
| E03 | `7/10` 交互式发补原因条与纠偏处方 | Problem Diagnostic (`ID 01–06`) | 点击任意发补百分比行 | 横条百分比背景高亮切换，右侧黑底工程处方同步更新堵漏方法 | 400ms 比例延展 | 把抽象恐吓痛点转化为可工程化解决的清单 | **Preserve** |
| E04 | `HERE → THERE` 桥梁卡 + 黑卡快约 | Approval | 滚动入场 / CTA 悬停 | 左侧灰色砂纸描述现状到结果路径并配 3 指标；右侧深炭黑 4 对钩强承诺 | 280ms 按钮微抬 | 在页面中段迅速完成“为什么选我们”的临门一脚 | **Preserve** |
| E05 | `Step - Green` 鼠尾草绿步骤高亮 | Steps (`Step 01–04`) | 点击任一步骤 | 激活步骤整张卡片染为 `#7c9a7a` 鼠尾草绿与反白排版，直观标出推进重心 | 300ms 色彩过渡 | 打破四张白卡片的单调感，突出关键控制节点 | **Preserve** |
| E06 | 可翻转实战档案聚光灯 (`Flip Card`) | Client Outcomes | 点击 / Enter | 卡片在“创始人感言”与“K260412 真实审评日历审计（Day 01→Day 98）”间切换 | 即时切换重绘 | 将感性评价与硬核审评时间轴强绑定 | **Preserve** |
| E07 | 可筛选准入路径库联动表单自动预填 | Pathways (`Routes`) | 点击类别 Tab / `载入评估 →` | 按 FDA/NMPA/MDR/SaMD 筛选路径并展示周期横条，点评估自动填入下方预审表并滚动定位 | 平滑滚动 + 字段联动 | 打通信息查询到预约转化的最后一公里 | **Adapt**（增设预审周期动态计算徽章） |

---

## Phase 2 — 提取决策原则 (5–8 Decision Principles)

1. **去焦虑暖调基底律**：高风险专业决策（移民、医疗合规、涉外法律）应首选暖亚麻与砂纸底色降低情绪压迫，将冷峻色彩收束为局部功能标识。
2. **数据量化归因取代空洞焦虑话术律**：所有风险警示都必须落实到诸如 `7/10`、`34% / 28%` 等量化结构及对应实操解法。
3. **单语境高反差突破律**：只在“即刻行动邀约（Approval 黑卡）”、“关键状态卡（Step-Green）”与“主推报价”处动用深色或大面积强调色，其余区域保持高可读浅色平面。
4. **“人+档案”双重证明律**：客户感言必须配套真实审评编号、周期刻度或实时获批跑马灯，避免沦为无人格的鸡汤证言。
5. **双向信息流无缝闭合律**：从病理Scope卡片 → 路径库筛选 → 一键带参数滚动至 Intake 表单，消除访客在长页面来回查找输入的摩擦力。

---

## Phase 3 — 新产品定义、内容映射与机制转译

### 新产品定义：`PULSEPATH 脉准医疗器械合规注册所`
- **一句话定位**：面向高端有源医疗硬件、微创植入耗材与 AI 辅助诊断软件（SaMD）的 NMPA 三类、FDA 510(k) 与 EU MDR 一站式临床及法规准入平台。
- **核心价值闭环**：查看实时放行卷宗 → 点击 `7/10` 发补主因自查风险 → 在准入路径库定位目标通道 → 一键带参数预约首席工程师 30 分钟免费预审并实时获知周期窗口。

### 内容角色映射 (Content Role Mapping)
| 原站内容角色 | 新产品内容映射 |
|--------------|----------------|
| OISC 移民监管认证 | ISO 13485 体系认证 & NMPA / FDA / EU MDR 三地准入权威背书 |
| 实时签证获批跑马灯 | LumenEndo 4K 荧光内窥镜、CardioPulse AI、VascuStent 等器械今日批件滚动条 |
| `7/10` 拒签原因分布 | 医疗器械注册发补/RTA 高频主因（主等同错误 34%、EMC 28%、CER 19% 等）联动工程预审对策 |
| 四大签证业务分类 | 有源手术器械 / AI SaMD 软件 / 无源植入物 / IVD 伴随诊断四条专线工程团队 |
| Visa Route 国家路径表 | FDA 510(k) eSTAR、NMPA 创新三类、EU MDR、AI PCCP 与同品种免临床路径索引库 |
| 三档移民代办定价 | Essentials 红队审稿版 / Full Clearance 全托管 / Global Parallel 中美欧并行护航 |

---

## Phase 4 — 设计令牌体系 (Design Tokens)
定义于 `/sites/visaro/tokens.css`：
- **色彩**：`--bg-page: #faf7f3`、`--bg-surface: #f2eee8`、`--bg-charcoal: #1f2022`、`--accent-coral: #e8703a`、`--accent-sage: #7c9a7a`。
- **字体**：无衬线 `Plus Jakarta Sans` + 衬线斜体强调 `Libre Caslon Text / Noto Serif SC`，跨度 `--text-hero (90px)` 至 `--text-micro (12px)`。
- **动效**：提取源码原生 `@keyframes mm-pulse` 与 `cubic-bezier(0.22, 1, 0.36, 1)`，配合 `prefers-reduced-motion` 完整降级。

---

## Phase 5 — 双语策略 (Bilingual Strategy)
全站实现中英双语一键实时切换（`EN / 中文`），完整覆盖 7/10 诊断条及右侧纠偏方案、实时批件跑马灯、四阶段 `Step-Green`、`Flip Spotlight` 翻转卡片、路径库筛选与预审表格，确保医疗法规专业术语在两种语言下均地道精确（如 *Substantial Equivalence / 主等同器械*、*PCCP*、*CER*、*eSTAR / eRPS*）。

---

## Phase 6 — 交付物校验清单 (Validation Checklist)

- [x] **信息权重**：暖亚麻底色与 90px 大标题、7/10 硕大比例块形成极清晰主次牵引。
- [x] **空间节奏**：大间距呼吸与浅灰砂卡片容器保证高信息密度下仍显从容专业。
- [x] **对比精度**：严格遵循 Visaro `#faf7f3 / #1f2022 / #e8703a / #7c9a7a` 精确配比。
- [x] **组件状态**：发补点击条、Step-Green 切换、翻转卡片、路径标签筛选、预审表单估算及手风琴一应俱全。
- [x] **动效校准**：`mm-pulse`、悬停暂停跑马灯与 `0fr→1fr` 手风琴精准克制，支持无障碍减弱动效。
- [x] **真实内容抗压**：三类医疗硬件、EMC/10993/eSTAR 实操术语撑起页面骨肉而不撑破任何卡片高度。
- [x] **一致性与刻意打破**：统一微圆角家族，并在 `Approval` 黑卡、`Step-Green` 绿卡与中间主推报价处完成精准突破。
- [x] **情绪基调**：移除品牌名仍具备高度可辨识的临床合规顾问室精密气质。
- [x] **全面印象**：深度承袭 Visaro 真实决策逻辑，拒绝流于表面的换皮处理。
- [x] **代码分层 & 双语支持**：完整拆分为 `tokens.css` / `styles.css` / `index.html` / `main.js` / `analysis-report.md`，中英双语切换完整无死角。
