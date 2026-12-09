# 首页设计系统规范与多主题 Token 架构

本文档沉淀 `ui-reverse` **策展总览首页（React Hub）** 的标准化 Design System 架构，解释为什么采用 `styles/ + themes/` 分层、如何定义“4 角色品牌色阶 + 3 级大面积背景层”、以及三套可实时切换的视觉方向与日/夜间模式规范。

> **重要隔离边界**：本设计系统**仅作用于策展首页、抽屉面板与分析报告阅读器**。`/sites/<slug>/` 下的独立逆向/发散子站保留各自的独立 `tokens.css` / `styles.css` 美学，不会也不应被首页的主题或夜间开关覆盖。

---

## 1. 目录结构

```text
src/
└── styles/
    ├── index.css                  # Tailwind v4 入口 + @custom-variant dark + 基础层与工具类
    ├── tokens.css                 # 主题无关的结构基准 Token（字体族回退、动效曲线、阴影、圆角基线）
    └── themes/
        ├── editorial-atelier.css  # 视觉方向 01：策展手札（Atelier）日/夜变量
        ├── swiss-specimen.css     # 视觉方向 02：瑞士理性（Swiss）日/夜变量
        └── botanical-archive.css  # 视觉方向 03：森系博物（Botanical）日/夜变量
```

### 运行时切换机制（零闪烁双维度驱动）
首页通过 `<html>` 上的两个属性正交组合出 **3 套视觉 × 2 种明暗 = 6 套完整界面**：
1. `data-theme="atelier" | "swiss" | "botanical"`：切换品牌色阶、纸面色温、展示字体、字体斜体规则与圆角体系（持久化至 `localStorage['ui-reverse-theme']`）。
2. `.dark` 类名（配合 `@custom-variant dark (&:where(.dark, .dark *));`）：在同一视觉方向下切换日间 / 夜间极性（持久化至 `localStorage['ui-reverse-mode']`，未手动设置时跟随系统 `prefers-color-scheme`）。

---

## 2. 色彩系统：3 级表面层级 × 4 角色品牌色阶

遵循专业界面配比的 **60-30-10 法则**，避免同时堆砌 4 种互抢注意力的鲜艳纯色，而是将品牌主色拆解为 **4 个语义明确的功能角色**，并辅以一个低饱和辅色：

### A. 大面积背景与表面层级（90% 画面占比）

| Token | 层级职责 | 用途说明 |
| :--- | :--- | :--- |
| `--ds-canvas` | L0 画布底色（约 60%） | 页面最底层背景，决定整体纸面冷暖基调 |
| `--ds-header-bg` | 吸顶半透明底色 | 顶栏导航背景，配合 `backdrop-blur-md` 呈现毛玻璃通透感 |
| `--ds-surface` | L1 凹陷/次级容器（约 30%） | 工具栏切换底槽、表格表头、代码块/首屏预览容器底色、标签微底 |
| `--ds-surface-raised` | L2 抬升表面 | 详情抽屉主体、模态框、下拉选择框、激活态分页滑块 |
| `--ds-code-bg` / `--ds-code-ink` | 强对比阅读区 | Markdown 代码块与技术摘要高反差底色 |

### B. 三级文字对比与分割线

| Token | 职责 |
| :--- | :--- |
| `--ds-ink` | 主标题、正文与强交互文本（满足 WCAG AA/AAA 对比度） |
| `--ds-ink-muted` | 副标题、导语、导航非激活态文字与表格次要列 |
| `--ds-ink-subtle` | 编号、参考来源标注、图注、时间与辅助说明 |
| `--ds-border` / `--ds-border-strong` | 常规发丝分割线（1px）与交互悬停/聚焦强边框 |

### C. 四角色品牌色阶（10% 焦点占比）

| 角色 | Token | 用途 |
| :--- | :--- | :--- |
| **Role 1 · 主品牌色（Primary）** | `--ds-accent` | 序号点亮、主按钮底色、激活指示线、外链高亮 |
| **Role 2 · 悬停深/亮阶（Hover）** | `--ds-accent-hover` | 主按钮与重点链接的 `:hover` 状态（日间微压暗，夜间微提亮） |
| **Role 3 · 柔光底衬（Soft Tint）** | `--ds-accent-soft` | 8%–15% 透明度的品牌底色，用于激活态标签卡、同源发散高亮底、提示块 |
| **Role 4 · 品牌反白字色（On-Accent Ink）** | `--ds-accent-ink` | 铺在 `--ds-accent` 实心按钮上的文字色，保证日夜间均高可读 |
| **辅助色（Secondary）** | `--ds-accent-secondary` | 次级分类标注、设计谱系语义区分（低占比点缀） |

---

## 3. 字体、圆角与动效基准（`tokens.css`）

- **正文字体（`--ds-font-sans`）**：`Plus Jakarta Sans` + `Noto Sans SC`，保证中英文混排现代清晰。
- **展示字体（`--ds-font-display` + `--ds-display-style`）**：由各主题覆写（手札/森系采用经典人文衬线斜体，瑞士理性采用几何无衬线正体），在组件中统一通过 `.font-editorial` 类调用。
- **代码/编号字体（`--ds-font-mono`）**：`JetBrains Mono`，配合 `.tabular-nums` 确保卡片序号、统计数字与表格列严格对齐。
- **三级圆角变量**：
  - `--ds-radius-frame`：画廊首屏封面、Markdown 表格、代码块等中型容器圆角
  - `--ds-radius-panel`：弹窗、抽屉等大型面板圆角
  - `--ds-radius-control`：按钮、输入框、分段控制器等控件圆角
- **动效曲线**：统一使用 `--ds-ease: cubic-bezier(0.16, 1, 0.3, 1)`，并在 `@media (prefers-reduced-motion: reduce)` 下自动降级禁用过渡动画。

---

## 4. 三套视觉方向参数对照表

> **大面积背景黄金准则**：画廊型产品展示大量高饱和网页首屏截图，因此日间 `--ds-canvas` 必须保持 **高明度（L ≥ 98%）+ 极低微色偏（饱和度 < 2%）**，绝不能做成浑浊的纯灰/灰绿（否则会让作品发闷）或与品牌主色同浓度的染底（否则会造成视觉疲劳并吞掉焦点）。`--ds-surface` 与画布的亮度差控制在 **3%–4%**，多用留白与 1px 发丝线区隔层级，减少厚重灰底色块堆砌。

| 维度 | 01 · 策展手札（`atelier` · 默认） | 02 · 瑞士理性（`swiss`） | 03 · 森系博物（`botanical`） |
| :--- | :--- | :--- | :--- |
| **风格定位** | 高明度暖象牙画廊、刊物编辑感 | 美术馆冷白墙、国际主义网格 | 晨露白纸、植物图鉴与温润装帧 |
| **日间画布 / 表面** | `#fcfbf8` 象牙画廊白 / `#f5f3ec` | `#fafbfc` 建筑冷白 / `#f1f4f8` | `#fafbf9` 晨露纸白 / `#f1f4ef` |
| **日间主文字** | `#21150f` 深浓缩墨 | `#0d1117` 炭黑 | `#122119` 深松墨 |
| **夜间画布 / 文字** | `#0e0c0b` 黑曜石 / `#f3efe9` 象牙白 | `#080b10` 深空炭黑 / `#f1f5f9` 冷银白 | `#0a110e` 深夜林 / `#ecf2ed` 浅苔白 |
| **品牌主色（日 / 夜）** | 印泥朱砂 `#d9381e` / 亮朱砂 `#ff5d38` | 国际钴蓝 `#1d4ed8` / 天空蓝 `#3b82f6` | 森林翡翠 `#1f6b4c` / 柔翠绿 `#43a87d` |
| **辅色（Secondary）** | 铜棕 `#8a6d46`（夜 `#c9a87c`） | 青碧 `#0f766e`（夜 `#2dd4bf`） | 琥珀 `#b45309`（夜 `#e59338`） |
| **展示字体** | `Cormorant Garamond` + `Noto Serif SC`（斜体） | `Plus Jakarta Sans` + `Noto Sans SC`（正体） | `Fraunces` + `Noto Serif SC`（斜体） |
| **圆角体系（框/面/控）** | `2px` / `2px` / `2px`（利落微切角） | `0px` / `0px` / `0px`（纯正直角网格） | `12px` / `14px` / `8px`（有机柔圆角） |

---

## 5. 开发约束（强制执行）

1. **禁止在首页组件中硬编码十六进制颜色**：所有颜色、背景、边框与圆角必须引用 `var(--ds-*)` 语义变量（如 `bg-[var(--ds-surface)]`、`text-[var(--ds-ink-muted)]`、`rounded-[var(--ds-radius-frame)]`），以确保切换主题与夜间模式时零视觉断层。
2. **禁止全局 `filter: invert()` 假夜间模式**：所有暗色对比度必须在对应主题 CSS 的 `:root[data-theme="..."].dark` 中单独微调，确保封面图、iframe 缩略图与品牌色饱和度不被反转破坏。
3. **新增第 4 套主题的标准流程**：在 `src/styles/themes/` 新建 `<name>.css` 定义全部 `--ds-*` 日/夜变量 -> 在 `src/styles/index.css` 中 `@import` -> 在 `src/App.tsx` 的 `THEMES` 配置数组注册即可，无需改动任何业务组件样式代码。
