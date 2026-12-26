# 08 · 独立通用设计点规范（与参考站提取型共存）

> **核心定位**：`ui-reverse` 的设计点库（`src/data/design-points.json` + `/design-points/<slug>/`）采用**双来源共存架构**——并非每一个好的 UX/UI 模式都必须绑定参考站点或复刻一整套网站。

---

## 1. 两类设计点共存模型

| 类型（`originType`） | 数据来源 | 关联字段约定 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **`extracted`（默认 · 提取型）** | 来自完整逆向拆解的独立再创作站点 `sites/<slug>/` | `sourceSiteSlug`、`sourceSiteName`、`sourceUrl` 指向所属作品 | 从优秀真实站点提炼的构图、节奏、交互组件 |
| **`standalone`（独立通用型）** | 来自用户零碎描述、行业成熟范式或原创交互实验 | `originType: "standalone"`；`sourceSiteSlug: ""`、`sourceSiteName: ""`、`sourceUrl: ""`、`sourceProductNameZh: "独立通用模式"` | 不想或无需复刻整站，只想沉淀某个高频通用模式（例如「整屏分镜吸附切换」「边缘感知导航栏」「渐进式筛选抽屉」） |

**关键原则**：
- 两类设计点**共享同一张索引、同一套六维分类（首屏舞台 / 导航与筛选 / 陈列与卡片 / 信息与转化 / 交互与流程 / 叙事与页脚）、同一套提示词组合器与分页排序系统**。
- 当 `sourceSiteSlug` 为空时，详情弹窗会自动隐藏「查看所属整站示例」与「复制参考配色变量」，避免死链。
- 作品库 `designPointsBySite` 与筛选下拉会自动跳过空的 `sourceSiteSlug`，确保统计干净准确。

---

## 2. 将零碎想法沉淀为标准设计点的 6 步法

当你只有一个模糊感受或口语描述（如"滚一下就能切到下一屏，但长内容别卡住"）时，按以下 6 步收拢为可长期复用的资产：

1. **对齐专业术语**：给出行业通用中英文名称（如：`整屏分镜吸附切换 / Paged Scroll Snap Storytelling`），方便后续检索与 AI 对话沟通。
2. **定义痛点与适用边界**：说明它解决什么体感问题、适合什么页面（品牌首页/发布页/故事页），以及**不适合**什么页面（长表单、密集表格后台）。
3. **拆解空间与尺寸规格（`spatialSpec`）**：桌面端每章最小高度、右缘进度导轨宽度/间距、移动端降级策略。
4. **拆解交互与边缘规则（`interactionSpec`）**：滚轮/触控/键盘切换阈值、长章节边缘放行规则（防 Scroll-Jack 陷阱）、`prefers-reduced-motion` 与弹窗开启时禁用逻辑。
5. **写清防退化底线（`antiRegression`）**：明确 AI 生成时最容易做坏的坑（如强制硬劫持锁死滚动、移动端启用强制吸附、导轨遮挡正文等）。
6. **补齐独立可交互 Demo（`/design-points/<slug>/index.html`）**：无需依赖任何整站，直接用极简 HTML/CSS/JS 做出能亲手试手感的区域演示，并登记至 `src/data/design-points.json`。

---

## 3. 命名约定

- 独立通用设计点统一以 **`standalone-`** 为目录与 `id`/`slug` 前缀（例如：`design-points/standalone-chapter-snap-deck/index.html`），一眼即可与站点提取型区分。
