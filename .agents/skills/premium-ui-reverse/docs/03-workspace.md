# 03 — Workspace 契约（人类摘要）

> 这是给人看的摘要。AI 执行细节见 `references/02-workspace.md`。

## 什么时候用

只有 **Workspace 模式** 才需要工作区。  
Quick 模式（一个 URL、一次性输出）不创建 `.ui-reverse/`。

Workspace 适合：

- 同一网站多个模型 / prompt / run 的对比；
- 跨会话续跑；
- 多站点管理；
- 模板库 / 灵感库累积；
- 需要状态、证据、归档。

## Site 和 Run

```text
Site = 参考网站，只做分组
Run  = 一次完整执行：重新分析 + 一个发散产品
```

- 不同模型 → 不同 run。
- 同一模型再次运行 → 新 run。
- 同一模型不同 prompt / 变体 → 新 run。
- **Run 之间不共享**报告、signature moments 或 build。
- Run 目录 / ID **优先使用产品名 kebab-case**（如 `fieldnote-coffee`）；同一产品多次执行用 `-2`、日期或 variant 后缀区分。时间戳、模型、agent、variant、prompt 记录在 `run.md` 与 `index.json`。

## 目录

```text
.ui-reverse/
├── index.json
├── index.html                         # 工作区首页（先打开这个）
├── dashboard/
│   ├── dashboard.css
│   └── dashboard.js
├── sites/
│   └── <site-slug>/
│       ├── site.md
│       └── runs/
│           ├── README.md              # run 对比表
│           └── <product-slug>/        # 一次完整执行（产品名优先）
│               ├── run.md             # 产品名 / 模型 / agent / variant / prompt / 创建时间 / 状态
│               ├── source/            # 原始证据
│               ├── captures/          # 本次执行采集
│               ├── work/              # 00-07 中间物
│               ├── analysis/
│               │   ├── report.md
│               │   └── checklist.md
│               └── product/
│                   ├── product.md
│                   ├── design/        # tokens + translation map
│                   ├── build/         # HTML / CSS / JS
│                   └── evidence/      # 截图 + verification
├── library/
│   ├── index.json
│   ├── templates/<run-id>.md
│   └── patterns/<pattern-slug>/
└── archive/
```

## 状态

```text
initialized → captured → analyzed → designed → built → verified → archived
```

状态推进必须建立在产物已落盘的基础上：

- `captured`：至少一个 `captures/<timestamp>/`
- `analyzed`：`analysis/report.md`
- `designed`：`product/product.md` + `design/tokens.json` + `design/translation-map.md`
- `built`：`product/build/index.html`
- `verified`：`analysis/checklist.md` + `product/evidence/verification.md` + 模板卡

## 命令

```bash
python scripts/workspace.py init --root <项目根>
python scripts/workspace.py new-site --root <项目根> --slug <网站ID> --url <URL> --title "<标题>"
python scripts/workspace.py new-run --root <项目根> --site <网站ID> --model "<模型>" --agent "<agent>" --variant "A" --prompt-version "v1" --product-name "<产品名>" --run-id "<产品slug>"
python scripts/workspace.py status --root <项目根>
python scripts/workspace.py set-run-status --root <项目根> --run <run-id> --status analyzed
python scripts/workspace.py sync-library --root <项目根>
python scripts/workspace.py dashboard --root <项目根>
python scripts/workspace.py validate --root <项目根>
python scripts/workspace.py archive --root <项目根> --run <run-id>
```

## 不变量

1. `source/original/` 不可修改。
2. 每次采集新建 `captures/<timestamp>/`，不覆盖。
3. 每个 run 自包含，不共享分析或产品。
4. `index.json` 是状态唯一事实源。
5. 模板卡按产品/run 命名（优先产品 slug）。
6. 决策不能只留在 chat；必须写入 `run.md` / `work/decisions.md`。
7. 归档而不是静默删除。
8. `validate` 不通过，不算完成。
9. 工作区首页 `index.html` 由 `index.json` + `library/index.json` 生成；用 `workspace.py dashboard` 重建，不手改。
10. 报告、清单、产品、证据、模板卡、模式卡会生成 `.html` 阅读版；`.md` 是源文件，首页链接 HTML 阅读版。
11. 模式卡可带 `demo/index.html` + 本地 CSS/JS；首页与模式卡阅读版会用固定舞台嵌入真实组件。代码放 `demo/`，卡片只保留实现要点，不放大段代码。

## 当前示例

```text
.ui-reverse/sites/victorialavine-home/
└── runs/fieldnote-coffee/     # 产品名优先；原始 ID 在 run.md / index.json
```

状态：`verified`。报告、产品、build、evidence、模板卡、pattern cards 均已落盘。
