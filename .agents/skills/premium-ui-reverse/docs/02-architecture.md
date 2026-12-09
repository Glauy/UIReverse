# 02 — 架构

## 三层结构

```text
SKILL.md                 # 入口：模式、硬规则、阶段总览、按需读取表
references/*.md          # AI 细节：按阶段加载
docs/*.md                # 人类文档：目标、架构、决策、案例、教训
```

设计原则：**入口短，细节按需加载。**

- `SKILL.md` 不承载全部规范，避免单文件过长影响模型注意力。
- `references/` 按阶段和主题拆分；模型只读当前需要的内容。
- `docs/` 给人看，不参与 AI 执行，但记录为什么这样设计。

## 两种模式

| 模式 | 使用场景 | 工作区 | 输出 |
|---|---|---|---|
| **Quick** | 一个 URL、一次性、chat、当前目录 | 不需要 | 中文报告 + 产品定义 + 拆分代码 |
| **Workspace** | 多站点、多 run、对比模型、续跑、模板库 | `.ui-reverse/` | site/run 目录 + 工作区首页 + 报告 + 产品 + 模板卡 + 证据 |

默认：单个 URL 在 chat 里用 Quick 模式。  
只有用户明确要工作区、多 run、库或续跑时，才进入 Workspace 模式。

### Quick 模式数据流

```text
URL
 → 产品与内容语境
 → 8 维拆解
 → 标志性体验清单
 → 决策原则 + 3–6 个 signature moments
 → 新垂直领域的产品
 → Token
 → 拆分 HTML/CSS/JS
 → 中文报告 + 产品定义 + 代码
```

输出位置：

- chat：内联报告 + 分开的代码块；
- 当前目录：`analysis-report.md`、`index.html`、`styles.css`、`main.js`；
- 不创建 `.ui-reverse/`、index、状态或模板卡。

### Workspace 模式数据流

```text
Site（参考网站，只做分组）
 └── Run（一次完整执行）
      ├── 本次采集
      ├── 本次 8 维拆解 / 体验清单
      ├── 本次 signature moments / 保留契约
      ├── 本次产品定义 / Token
      ├── 本次 build
      ├── 本次中文报告
      └── 本次模板卡
```

Run 之间不共享分析或产品。不同模型 / prompt / 重跑都是独立 run。

## 核心概念

| 概念 | 定义 | 生命周期 |
|---|---|---|
| **Site** | 一个参考网站 / 范围 | 稳定分组 |
| **Run** | 一次完整执行：分析 + 产品 | 每次模型 / prompt / 重跑新建 |
| **Analysis** | 本次 run 的 8 维拆解、体验清单、报告 | 跟随 run |
| **Product** | 本次 run 发散出的新产品 | 跟随 run |
| **Template Card** | 本次 run 的可复用模板卡 | 按 run 命名 |
| **Pattern Card** | 跨 run 复用的 UX/UI 模式 | 跨 run 共享 |
| **Library** | 模板卡 + 模式卡的索引 | 跨 run 累积 |

## 渐进式披露（Progressive Disclosure）

`SKILL.md` 的读取表：

| 情况 | 读取 |
|---|---|
| 选择模式 / 输出位置 | `references/01-modes.md` |
| Workspace | `references/02-workspace.md` |
| Phase 0–2 | `references/03-dissection.md` |
| Phase 3–4 | `references/04-recreation.md` |
| Phase 5–6 | `references/05-implementation.md` |
| 模板卡 / 模式卡 / 库 | `references/06-library.md` |

Quick 模式只读 `03/04/05`；如果 chat 无法读文件，`SKILL.md` 内有自包含的 Quick playbook。

## 单一事实源

| 事实 | 位置 |
|---|---|
| Run 状态 | `.ui-reverse/index.json` |
| 本次报告 | `runs/<run-id>/analysis/report.md` |
| 本次产品 | `runs/<run-id>/product/product.md` |
| 模板 / 模式目录 | `.ui-reverse/library/index.json` |
| 关键决策 | `docs/05-decisions.md` + run/work 决策记录 |
