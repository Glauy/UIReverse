# 深度界面逆向与跨界重构报告：TERRAMETRICS（原型：`https://www.myhealthprac.com/`）

## Phase 0：解构目标站点特征（Why Before What）
`myhealthprac.com` 是一个围绕个人健康生物标志物与功能医学医生协同构建的诊断平台。面对极容易令人压抑紧张的医疗体检主题，设计团队反其道选用了**温润矿物石灰岩中性色系统**：
- **柔和去焦虑的中性矿物色系**：全站摒弃刺眼的纯医院蓝或白，使用暖米白（`#f1f1f1`）、卵石浅灰（`#d4d2cf`）、砂岩米褐（`#c5b197`）配合柔和碳黑（`#1f1f1f`），营造出可长期托付的科学严谨与有机平静感。
- **双人群同构转化架构**：同时满足面向终端用户「读懂指标不慌张」和专业医师「批量对照多患者化验单」的双重诉求。

---

## Phase 1：语义映射与跨领域重构选型
为保证与既有展示集（包含阳台植物、声学器物等所有项目）**彻底零领域重复**，本案将原型跨领域映射为：
- **全新垂直领域**：**TERRAMETRICS** —— 面向葡萄园种植者与独立农艺顾问的**深层土壤微生物、阳离子交换与风土根系诊断平台**。
- **核心颜色映射表**：
  - Limestone White Ground：`#f1f1f1`
  - Pebble Surface：`#d4d2cf`
  - Warm Clay Beige：`#c5b197`
  - Obsidian Charcoal Ink：`#1f1f1f`

---

## Phase 2：核心交互与签名微动效复刻清单（5 大关键力学）
1. **双箭错位滑动胶囊按钮（Sliding Dual-Arrow Pill `.button_link`）**
   - 严格复刻原型标志性 CTA 构型：纯黑圆角胶囊包裹右侧纯白圆形轨道（`.circle_link`），内部上下藏两枚同方向箭头；鼠标悬停时首枚斜向上飞出视野、第二枚顺滑由左下升入补位。
2. **五格方块密度的土壤生物标志物跑马灯（Assay Marquee with 5-Cube Meters）**
   - 复刻原型 `550 pmol/L Vitamin B12` + 5 个小方格严密度评分条的横向无缝循环流（`28.4 cmol/kg CEC`、`4.2% Active Carbon`、`410 µg/g Mycorrhizal`），悬停自动缓停供细读。
3. **暗室周期时间轨道拨盘（Orbital Horizon Timeline Dial）**
   - 复刻原型黑色阶段过渡区的环形时间轨道，点击「48h Core / 30d Amendment / Full Vintage」三个时间锚点时，环圈偏转角平滑旋转 `0° → 120° → 240°`，联动右侧对应年份收益要点。
4. **五维操作模式选项卡与种植者/顾问双栏对照卡**
   - 保留 5 种操作模式（`Root Probes / Soil Lab / Remineralize / Frost Watch / Estate Log`）即时切换面板内容，并紧邻「庄园主 vs 农艺师」对比卡与流畅网格高度过渡的 FAQ 手风琴。
5. **暖褐收尾候补预订带**
   - 使用原型最底部的标志性砂岩米褐 `#c5b197` 淡雅渲染提交栏。

---

## Phase 3：可访问性与无障碍退化策略
- **减弱动态偏好兼容**：`prefers-reduced-motion: reduce` 生效时暂停跑马灯水平滚动，取消旋转与平滑扩展过渡动画。
- **清晰数值排印**：所有化验定量指数严格使用 `tabular-nums` 等宽数字，保证切换与扫描视觉稳固。
