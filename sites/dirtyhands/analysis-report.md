# 深度界面逆向与跨界重构报告：CALCE STUDIO（原型：`https://dirtyhands.space/`）

## Phase 0：解构目标站点特征（Why Before What）
`dirtyhands.space` 是一家极具颠覆性的手作空间器物官网。当绝大多数设计工作室靠高清摄影拼贴与渐隐卡片彰显“质感”时，它反其道而行之——将整个网页视作一张可被触碰的**建筑手稿纸面与湿润泥料画布**：
- **纯白底色与建筑稿纸格线**：通体高纯度白纸 `#ffffff` 搭配 `1px` `#d9d9d9` 等距水平辅助线（`.rules`），正文严格贴合格线行距排布。
- **巨幅窄高压缩字体反差**：标题采用类铅活字海报极高对比窄体（*CoFo Cinema* -> *Antonio* 映射），在屏幕上方拉出 17vw 巨幅标语后瞬间降维至紧凑 `17px–18px` 笔记本正文。

---

## Phase 1：语义映射与跨领域重构选型
由于本展示集此前已完成景德镇粗陶建筑器物公社（`ATELIER KILN®`），为遵守跨界重构**垂直领域绝不重复**的核心法则，本案将其跨界重塑为：
- **全新垂直领域**：**CALCE STUDIO** —— 位于米兰与赫罗纳的**生石灰（Slaked Lime）建筑墙面浮雕与仿石灰泥壁画（Scagliola）工坊**。
- **核心规范系统**：
  - Archival Sheet：`#ffffff`
  - Pressed Carbon Ink：`#000000`
  - Ruled Margin Grid：`#d9d9d9`

---

## Phase 2：核心交互与签名微动效复刻清单（5 大关键力学）
1. **实时高度场法线照明抹刀画布（Procedural Heightfield Relief Canvas）**
   - 直接逆向提取并重构原型 `clay.js` 底层核心物理逻辑：在全局覆盖一层 `mix-blend-mode: difference` 离屏网格高度场画布。用户滑动鼠标或指尖时实时计算左右上下高度偏导法线（`gx`, `gy`）渲染灰泥高光斜坡与缓慢干燥衰减；顶部常驻「Wipe Plaster」按钮供随时抹平手稿。
2. **纸质横线笔记本衬底（Ruled Typography `.rules`）**
   - 利用与行高精准锁定的 `repeating-linear-gradient` 为简介、合伙人传记及空间说明段落铺设纸质笔记本横线。
3. **随滚动依次拉伸的获奖名录分隔线（Scroll-Drawn Awards Hairlines `.aw li`）**
   - 复刻原型的仪式感细节：进入视口瞬间，通过 `scaleX(0) -> scaleX(1)` 与 `calc(var(--i) * 0.1s)` 阶梯延迟，由左向右平稳绘出 5 道水平分割线。
4. **顶部多声部环境泛音卷积声景（Multi-Chord Ambient Synth `sound.js`）**
   - 顶栏 `Sound` 按钮内嵌实线/正弦波动画切换，激活真实 `AudioContext` 依次循环演奏 4 组低通滤波温暖大七/九和弦。
5. **扇形样本卡悬停平正与全屏横向项目抽屉（Fanned Cards & Case Slider Drawer）**
   - 首屏双倾斜样本牌悬停回正高亮；点击「OUR PROJECTS」任意墙面委托项目即平滑开启全屏白色档案层与横向滑览图册。

---

## Phase 3：可访问性与无障碍退化策略
- **减弱动态偏好支持**：在 `prefers-reduced-motion: reduce` 下自动禁用高度场连续重绘循环与波浪帧动画，直接静态展示所有网格分隔线。
- **双语精确对照**：英文遵循建筑事务所简洁规范语调，中文结合水磨石、白云石生石灰与壁画工艺专业词汇完整重构。
