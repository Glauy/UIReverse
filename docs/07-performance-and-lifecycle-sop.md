# 07 · 性能优化与资源生命周期规范（SOP）

> **适用范围**：`ui-reverse` 总览 Hub（`src/`）、Vite 构建管线（`vite.config.ts`）以及后续所有新增站点/设计点接入。  
> **核心目标**：**首屏轻量化、数据按需加载、重型节点即用即毁、缓存严格有界**。

---

## 1. 背景审查与实测瓶颈（优化前基线）

截至 **85 个独立站点 / 181 个设计点** 规模，经代码与构建产物实测，卡顿与内存飙升主要由以下 5 类不规范问题导致：

| 问题层级 | 具体表现（实测基线） | 对用户的体感影响 |
| :--- | :--- | :--- |
| **1. `<iframe>` 并发挂载爆炸** | 作品库默认 `'hero'` 模式 + 设计点库默认直出 `<iframe>`，单屏同时挂载 **9–12 个完整 1440×900 / 1200×750 独立网页上下文** | 滚动掉帧、GPU 显存与内存持续暴涨、子站 WebGL/定时器/音频同时运行 |
| **2. `<iframe>` 卸载不彻底** | `HomeDesignPointStage` 一旦进入视口便永不卸载；弹窗与缩略图直接移除 DOM 节点而未重置 `src = 'about:blank'` | Chromium 延迟回收子上下文，反复切换站点/标签页内存只增不减 |
| **3. 首屏同步全量打包大 JSON** | `src/App.tsx` 顶层同步 `import sites.json`（261 KB）与 `design-points.json`（397 KB），含大量仅详情页/提示词弹窗才需的长文与规范字段；所有视图组件未懒加载，`main-*.js` 达 **1,818.5 KB** | 首屏解析与执行阻塞、初始 JS 堆内存长期驻留大量无用文本 |
| **4. 内存缓存无上限** | `src/utils/designSpec.ts` 中 `cssCache = new Map()` 无限增长，从不淘汰 | 连续浏览数十个站点后 CSS 文本长期堆积 |
| **5. 图片解码与合成开销** | 列表封面缺少 `decoding="async"`；作品库 `dist/` 因静态拷贝 + Vite 打包存在双份大体积原图（`dist/` 约 489 MB） | 滚动解码抢占主线程；构建产物偏大（需规划后续图片缩略图管线） |

---

## 2. 六大强制工程规范

### 规范 A · 数据分片与按需加载（Single Source of Truth）
- **唯一真源不变**：`src/data/sites.json` 与 `src/data/design-points.json` 继续作为编辑与脚本写入的唯一真源，禁止手工维护两套重复 JSON。
- **自动虚拟分片**：由 `vite.config.ts` 的 `splitCatalogDataPlugin` 在开发与构建阶段动态拆分出 4 个虚拟模块（构建时同步复用参考源站脱敏逻辑）：
  - `virtual:sites-lite`：列表卡片、筛选、排序与首页所需轻量字段（剥离 `summary` / `summaryEn` / `signatureMoments` / `files` / `reportPath`）。
  - `virtual:sites-details`：仅详情页按需动态 `import()` 加载的重字段映射表（`slug -> SiteDetailFields`）。
  - `virtual:dp-lite`：设计点列表、筛选、排序与标签所需轻量字段（剥离 `summary` / `spatialSpec` / `interactionSpec` / `antiRegression` / `prompt`）。
  - `virtual:dp-details`：仅详情弹窗、复制/导出提示词、首页当前激活设计点按需加载的重字段映射表（`id -> DesignPointDetailFields`）。
- **禁止**在列表视图组件或 `App.tsx` 顶层重新直接 `import sites.json` 或 `design-points.json`。

### 规范 B · `<iframe>` 全局并发上限与即用即毁（`iframeLifecycle.ts`）
- **Poster-First 默认策略**：
  - 作品库默认展示模式为 **`cover`（静态封面图，0 iframe）**；切换至 **`hero`（实时首屏）** 时，仅在鼠标悬停/键盘聚焦时激活实时视口预览。
  - 设计点库卡片静息态为 **轻量建筑线框蓝图卡（0 iframe）**，仅在悬停/聚焦或主动开启「实时」模式时按配额加载。
- **全局并发池**：统一通过 `useLiveIframeSlot(key, wanted, priority)` 申请槽位，**全局同时存活的预览 `<iframe>` 上限严格控制在 `2` 个**（高优先级悬停请求可抢占旧槽位）。
- **强制销毁上下文**：所有 `<iframe>` 在退出视口、关闭弹窗、切换 Tab（如 `DesignPointModal` 从 `stage` 切到 `prompt/specs`）、页面进入后台（`document.visibilitychange`）或组件卸载时，**必须调用 `disposeIframe(iframe)`**：先置 `src = 'about:blank'` 并释放内部窗口资源，再由 React 卸载 DOM。

### 规范 C · 路由与重型组件代码分割
- `HomeView`、`DesignPointsView`、`SiteDetailPage`、`DesignPointModal` 均采用 `React.lazy()` + `<Suspense>` 动态导入，确保首屏只加载当前路由所需代码。
- 独立弹窗与只读面板（如 `analysis-report.md`、`tokens.css`、设计规范面板）保持按需触发加载，关闭或切换对象时清空局部状态。

### 规范 D · 有界 LRU 缓存与状态释放
- **禁止无上限全局 `Map` 缓存**。统一使用容量上限（LRU 淘汰最久未使用项）：
  - `tokens.css` 原文缓存（`src/utils/designSpec.ts`）：上限 **6** 个站点。
  - 站点详情数据分片缓存（`src/utils/catalogLoader.ts`）：上限 **8** 个站点。
  - 设计点详情数据分片缓存（`src/utils/catalogLoader.ts`）：上限 **24** 个设计点。
- `SiteDetailPage` 的 `reportMarkdown`、`DesignPointModal` 的表单/预览状态在切换 `slug/id` 或卸载时必须重置清空，避免旧引用滞留。

### 规范 E · 渲染隔离与图片解码规范
- 列表缩略图组件（`SitePreviewThumbnail`、`DesignPointThumbnail`）必须使用 `React.memo` 包裹，避免父级筛选/悬浮/切换弹窗时引发整页卡片重渲染。
- 所有 `<img>` 统一声明 `loading="lazy"`、`decoding="async"` 与 `referrerPolicy="no-referrer"`。
- 卡片静息态严禁常驻 `backdrop-blur`、`will-change` 或长周期 CSS/JS 动画；仅在悬浮遮罩层或单一弹窗中使用。
- 自动轮播（如首页 Hero 卡叠）在 `document.hidden === true` 时必须暂停定时器，避免后台空转。

### 规范 F · 后续演进建议（图像资产层）
- 当前 `dist/` 中 `src/assets/images/` 被 Vite 打包（`dist/assets/`）与 `closeBundle` 拷贝（`dist/src/assets/`）同时保留了两份高分辨率原图（约 489 MB），且单图多为 700 KB–1.2 MB。
- 后续若需进一步缩减部署体积，建议增加 **480px 宽 WebP 缩略图生成脚本** 专供作品库卡片与首页封面使用，原图仅在详情页与独立子站加载；并逐步将 `sites/<slug>/index.html` 改为构建统一路径引用以消除双份拷贝。

---

## 3. 日常验收与回归检查

每次涉及 Hub 列表、详情页、预览组件或数据加载逻辑的修改后，必须执行：

```bash
# 1. 类型检查与生产构建
npm run lint
npm run build

# 2. 检查主包体积与分片是否正常（确保 sites-details / dp-details 未被塞回 main-*.js）
ls -lhS dist/assets/*.js | head -n 15

# 3. 检查生产包中无参考源站域名泄漏
grep -rn "filip.fyi" dist/assets/ dist/index.html 2>/dev/null || echo "OK: no leak"
```

---

## 4. 优化前后实测对比（85 站点 / 181 设计点）

| 指标 | 优化前 | 优化后 | 改善说明 |
| :--- | :--- | :--- | :--- |
| **`main-*.js` 首屏主包** | `1,818.5 KB` | `~1,200 KB` | 剥离 600 KB+ 详情文本与懒加载视图 |
| **设计点详情数据 (`dp-details`)** | 全量常驻主包 | 独立异步分片 **`244 KB`** | 仅弹窗/复制/组合时按需拉取（LRU 上限 24） |
| **站点详情数据 (`sites-details`)** | 全量常驻主包 | 独立异步分片 **`182 KB`** | 仅进入详情页时按需拉取（LRU 上限 8） |
| **页面与弹窗代码分割** | 全部打包进主包 | `Modal 85K` / `Home 57K` / `Detail 39K` / `DP 38K` | 按路由与交互动态加载 |
| **列表静息态并发 `<iframe>`** | **9–12 个**同时存活 | **0 个**（悬停时全局上限 **2 个**） | 离开即置 `about:blank` 立即释放上下文 |
| **`tokens.css` 内存缓存** | 无上限 `Map` | LRU 上限 **6 个** | 杜绝连续浏览后缓存无限堆积 |

