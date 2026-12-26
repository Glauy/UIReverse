# 项目文档中心 · `ui-reverse`

本目录用于沉淀 **高端站点逆向分析与再创作工坊（`ui-reverse`）** 的架构决策、多发散组织规范、首页交互策略以及日常新增站点操作清单，避免时间久了遗忘关键约定。

---

## 文档导航

| 文档 | 内容说明 | 适用场景 |
| :--- | :--- | :--- |
| [`01-architecture-and-isolation.md`](./01-architecture-and-isolation.md) | 混合架构说明：React 总览首页 + 独立子目录机制、Vite 多入口发现规则与单站五件套约定 | 理解仓库为什么这样分层、排查构建与资源路径问题 |
| [`02-multi-variant-divergence.md`](./02-multi-variant-divergence.md) | 核心设计决策沉淀：一源多发散（1:N）平级策略、首页渐进式披露、以及视口虚拟化首屏缩略图原理 | 回顾技术选型原因，避免后期误改回紧耦合结构 |
| [`03-add-new-site-sop.md`](./03-add-new-site-sop.md) | 新增参考站点或同源第 N 次发散的完整操作步骤（目录命名、`sites.json` 字段与验证命令） | 每次新增分析站点或重做发散版本时照表执行 |
| [`04-site-catalog-index.md`](./04-site-catalog-index.md) | 当前已收录的 23 个独立作品台账、四大设计谱系分布与同源发散映射记录 | 快速检索现有作品与参考源站对应关系 |
| [`05-design-system-tokens.md`](./05-design-system-tokens.md) | 首页设计系统规范：`styles/ + themes/` 架构、3 级背景 × 4 角色品牌色阶与 3 套主题 × 日/夜间对照表 | 规范扩展新主题或维护首页组件语义 Token |
| [`06-image-art-direction-sop.md`](./06-image-art-direction-sop.md) | **全站去 AI 感摄影美术指导规范 + 资产提示词清单**：5 项实拍光学标准与 [`image-manifest.json`](../src/data/image-manifest.json) 分批替换 SOP | 优化全站配图质感、重制封面图、生成新站实拍级配图提示词 |
| [`07-performance-and-lifecycle-sop.md`](./07-performance-and-lifecycle-sop.md) | **性能优化与资源生命周期规范（SOP）**：数据虚拟分片按需加载、`iframe` 全局并发池与 `about:blank` 即时销毁、有界 LRU 缓存及验收命令 | 新增列表/预览/数据加载逻辑时防卡顿与防内存泄漏 |
| [`08-standalone-design-points-sop.md`](./08-standalone-design-points-sop.md) | **独立通用设计点规范（与参考站提取型共存）**：`originType: "standalone"` 约定及将零碎想法沉淀为 Demo + 提示词的 6 步法 | 没有参考站点、只想单独沉淀某个通用 UX/UI 模式时照表执行 |

---

## 一句话快速回顾

- **首页**（`src/App.tsx`）：负责检索、按原站 URL/设计谱系筛选、画廊首屏浏览与详情抽屉阅读，不承载任何子站具体业务样式。
- **独立站点**（`sites/<slug>/`）：每个作品拥有独立 HTML/CSS/JS 与中文逆向报告，样式与交互 100% 物理隔离；同一参考站点允许多次发散，平级新建目录并通过 `referenceUrl` 自动串联。
- **Agent 规范入口**（`/AGENTS.md` + `/.agents/skills/premium-ui-reverse/`）：所有逆向拆解与发散构建优先遵循工作区标准目录 `.agents/skills/premium-ui-reverse/SKILL.md` 的 Phase 0–6 规范。
