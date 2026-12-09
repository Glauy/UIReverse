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

## 第二步：生成并落位定制配图

- 所有图片资产统一生成或存放在 `/src/assets/images/` 下，严禁直接外链不稳定的第三方图床（如 Unsplash）。
- 站点内所有 `<img>` 标签必须包含：
  - 精确路径 `/src/assets/images/<filename>.jpg`
  - `referrerpolicy="no-referrer"`（HTML 中）或 `referrerPolicy="no-referrer"`（JSX 中）
  - `onerror` 兜底容错样式，防止断图破坏首屏。

---

## 第三步：创建单站独立五件套

在 `/sites/<slug>/` 下完整写入：
1. `tokens.css`：提取自原站真实色板、字体与动效曲线。
2. `styles.css`：包含 `@import "tailwindcss";` 与 `@media (prefers-reduced-motion: reduce)` 规则。
3. `index.html`：独立页面入口（建议默认面向目标语言并保留顶栏语言切换、三段式顶栏与清晰无废话的排版结构）。
4. `main.js`：独立交互脚本，确保所有按钮与交互控件真实可用、表单具备 `aria-live="polite"` 校验反馈。
5. `analysis-report.md`：中文逆向解析与跨领域产品定位报告。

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

> **注意**：如果是同源发散版本，请确保 `referenceUrl` 与原记录一致，并在旧记录与新记录上补充 `variantLabel` / `variantLabelEn`，详情抽屉即会自动展示同源版本切换栏。

### 2. 在 `/src/App.tsx` 中绑定所属设计谱系

打开 `src/App.tsx` 顶部的 `CATEGORY_MAP`，为新 `slug` 分配四大谱系之一（未显式配置的会默认归入 `editorial`）：
- `'editorial'`：编辑与出版
- `'spatial'`：空间与品牌
- `'saas'`：SaaS 与工具
- `'hardware'`：硬件与科学

---

## 第五步：验证检查清单

在终端执行以下检查确认上线无误：

```bash
# 1. 校验原生站点 JS 语法
node --check sites/<slug>/main.js

# 2. 校验 TypeScript 类型与 Vite 多入口全量打包
npm run lint
npm run build

# 3. 确认构建产物存在
ls -d dist/sites/<slug>
```
