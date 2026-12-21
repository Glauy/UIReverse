# 03 · 新增参考站点与发散版本操作清单（SOP）

每次分析新的参考网站，或对已收录参考网站进行第 2、第 3 次独立发散时，按以下步骤顺序执行，可保证构建零报错、首页展示与详情切换全部自动生效。

---

## 第一步：确定目录名（`slug`）

所有作品目录均位于 `/sites/` 第一层下：

- **全新参考站点**：直接用参考站短名，如 `/sites/stripe-press/`、`/sites/acme/`。
- **已有参考站的新增发散版本**：**不要修改或覆盖旧目录**，平级新建 `<原站前缀>-<新产品特征>`，例如：
  - 发散 01（保留）：`/sites/brightpath/`
  - 发散 02（新增）：`/sites/brightpath-timbre/`

---

## 第二步：生成并落位定制实拍风配图

- 所有图片资产统一生成并存放在 `/src/assets/images/` 下，严禁直接外链不稳定的第三方图床（如 Unsplash）。
- **美术指导红线**：所有提示词必须遵循 [`06-image-art-direction-sop.md`](./06-image-art-direction-sop.md) ——采用真实光学器材参数（`Hasselblad / Mamiya / Leica + Portra/HP5`）、克制单主体+`35–45%` 留白与单向自然光；严禁「指屏幕团队」「对称工具满桌摆拍」「伪 UI 界面与炫酷激光霓虹光」。
- 新生成的每张图片须同步登记至 `/src/data/image-manifest.json`（含 `aspectRatio`、`promptEn`、`status`），且不同站严禁直接照搬同一张封面图。
- 站点内所有 `<img>` 标签必须包含：
  - 精确路径 `/src/assets/images/<filename>.jpg`
  - `referrerpolicy="no-referrer"`（HTML 中）或 `referrerPolicy="no-referrer"`（JSX 中）
  - `onerror` 兜底容错样式，防止断图破坏首屏。

---

## 第三步：创建单站独立五件套

在 `/sites/<slug>/` 下完整写入：
1. `tokens.css`：提取自原站构图比例、真实色板、字体尺度与动效曲线。
2. `styles.css`：包含 `@import "tailwindcss";` 与 `@media (prefers-reduced-motion: reduce)` 规则，严格还原原站无边框/卡片边界纪律。
3. `index.html`：独立页面入口（忠实保留原站顶栏信息架构、Hero 构图拓扑与区域设计点组合，同时默认面向目标语言并保留轻量双语切换）。
4. `main.js`：独立交互脚本，确保所有按钮与交互控件真实可用、表单具备 `aria-live="polite"` 校验反馈。
5. `analysis-report.md`：中文逆向解析报告（含 Phase 1.2 IA/构图锁定、3–6 个核心设计点区域规范与跨领域载体定位）。

---

## 第四步：在总览目录与分类映射中注册

### 1. 追加一条记录到 `/src/data/sites.json`

```json
{
  "slug": "brightpath-timbre",
  "referenceName": "BrightPath",
  "referenceUrl": "https://brightpath-wbs.framer.website/",
  "referenceGenre": "Warm Conservatory Editorial & Two-Tone Serif Craft",
  "analyzedAt": "2026-12-09",
  "variantLabel": "发散 02 · TIMBRE 声律集",
  "variantLabelEn": "Variant 02 · TIMBRE",
  "productName": "TIMBRE Conservatory",
  "productNameZh": "TIMBRE 声律集 · 现代器乐、指弹编曲与室内乐 1 对 1 伴学社",
  "vertical": "1-on-1 Acoustic Instrument, Fingerstyle & Chamber Music Studio",
  "verticalZh": "面向零基础成年人与青少年的一对一古典钢琴、木吉他指弹、大提琴室内乐及合成器采样伴学工坊",
  "summary": "中文再创作摘要，说明视觉 Token 提取、业务跨界定位与交互亮点。",
  "summaryEn": "English summary for bilingual mode.",
  "coverImage": "/src/assets/images/timbre_music_studio_1796810326541.jpg",
  "previewPath": "/sites/brightpath-timbre/index.html",
  "reportPath": "/sites/brightpath-timbre/analysis-report.md",
  "files": ["index.html", "tokens.css", "styles.css", "main.js", "analysis-report.md"],
  "signatureMoments": ["保留的机制 1", "保留的机制 2", "保留的机制 3"],
  "signatureMomentsEn": ["Preserved mechanic 1", "Preserved mechanic 2", "Preserved mechanic 3"]
}
```

> **注意**：如果是同源发散版本，请确保 `referenceUrl` 与原记录一致，并在旧记录与新记录上补充 `variantLabel` / `variantLabelEn`，整页详情页即会自动展示同源版本切换栏。

### 2. 在 `/src/App.tsx` 中绑定所属设计谱系

打开 `src/App.tsx` 顶部的 `CATEGORY_MAP`，为新 `slug` 分配以下常见门类之一（未显式配置的会默认归入 `editorial`，新增项目优先选择前六类，已有 `hardware` 作品照常保留）：
- `'ecommerce'`：电商与零售
- `'photo'`：摄影与影像
- `'spatial'`：空间与文旅
- `'saas'`：SaaS 与 AI
- `'service'`：教育与服务
- `'editorial'`：品牌与出版
- `'hardware'`：硬件与科学（仅显式指定时使用）

---

## 第五步：提炼并接入可复用设计点区域（Design Points）

为新分析站点提炼 **3–5 个可复用区域级设计点**（不只是抽象形容词，而是完整的构图语法 + 交互效果）：

1. 在 `/design-points/<point-slug>/index.html` 创建可独立预览的区域 Demo（由 `vite.config.ts` 自动打包，Zero 嵌套滚动条：Hero 舞台使用 `100vh` + `overflow: hidden` 且不加多余模拟顶栏，操作按钮悬浮在右下角；统一使用 `/src/assets/images/` 本地图片与 `prefers-reduced-motion` 降级）。
2. 在 `/src/data/design-points.json` 追加结构化元数据，`sourceSiteSlug` 与 `sites.json` 的 `slug` 保持一致（系统会自动在顶部「设计点」列表与该站点的整页详情页中关联展示）：

```json
{
  "id": "goodgarms-centered-opposing-hero",
  "slug": "goodgarms-centered-opposing-hero",
  "sourceSiteSlug": "goodgarms",
  "sourceSiteName": "Good Garms",
  "sourceProductNameZh": "拾影集 SHIYING",
  "sourceUrl": "https://www.goodgarms.com/",
  "regionRole": "hero",
  "titleZh": "设计点中文标题",
  "titleEn": "English Design Point Title",
  "summaryZh": "中文设计点说明（包含构图逻辑与复用价值）。",
  "summaryEn": "English summary.",
  "grammarTagsZh": ["标签1", "标签2"],
  "grammarTagsEn": ["Tag 1", "Tag 2"],
  "spatialSpecZh": "空间与容器边界语法（Preserve）。",
  "spatialSpecEn": "Spatial & container grammar.",
  "interactionSpecZh": "触发、反馈与时序机制。",
  "interactionSpecEn": "Trigger, feedback & timing.",
  "antiRegressionZh": "防退化红线。",
  "antiRegressionEn": "Anti-regression rule.",
  "demoPath": "/design-points/goodgarms-centered-opposing-hero/index.html",
  "analyzedAt": "2026-12-10"
}
```

> `regionRole` 可选值：`'hero'`（Hero 舞台）、`'matrix'`（信息矩阵）、`'discovery'`（筛选与导航）、`'showcase'`（陈列与卡片）、`'narrative'`（叙事与页脚）。

---

## 第六步：验证检查清单

在终端执行以下检查确认上线无误：

```bash
# 1. 校验原生站点 JS 语法
node --check sites/<slug>/main.js

# 2. 校验 TypeScript 类型与 Vite 多入口全量打包
npm run lint
npm run build

# 3. 确认整站与设计点构建产物均存在
ls -d dist/sites/<slug> dist/design-points/<point-slug>
```
