# Premium UI Reverse-Engineering 项目记录

> 本文档记录项目从最初想法到当前状态的完整脉络，供个人回顾与后续决策使用。  
> 与 `SKILL.md` 不同：`SKILL.md` 是给 AI 执行的规范指令，本文档是给人看的过程与目标说明。

---

## 一、最初想法与核心目标

### 起点问题
在前端 / 全端 UX 领域，如何真正理解并复刻一个「看起来高级」的网站，而不是停留在颜色、间距、字体、圆角等表面样式？

很多网站（尤其是 AI 生成或模板化的）一眼就能看出是 Demo 级别或带有明显 AI 感。真正高级的站点背后一定有更深的决策逻辑。

### 核心洞察
就像画家临摹一幅画，必须先理解里面的专业结构与意图，才能真正复刻，并具备独立创作的能力。  
只复制结果而不理解「为什么这样设计」，做出的东西必然没有灵魂，也难以发散出类似质量的新作品。

### 最终目标
建立一套可复用的专业方法，让人（或 AI）在面对任意高端参考站点时，能够：

1. 用专业视角拆解其设计决策（关注点从「是什么」转向「为什么」）。
2. 提取可迁移的决策原则。
3. 用完全不同的内容承载重新表达这些原则。
4. 产出有灵魂、可维护、可验证的完整落地实现。
5. 通过实际落地反推理论是否真正有效。

最终希望形成一套「理解 → 提取 → 再创作」的闭环能力，而不是一次性的样式搬运。

---

## 二、关键演进过程

### 第一阶段：问题澄清
- 从「设计系统怎么搭建、怎么让站点更高级」开始讨论。
- 逐步明确：真正需要的不是设计系统搭建教程，而是**专业人士看一个站点时真正盯着拆解的维度**。
- 形成 8 个核心观察维度（信息权重、空间节奏、对比精准度、组件完成度、微交互、内容贴合度、一致性与突破、情绪基调）。

### 第二阶段：方法验证
- 以 [Fourmula.ai](https://fourmula.ai) 为实际参考对象。
- 要求用完全不同的内容承载（家具 / 家居方向）进行复刻，并落地为完整可滚动单页。
- 目的是用真实实现来检验拆解框架是否有效。

### 第三阶段：规范沉淀
将整个方法固化为可复用的 Skill，并持续优化：

- 明确「分析必须落盘」：每次执行都要产出独立的中文《分析报告》，作为后续修改的唯一依据。
- 代码必须合理拆分（HTML + CSS + JS），禁止单文件堆砌，提升可维护性。
- 默认支持中英双语。
- Skill 指令本身使用英文（对系统更友好），分析报告强制使用中文（方便阅读与追溯）。
- 将 Design Token 作为强制阶段，确保从决策原则推导出执行层，而非直接抄数值。

---

## 三、当前已完成事项

| 事项 | 状态 | 说明 |
|------|------|------|
| 8 维度专业拆解框架 | 已完成 | 形成稳定的观察与记录结构 |
| 可迁移决策原则提取方法 | 已完成 | 强调逻辑而非数值 |
| 不同内容承载的再创作要求 | 已完成 | 强制换垂直领域 |
| Design Token 强制阶段 | 已完成 | 从原则推导，禁止盲目复制 |
| 代码结构规范（拆分文件） | 已完成 | HTML / CSS / JS 分离 |
| 中英双语支持要求 | 已完成 | 默认需要考虑 |
| 中文分析报告强制输出 | 已完成 | 含参考 URL、时间戳、完整拆解、验证清单 |
| 产品与内容语境分析 | 已完成 | Phase 0：站点类型、业务目标、用户、内容角色、转化路径 |
| 标志性体验清单与保留契约 | 已完成 | Phase 1.5 / 2.1：Signature Moments + Preserve / Adapt / Replace |
| SKILL.md 精简 + 按需加载 | 已完成 | 入口约百行，阶段细节拆到 `references/` |
| Quick / Workspace 双模式 | 已完成 | 一次性输出不强制工作区；多站点/多 run 才进 Workspace |
| 持久化工作区与状态机 | 已完成 | `.ui-reverse/` + `scripts/workspace.py` + site/run `index.json` |
| 中间产物落盘 | 已完成 | 每个 run 独立的 `source/`、`captures/`、`work/`、`analysis/`、`product/` |
| 模板 / 灵感库输出 | 已完成 | 每次 run 一张模板卡 + 跨 run 模式卡 |
| 人类文档沉淀 | 已完成 | `docs/`：哲学、架构、工作区、案例、决策、教训、下一步、写作方法 |
| 完整 Skill 文件 | 已完成 | 当前目录 `SKILL.md` |
| 项目过程文档（本文档） | 已完成 | 记录想法、目标与演进 |

---

## 四、当前文件结构

```
premium-ui-reverse-skill/
├── SKILL.md          # 入口与硬规则（英文，尽量短）
├── README.md         # 本文件（项目过程与目标记录，中文）
├── R.png             # 早期问题与处理方式记录
├── references/
│   ├── 01-modes.md              # Quick / Workspace 模式与输出契约
│   ├── 02-workspace.md          # site / run 工作区、状态、续跑
│   ├── 03-dissection.md         # Phase 0–2：8 维、体验清单、保留契约
│   ├── 04-recreation.md         # Phase 3–4：发散、产品、Token
│   ├── 05-implementation.md     # Phase 5–6：实现、i18n、验收
│   └── 06-library.md            # 模板卡、模式卡、库索引
├── docs/                        # 人类文档：目标、架构、决策、案例、教训
│   ├── README.md
│   ├── 01-philosophy.md
│   ├── 02-architecture.md
│   ├── 03-workspace.md
│   ├── 04-case-victoria-lavine.md
│   ├── 05-decisions.md
│   ├── 06-lessons.md
│   ├── 07-next-steps.md
│   └── 08-skill-authoring.md
├── scripts/
│   └── workspace.py  # 工作区初始化、site/run 创建、状态、校验、归档
├── templates/
│   ├── library-card.md   # 模板 / 灵感库卡片模板
│   └── pattern-card.md   # 单个 UX/UI 模式卡片模板
└── .ui-reverse/      # 本地工作区示例（site + run）
```

当前 Skill 位置：本目录 `SKILL.md`

文档入口：`docs/README.md`（目标、架构、工作区、Victoria 案例、关键决策、教训、下一步、Skill 写作方法）。

---

## 五、两种使用模式

`SKILL.md` 只保留入口、硬规则和按需读取表；具体阶段细节放在 `references/`，避免单文件过长影响模型注意力。

- **Quick 模式**：一个 URL、一次性输出、chat 或当前目录。输出中文报告 + 产品定义 + 拆分代码；不创建工作区、不写 index、不做模板卡。`SKILL.md` 内含一个自包含的 Quick playbook，即使 chat 不能读 `references/` 也能直接使用。
- **Workspace 模式**：多站点 / 多 run / 对比模型 / 续跑 / 模板库。使用 `.ui-reverse/`，每个 run 独立分析、独立产品、独立模板卡。详细规则按需读 `references/02-workspace.md`。

默认：单个 URL 在 chat 里用 Quick 模式；用户明确要工作区、多 run、库或续跑时才进入 Workspace 模式。

---

## 六、工作区约定

工作区是 Workspace 模式的持久化区域。Skill 目录在运行期只读；聊天记录不算存储。

### 核心模型：Site 和 Run 分开

- **Site** = 一个参考网站，只是分组键。目录名用网站名，例如 `victorialavine-home`。
- **Run** = 一次完整执行：重新采集、重新分析、重新出报告、重新发散一个产品。
- 不同模型、不同 agent、不同 prompt、同一模型的再次运行，都是**独立 run**。
- Run 之间**不共享**分析报告、signature moments、产品定义或 build。
- 一个网站可以有很多 run；它们用于比较，不合并。
- **模板卡按产品/run 命名**；模式卡跨 run 复用。

### 位置与初始化

> 以下命令在 skill 目录执行；在别的项目中使用 `python <skill-dir>/scripts/workspace.py --root <项目根>`。

- 默认工作区：项目根目录的 `.ui-reverse/`。
- 解析顺序：用户显式路径 > 从当前目录向上查找已有 `.ui-reverse/` > 不存在则在项目根初始化。
- 初始化：`python scripts/workspace.py init --root <项目根>`。
- 新建参考网站：`python scripts/workspace.py new-site --root <项目根> --slug <网站ID> --url <URL> --title "<标题>"`。
- 新建一次执行：`python scripts/workspace.py new-run --root <项目根> --site <网站ID> --model "<模型>" --agent "<agent>" --variant "A" --prompt-version "v1" --product-name "<产品名或 TBD>" --run-id "<产品slug>"`。
- 重建工作区首页：`python scripts/workspace.py dashboard --root <项目根>`；打开 `.ui-reverse/index.html` 查看所有站点、run、产品、报告、预览、证据和库卡片。
- Site ID：`<域名>-<页面或范围>`，例如 `victorialavine-home`。
- Run ID / 目录：优先产品名 kebab-case，例如 `fieldnote-coffee`；同一产品多次执行用 `-2`、日期或 variant 后缀。时间戳、模型、agent、variant、prompt、原始时间戳-模型 ID 记录在 `run.md` 与 `index.json`。

### 目录结构

> 下文的 `<run-id>` 默认就是产品 slug（如 `fieldnote-coffee`）；时间戳、模型、agent、variant、prompt 记录在 `run.md` 与 `index.json`。

```text
.ui-reverse/
├── index.json
├── index.html                         # 工作区首页 / dashboard
├── dashboard/                         # dashboard.css + dashboard.js
├── sites/
│   └── <网站ID>/                      # 参考网站（只做分组）
│       ├── site.md
│       └── runs/
│           ├── README.md              # run comparison 表
│           └── <product-slug>/        # 一次完整执行（产品名优先）
│               ├── run.md             # 产品名 / 模型 / agent / variant / prompt / 创建时间 / 状态
│               ├── source/            # 本次执行的原始证据
│               ├── captures/          # 本次执行的浏览器采集
│               ├── work/              # 本次执行的 00-07 中间物
│               ├── analysis/          # 本次执行的中文报告 + checklist
│               └── product/           # 本次执行的发散产品
│                   ├── product.md
│                   ├── design/        # tokens + translation map
│                   ├── build/         # HTML / CSS / JS
│                   └── evidence/      # 截图 + verification
├── library/
│   ├── index.json
│   ├── templates/<product-slug>.md    # 按产品/run 命名的模板卡
│   └── patterns/<模式ID>/             # 跨 run 复用的模式卡
└── archive/
```

### 目录职责

| 路径 | 职责 |
|---|---|
| `index.html` + `dashboard/` | 工作区首页：站点、run、产品、状态、报告/预览/证据/模板链接；由 `index.json` 生成 |
| `sites/<网站ID>/site.md` | 参考网站的稳定信息：URL、标题、范围 |
| `sites/<网站ID>/runs/<product-slug>/` | 一次完整执行，所有产物都在这里；产品名优先，模型/时间在 `run.md` |
| `runs/<run-id>/run.md` | 本次执行的模型、agent、变体、prompt、状态、产品名 |
| `runs/<run-id>/source/original/` | 原始截图、HTML、CSS、视频、上传文件；**不可修改** |
| `runs/<run-id>/source/derived/` | 裁剪、缩放、标注后的派生素材；在 `manifest.json` 记录变换 |
| `runs/<run-id>/captures/<时间戳>/` | 本次执行的浏览器采集；不覆盖旧采集 |
| `runs/<run-id>/work/` | 本次执行的中间产物：产品语境、8 维拆解、体验清单、原则、保留契约、新产品定义、迁移映射 |
| `runs/<run-id>/analysis/report.md` | 本次执行的中文分析报告，单一事实源 |
| `runs/<run-id>/product/product.md` | 本次执行发散出的产品定义 |
| `runs/<run-id>/product/design/` | 本次执行的 Token 与迁移映射 |
| `runs/<run-id>/product/build/` | 本次执行的单页交付物（HTML / CSS / JS / assets） |
| `runs/<run-id>/product/evidence/` | 本次执行的截图、console/network、验收记录 |
| `library/templates/<run-id>.md` | 每次执行一张模板 / 灵感库卡片 |
| `library/patterns/` | 可独立复用的模式卡片与 demo |
| `archive/` | 旧 run；不静默删除 |

### 工作区首页

打开 `.ui-reverse/index.html` 可以看到：

- 统计：站点、run、已验证、产品、模板卡、模式卡数量；
- 参考站点列表与每个站点的产品 chips；
- 每个 run / 产品的卡片：产品名、Run ID、原始 Run ID、模型/agent、variant/prompt、创建时间、状态；
- 一键跳转：产品预览、报告、清单、产品定义、验证证据、模板卡；
- 报告/清单/产品/证据/模板卡/模式卡都有 **HTML 阅读版**；原始 Markdown 保留为源文件，避免浏览器直接打开 `.md` 时乱码；
- **真实效果 / Live components**：把模式卡里的交互做成可操作的 component demo，放进固定高度舞台；先玩效果，再看规格；
- 库：模板卡（一次 run 的完整复盘）与模式卡（跨 run 可复用的交互/视觉模式），带用途说明、HTML 阅读版和真实 Demo 链接；
- 搜索框 + 站点筛选 + 状态筛选。

重建命令：

```bash
python scripts/workspace.py dashboard --root <项目根>
```

首页由 `index.json` + `library/index.json` 生成，不要手改；`new-site` / `new-run` / `set-run-status` / `sync-library` / `archive` 会顺带重建。

### 状态机

```text
initialized → captured → analyzed → designed → built → verified → archived
```

- `index.json` 是 site + run 状态的唯一事实源；`library/index.json` 是库目录的唯一事实源。
- 状态推进必须建立在产物已落盘的基础上：
  - `captured` 需要至少一个 `runs/<run-id>/captures/<时间戳>/`
  - `analyzed` 需要 `runs/<run-id>/analysis/report.md`
  - `designed` 需要 `product/product.md` + `product/design/tokens.json` + `product/design/translation-map.md`
  - `built` 需要 `product/build/index.html`
  - `verified` 需要 `analysis/checklist.md` + `product/evidence/verification.md` + 模板卡
- 回退状态需要 `--force`，并在该 run 的 `work/decisions.md` 记录原因。
- 加完模板卡 / 模式卡后运行 `sync-library` 重建 `library/index.json`。
- 常用命令：`status`、`set-run-status`、`sync-library`、`validate`、`archive`。

### 会话开始协议

1. 解析工作区。
2. 运行 `status`；多个 site / run 时先问用户继续哪一个。
3. 读 `site.md`、该 run 的 `run.md`、`work/` 笔记、`analysis/report.md`、`product/product.md`。
4. 用 3–5 行说明：哪个 site / run、上次到哪、什么已过期、下一步。
5. 从磁盘继续，不凭记忆重跑；**绝不复用另一个 run 的分析或产品**。

### 当前示例

`.ui-reverse/sites/victorialavine-home/runs/20261209-004354-deepseek-v4-1-flash-a/` 已记录 Victoria Lavine 的首轮执行：采集、产品语境和体验清单，状态为 `captured`。它还没有完成 8 维拆解与最终报告，所以 `product/` 目前还是空的。不同模型 / 不同 run 将来会创建新的 run 目录，不会覆盖它。

---

## 七、后续可继续推进的方向

1. 继续跑完 `.ui-reverse/sites/victorialavine-home/runs/20261209-004354-deepseek-v4-1-flash-a/`，重点验证拖拽贴纸这类 Signature Moments 是否真的被保留契约捕获，产出：
   - 完整中文分析报告
   - 拆分良好的 HTML + CSS + JS 代码
   - 中英双语实现
   - 模板卡 + 模式卡
2. 完善 `library/index.json` 的标签、检索与预览体系，让每次产出都能进入模板库 / 灵感库。
3. 根据实际落地结果，继续微调 Skill 中的细节。
4. 沉淀更多「失败信号」与「成功信号」的具体案例，进一步强化验证清单。
5. 考虑是否需要补充「移动端专项观察维度」或「动效时间轴记录模板」。

---

## 八、最新演进：从「原则」到「体验 DNA + 库」

在与 Victoria Lavine 这类站点对照后，发现原版 Skill 有一个盲区：

- 它能拆出「为什么这样设计」，但容易在提炼原则时丢掉具体的标志性体验（如首屏可拖拽贴纸）。
- Phase 5 的通用交互清单（modal / FAQ / scroll progress）会诱导 AI 添加原站没有、产品也不需要的东西。
- 「高级感」不应被默认等同于「克制的极简」；playful collage 同样可以是高质量设计。

因此补充了四层：

1. **Phase 0 产品与内容语境**：站点类型、业务目标、目标用户、内容角色、转化路径。
2. **Phase 1.5 标志性体验清单**：拖拽、hover、marquee、纸张 / 贴纸系统、媒体处理、响应式与 reduced-motion。
3. **Phase 2.1 标志性瞬间与保留契约**：选 3–6 个体验 DNA，记录机制、原因、保留内容、迁移方式、降级方案。
4. **Divergence Boundary**：体验 DNA 保留 / 产品形态适配 / 内容与品牌替换。

输出也从「一个页面 + 一份报告」升级为：

- **模板库卡片**（library card）：整页模板的索引信息。
- **灵感库卡片**（pattern card）：可单独复用的 UX/UI 模式。
- **决策库**：原则 + 保留契约，记录「为什么」与「何时用」。

工作区用 **Site** 做参考网站分组，用 **Run** 做执行单元：每次执行重新分析、重新发散，不同模型 / 不同 run 的结果并列保留；模板卡按 run 命名，模式卡跨 run 复用。

核心规则：**内容越换越远，体验 DNA 越保越准。**

---

## 九、一句话总结

这个项目的本质，是从「复制高级感的结果」转向「理解并掌握产生高级感的决策能力」。

目前已经把这套能力从模糊想法，推进到了可执行、可留存、可迭代的规范阶段。
