# Kite Canvas (`kite-canvas`) · 同域高保真复刻审查报告

> 参考源：`https://kite.new/`
> 同源对照：保留初代跨领域发散版 **`PLOTLINE 绘排`**（`sites/kite-plotline/`，工业 CMF 材质规范平台）；本版为严格回归参考站**同一领域与产品目标**的 **Replica 02 · Kite 原域协同设计画板**（AI 智能体与人类团队共用的共享设计画布）。

---

## Stage 1 · 全页实测遥测与结构拆解

- **桌面端基线**：`1440px` 视口 · 全高约 `8461px` · 背景 `#fafafa` · 正文墨色 `rgba(5,5,5,0.88)` · 页脚 `#f5f5f5`
- **移动端基线**：`390px` 视口 · 全高约 `7681px`
- **核心视觉与动效机制**：
  1. 滚动变形顶栏（`y=0` 极简仅 Logo 与登录 → 下滑呈现磨砂玻璃、`Product/Resources/Docs/Blog/Pricing` 导航与黑色主 CTA）。
  2. 首屏非对称分栏 + 蓝色文本选区高亮光标（`ChatGPT | Cursor` 徽章）+ 右侧出血 macOS 窗口（窄工具轨 + AI 智能体对话流 + `Caramel` 影院主画板 + `Phone — Home` 实时绘制框 + 底部工具栏）。
  3. 单色双轨无限跑马灯（`Cursor / Codex / Claude Code / Gemini / VS Code / GitHub Copilot / Claude` 矢量标志）。
  4. 五组黏性左栏分节（每节标题配外科式粉彩荧光标记词，右侧配建筑刻度尺与品红十字准星）：
     - `Design systems`（薄荷绿）：`Detour` 实时变量检查器（Colour `Plum/Navy/Forest`、Shape `Round/Sharp` 联动整板）。
     - `Collaboration`（天空蓝）：暖粉背景 `Sequel · Shop` 陈列墙 + `Jun / ChatGPT / Maya / Claude` 四个漂浮具名游标与可筛选卡片。
     - `Walkthroughs`（浅玫粉）：浅紫舞台 + 半透明紫播放条 + 暖橙 `awake` / 蔚蓝 `active` 双手机界面 + 圆框人像讲解气泡。
     - `Working prototypes`（浅桃色）：点阵网格 + 蓝色大选框包住 19 个线框屏 + `{ } Create prototype`（本版真实可点击试玩原型弹窗）。
     - `Use any AI model`（浅青色）：同心圆制图罗盘 + 垂直滚轮切换模型 + 随模型联动柔彩背景晕染。
  5. Details 横向轮播：实时鼠标牵引翡翠玻璃噪点 2D `<canvas>`、内嵌 `float.app` 网页画框、多格式嵌入圆环与多端断点卡。
  6. 巨幅发丝线平台分发条（`Kite for Mac / Windows / Chrome / Figma`）。
  7. 天空蓝等高线收尾帧（蓝框轮换 `Claude / ChatGPT / Cursor / Gemini` 徽章）。
  8. 浅网格制图页脚（虚线列标、`464` 标注、`24 × 24 / r 12.9` 风筝构造线稿、可真实切换全局 `System / Light / Dark` 的选框按钮）。

---

## Stage 2 & 3 · 瑕疵过滤与同域保真策略 (`Adopt / Adapt / Reject`)

| 区块 | 决策 | 具体处理 |
|---|---|---|
| S0 顶栏 | **Adopt** | 精准复刻滚动变形逻辑，增加 `EN / 中文` 实时双语切换。 |
| S1 首屏影院画板 | **Adapt** | 剔除原站受版权保护的影视剧海报，替换为本地无版权风险的霓虹夜景电影剧照（`yingjie_crimson_still` / `yingjie_cobalt_still` / `yingmu_hero_wide`）；将内联光标徽章置于选区右上避免窄屏折行碰撞。 |
| S3 设计系统 | **Adopt** | 补全真实 `<select>` 主题色（`Plum / Navy / Forest`）与圆角（`Round / Sharp`）实时联动整个 `Detour` 画板。 |
| S4 暖粉商城墙 | **Adapt** | 用 10 张本地高质量器物实拍配色彩叠印还原 `Sequel · Shop` 的多巴胺色彩阵列，并保留 4 个漂浮游标与标签降噪筛选。 |
| S6 19 屏原型 | **Adopt + Upgrade** | 原站仅为静态演示框；本版将 `Create prototype` 升级为真实可翻页的交互原型预览弹窗。 |
| S11 主题开关 | **Adopt + Upgrade** | 真实驱动全局 `:root` / `html[data-theme="dark"]` 变量并在 `localStorage` 持久化。 |

---

## Stage 5 · 10 维商业审查清单

- [x] **1. 产品域一致性**：严格回到 AI 智能体 + 人类协同设计画板目标，与 `kite-plotline` 形成清晰同源对照。
- [x] **2. 视觉保真度**：建筑制图细网格、粉彩荧光词、刻度尺与品红准星、蓝框四角句柄全链路贯通。
- [x] **3. 首屏张力与零遮挡**：双端标题无孤字、选区徽章零碰撞、右侧出血窗口层次清晰。
- [x] **4. 交互真实性**：3 标签工作台、设计变量下拉联动、商店筛选、走查播放、19 屏原型弹窗、模型轮盘、实时着色器、FAQ 与浅深切换全部真实可用。
- [x] **5. 本地化图片规范**：100% 本地 `/src/assets/images/` 实拍图，`brokenImages === 0`，零外部失效链接。
- [x] **6. 双轨跑马灯**：双组 `width: max-content` 无缝滚动，全部使用清晰内联 SVG 品牌标志。
- [x] **7. 排版与对比度**：中文标题正体（`font-style: normal`），浅/深双模式文字对比度达标。
- [x] **8. 动效克制与降级**：支持 `prefers-reduced-motion: reduce`。
- [x] **9. 移动端 390px 适配**：零横向溢出、网格自然收束为双列/单列。
- [x] **10. 物理隔离与构建**：独立 5 文件目录结构，无污染主站点样式。
