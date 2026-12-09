# 05 — 关键决策记录

> ADR 风格：记录为什么这样设计，而不是只记录结果。  
> 新决策继续追加，不要覆盖旧记录。

## 决策速览

| ID | 决策 | 状态 |
|---|---|---|
| ADR-001 | 先理解 why，再谈样式 | 已采纳 |
| ADR-002 | 新产品必须换内容 / 换垂直领域 | 已采纳 |
| ADR-003 | 增加 signature experience inventory + 保留契约 | 已采纳 |
| ADR-004 | 高级感按 genre 校准，不绑定极简审美 | 已采纳 |
| ADR-005 | 支持 Quick / Workspace 两种模式 | 已采纳 |
| ADR-006 | Site 只做分组；Run 是执行单元；每次 run 重新分析 | 已采纳 |
| ADR-007 | 模板卡按 run 产出；模式卡跨 run 复用 | 已采纳 |
| ADR-008 | `SKILL.md` 保持短小，细节放 `references/` | 已采纳 |
| ADR-009 | 工作区状态落盘，脚本校验状态与产物 | 已采纳 |
| ADR-010 | 不强制通用 modal / FAQ / scroll progress | 已采纳 |
| ADR-011 | 文档分 AI 规范 / 人类文档两层 | 已采纳 |

---

## ADR-001 — 先理解 why，再谈样式

**背景**：直接抄颜色、字体、间距，只能得到表面相似的结果；换内容就崩。

**决策**：任何分析都先回答每个主要设计选择的意图，再决定执行层数值。

**后果**：

- 报告必须先有 product context 和 8 维拆解；
- Token 必须从原则推导，不能照抄原站；
- 没有 why 的页面视为未完成。

---

## ADR-002 — 新产品必须换内容 / 换垂直领域

**背景**：如果内容不变，即使理解得很深，最终也只是「模仿得很像」，甚至像抄袭。

**决策**：新产品的行业、品牌、文案、图像、具体美术资产必须替换；保留的是决策原则和体验机制。

**后果**：

- 需要 content role mapping，而不是 section 1:1 复制；
- 换内容后布局崩了，说明原则没提取对；
- 模板库里的模板是「新产品模板」，不是原站复制品。

---

## ADR-003 — 增加 signature experience inventory + 保留契约

**背景**：Victoria Lavine 的首屏可拖拽贴纸不会被 8 维拆解自动捕获；提炼原则时容易丢失。

**决策**：在 8 维拆解之后增加 Phase 1.5 体验清单，再选 3–6 个 signature moments，写保留契约（机制、原因、保留内容、迁移、降级、fidelity）。

**后果**：

- 报告必须包含体验清单和保留契约；
- 新产品必须实现所有 Preserve / Adapt 的机制；
- 如果丢弃，必须记录原因，不能静默消失。

---

## ADR-004 — 高级感按 genre 校准，不绑定极简审美

**背景**：旧版把 premium 默认成弱对比、150–300ms、克制动效；这会误判 playful collage 站点。

**决策**：质量判断相对于参考站自己的 genre；playful maximalism、editorial luxury、brutalist utility 都可以是高质量的。

**后果**：

- 动效时长、对比强度、密度都记录实际值；
- 不再把「克制」当作唯一正确答案；
- 设计原则里明确「按 genre 校准」。

---

## ADR-005 — 支持 Quick / Workspace 两种模式

**背景**：最初目标是单个网站、一次性输出到当前目录或在 chat 返回；后来为了多站点、对比 run、模板库引入了工作区。如果默认强制工作区，chat 场景无法使用。

**决策**：

- **Quick**：一个 URL、一次 run、报告 + 产品 + 代码；不创建 `.ui-reverse/`。
- **Workspace**：持久化 site/run、状态、模板库、证据。
- 默认单个 URL 在 chat 用 Quick；只有明确要工作区 / 多 run / 库 / 续跑时才进入 Workspace。

**后果**：

- `SKILL.md` 必须包含自包含 Quick playbook；
- Quick 模式不依赖 `scripts/workspace.py`；
- 两种模式共享同一套分析、体验、产品、Token、实现标准，只是输出位置不同。

---

## ADR-006 — Site 只做分组；Run 是执行单元；每次 run 重新分析

**背景**：不同模型能力不同，分析报告会不同；同一模型每次结果也可能不同，产品形态也会不同。最初「站点共享一份分析 + 多个产品」的模型是错的。

**决策**：

- Site 只是参考网站分组；
- 每次执行创建一个独立 Run；
- Run 内包含自己的采集、work、analysis report、product、build、evidence；
- Run 之间不共享分析报告、signature moments、产品或 build。

**后果**：

- 目录是 `sites/<site>/runs/<run-id>/`；
- Run ID / 目录优先使用产品名 kebab-case（如 `fieldnote-coffee`）；同一产品多次执行用 `-2`、日期或 variant 后缀区分；
- 时间戳、模型、agent、variant、prompt 记录在 `run.md` 与 `index.json`，不作为主路径；
- 模板卡按产品/run 命名（如 `library/templates/fieldnote-coffee.md`）；
- `runs/README.md` 用于横向比较不同 run，并显示创建时间与模型。

**2026-12-09 修订**：原先 Run ID 使用「时间戳 + 模型 + 变体」，实际交付时路径难找（如 `runs/20261209-004354-deepseek-v4-1-flash-a/product/build`）。改为产品名优先；原始时间戳-模型 ID 保留在 `original_run_id` / `原始 Run ID` 字段。

---

## ADR-007 — 模板卡按 run 产出；模式卡跨 run 复用

**背景**：每次 run 的分析和产品都可能不同，如果模板卡按网站命名，会混淆不同模型 / run 的结果。

**决策**：

- 模板卡：`library/templates/<product-slug>.md`（产品名优先；同一产品多次执行加后缀）；
- 模式卡：`library/patterns/<pattern-slug>/`，记录来源 run；
- 模板卡记录产品名、model/agent/run/variant/prompt、报告、产品、build、证据。

**后果**：

- 一个网站可以有多个并列模板卡；
- 模式可以跨产品复用；
- 库索引按 run 和 pattern 建立。

---

## ADR-008 — `SKILL.md` 保持短小，细节放 `references/`

**背景**：单文件 600+ 行会稀释模型注意力，也不利于按阶段加载。

**决策**：

- `SKILL.md` 只保留入口、硬规则、两种模式、阶段总览、按需读取表、输出契约；
- 细节拆到 `references/01-06`；
- 模型按当前模式和阶段读取，不一次加载全部；
- Quick chat 不能读文件时，使用 `SKILL.md` 内的自包含 playbook。

**后果**：

- `SKILL.md` 约 125 行；
- `references/` 是 AI 执行细节；
- `docs/` 是人类文档，不参与执行。

---

## ADR-009 — 工作区状态落盘，脚本校验状态与产物

**背景**：聊天记录不是存储；多会话、多 run 需要可恢复状态。

**决策**：

- `index.json` 是 site/run 状态的唯一事实源；
- `library/index.json` 是库目录的唯一事实源；
- `scripts/workspace.py` 负责初始化、建 site/run、状态、校验、库同步、归档；
- `validate` 检查状态与产物是否一致。

**后果**：

- 状态不能只靠记忆；
- 回退状态需要 `--force` 并记录原因；
- 产物不齐不能标 verified。

---

## ADR-010 — 工作区需要可浏览的首页

**背景**：当站点/run 变多，只靠 `runs/README.md` 和文件树很难快速回答「分析过哪些站点、发散过哪些产品、产物在哪里」。时间戳路径也不是给人看的。

**决策**：

- 在工作区根生成 `index.html` 作为首页；
- 首页列出站点、run/产品、状态、模型/时间、原始 Run ID，以及报告、预览、产品、证据、模板卡的一键链接；
- 提供搜索 + 站点/状态筛选；
- 首页由 `index.json` + `library/index.json` 生成，`workspace.py dashboard` 可重建；新建/状态变更/库同步/归档时自动重建；
- 报告、清单、产品、证据、模板卡、模式卡同时生成 `.html` 阅读版；首页链接 HTML，`.md` 保留为源文件，避免浏览器直接打开 Markdown 乱码；
- 模式卡带真实组件：`demo/index.html` + 本地 CSS/JS；首页增加 **Live components** 固定舞台，模式卡阅读版在标题后嵌入同一舞台；
- `dashboard.css` / `dashboard.js` 放在 skill 的 `templates/`，复制到工作区 `dashboard/`；阅读版和舞台复用同一套样式。

**后果**：

- 新增 `index.html` + `dashboard/`；
- `validate` 对缺失 dashboard 给出 warning；
- 人类入口从「记路径」变成「打开首页」。

---

## ADR-010 — 不强制通用 modal / FAQ / scroll progress

**背景**：旧版 Phase 5 要求 modal / FAQ / scroll progress；Victoria Lavine 没有这些，硬加会破坏气质。

**决策**：只实现参考站 / 新产品真正需要的交互；优先实现 Preserve / Adapt 的 signature moments。

**后果**：

- 通用交互从「必选」变成「可选示例」；
- 需要记录为什么加 / 为什么不加；
- 设计判断优先于清单完成度。

---

## ADR-011 — 文档分 AI 规范 / 人类文档两层

**背景**：AI 需要短入口和按需加载；人需要目标、架构、决策、案例、教训。两者混在一起会让文档既长又难读。

**决策**：

- `SKILL.md` + `references/`：AI 执行；
- `docs/`：人类阅读；
- `README.md`：项目时间线；
- `.ui-reverse/`：真实运行样例。

**后果**：

- 同一事实只在一个地方维护；
- 决策记录在 `docs/05-decisions.md`；
- AI 不需要读 `docs/`，除非用户要求。
