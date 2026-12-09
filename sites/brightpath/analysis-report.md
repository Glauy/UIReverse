# BrightPath Reverse Engineering & Product Re-Positioning Analysis

- **Reference Source**: `https://brightpath-wbs.framer.website/`
- **Target Product Brand**: **知径学社 · ZHIJING LAB**（面向中国工程转岗者、产品构建者与科研答辩群体的 1 对 1 实战导师工坊）
- **Output Directory**: `/sites/brightpath/`

---

## 1. Extracted Visual Language & Design Tokens (`tokens.css`)

| Token Role | Extracted Value | Semantic Purpose |
| :--- | :--- | :--- |
| Parchment Canvas | `#f4f0e5` / `#eae4d3` | 降低长时间阅读课程大纲的刺眼感，模拟温润纸质学习手账质感 |
| Deep Pine Ink | `#14261d` / `#1b3428` | 高对比度主标题与结构描边色，比纯黑更具学院与工坊沉稳气息 |
| Persimmon Action | `#e8722c` | 全站核心行为触发色（预约试听诊断 / 主按钮） |
| Track 01 Sky | `#c9e0f2` | 算法与分布式系统架构路径卡 |
| Track 02 Peach | `#f9d8c0` | 产品经理与商业拆解路径卡 |
| Track 03 Lime-Sage | `#d6e59a` | 全栈工程与开源项目实战路径卡 |
| Track 04 Soft Rose | `#f6d7e8` | 科研论文与晋升答辩辅导路径卡 |

---

## 2. Chinese-User Product Positioning Rationale

原站 `BrightPath` 面向北美大众在线微课市场。面向中国职业提升与教育培训人群重构时，避开了已高度同质化的“AI 视频录播课”红海，切入中国学习者真正痛点最强的三大高频刚需场景：
1. **反录播填鸭**：突出“在岗 Staff 工程师晚间逐行 Code Review”与“头部开源仓真实 PR 合入”，用硬核工程产出取代完课证书。
2. **本土时间节奏**：在导师筛选器与试听表单中，直接内置中国技术人最贴合的 `工作日 20:00–22:30` 与 `周末白天/晚间` 档期过滤。
3. **高阶答辩演练**：独立开辟「科研论文 Rebuttal 与大厂晋升述职辅导」粉彩路径卡，直击硕博发论文与工程职级突破诉求。

---

## 3. Preserved Signature Interactions (`main.js`)

1. **四色粉彩路径选择器（Pick a Program）**：点击左侧四张标志性高饱和粉彩卡片，右侧工作坊详情面板实时切换课程周纲、每周结对节奏、配图检验区与结业可验证作品集交付物，并带 `-5px 5px` 墨绿硬边激活阴影。
2. **双维度导师档期过滤器**：支持按「学习方向（架构 / 产品 / 全栈 / 科研答辩）」与「可用时段（晚间 / 周末）」交叉筛选，点击「约这位导师试听 →」可自动将导师方向与时段回填至底部诊断预约表单并平滑滚动聚焦。
3. **中英文实时切换与诊断预约回执**：默认 `zh-CN`，顶部右侧 `EN` 按钮全量同步界面文案、表单占位提示与动态渲染列表；提交后通过 `aria-live="polite"` 给出即时可验证预约回执。
