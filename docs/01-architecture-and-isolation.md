# 01 · 系统架构与多站物理隔离设计

> 核心原则：**首页使用 React + TypeScript 作为策展检索入口；每一个被拆解与再创作的目标站点保持 100% 原生独立文件目录。**

---

## 1. 为什么采用「React 索引中心 + 原生隔离子目录」

在多网站逆向再创作项目中，不同参考站往往拥有完全冲突的视觉语言与底层机制（例如复古胶片拼接、纯暗房 Web Audio、日照色温表盘、800 VDC 工业直流矩阵、暖宣纸法务档案等）。如果把它们全部写成首页工程中的 React 页面组件，会出现三个明显问题：

1. **CSS 与字体互相污染**：全局 Reset、CSS 变量、暗黑模式、自定义滚动条与动画曲线会互相打架。
2. **依赖与交互耦合**：某一个站点的 Canvas/音频/视差逻辑改动，容易误伤其他页面或拖慢主包体积。
3. **交付物无法独立抽离**：难以把单个成品单独发给他人打开或直接参考代码。

因此项目采用 **「混合总览 + 物理隔离」** 架构：

```text
├── index.html                        # React 首页入口 (/)
├── vite.config.ts                    # 自动发现 sites/*/index.html 与复制报告/配图
├── docs/                             # 本架构与规范文档中心
├── src/
│   ├── App.tsx                       # 首页画廊/索引/搜索/舞台弹窗
│   ├── components/
│   │   ├── SitePreviewThumbnail.tsx  # 视口虚拟化 1440×900 首屏缩略图引擎
│   │   ├── SiteDetailDrawer.tsx      # 详情元数据、同源版本切换与报告阅读抽屉
│   │   └── MarkdownReader.tsx        # 无 HTML 注入风险的 Markdown 渲染器
│   ├── data/
│   │   └── sites.json                # 唯一索引清单（Homepage 唯一数据源）
│   └── assets/images/                # 各站点定制生成的配图资源
└── sites/                            # 每个分析成品各自一个平级独立目录
    ├── studioloop/
    ├── brightpath/                   # 参考 BrightPath 的发散 01
    ├── brightpath-timbre/            # 参考 BrightPath 的发散 02
    └── <next-slug>/
        ├── index.html                # 独立页面入口 (/sites/<slug>/index.html)
        ├── tokens.css                # 提取自原站的设计令牌（色值、字体、动效曲线）
        ├── styles.css                # @import "tailwindcss"; 与组件级样式
        ├── main.js                   # 纯原生 ES Module 交互、双语词典与状态逻辑
        └── analysis-report.md        # 逆向拆解与跨领域重构分析报告
```

---

## 2. 构建管线如何自动衔接（`vite.config.ts`）

不需要在配置里手写每个新站点的路由，构建与预览全自动生效：

1. **多页面自动发现（`discoverSiteInputs`）**：
   - 构建时会遍历 `sites/` 下所有**一级子目录**。
   - 只要检测到 `sites/<slug>/index.html`，会自动注册为 Rollup 构建入口 `site-<slug>`，并输出至 `dist/sites/<slug>/index.html`。
   - **重要边界**：扫描只支持 **一层目录深度**（`sites/<slug>/`），不要把站点放到二层嵌套目录（如 `sites/brightpath/v1/`）中，否则会破坏自动发现与既有 URL。
2. **报告与静态配图自动拷贝（`closeBundle`）**：
   - `src/assets/` 会完整复制到 `dist/src/assets/`，确保各站点引用的 `/src/assets/images/...` 在生产构建后依然可访问。
   - 每个站点目录下的 `analysis-report.md` 会自动复制到 `dist/sites/<slug>/analysis-report.md`，供首页抽屉按需 `fetch()` 加载渲染。

---

## 3. 单站五件套规范

| 文件名 | 职责边界 |
| :--- | :--- |
| `tokens.css` | 只定义 `:root` CSS 变量（提取的原站色板、字族、阴影、标准缓动曲线）。 |
| `styles.css` | 以 `@import "tailwindcss";` 开头，包含站点基础排版类、`tabular-nums` 及 `@media (prefers-reduced-motion: reduce)` 降级保护。 |
| `index.html` | 独立完整文档，包含 `<html lang="zh-CN">`、字体引入、三段式顶栏及结构化区域；外链图片必须带 `referrerpolicy="no-referrer"` 与兜底样式。 |
| `main.js` | 独立交互脚本，使用 `type="module"` 引入；建议保留中英双语切换与真实可验证交互（计算器、筛选器、表单校验 `aria-live="polite"`）。 |
| `analysis-report.md` | 记录原站提取的 Token 表、跨领域再创作定位思路、保留的核心体验机制（Signature Mechanics）与交互实现说明。 |
