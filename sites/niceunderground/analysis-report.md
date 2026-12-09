# 深度界面逆向与跨界重构报告：SYNTAX BOTANICA（原型：`https://niceunderground.xyz/`）

## Phase 0：解构目标站点特征（Why Before What）
`niceunderground.xyz` 是新媒体艺术家与创意技术专家 Antonio Pezzella 的个人创作实践档案，其核心理念是 **"Artworks that run on rules, data and people"**。站点的视觉哲学极为反潮流：
- **暗室剧场高反差美学**：摒弃纯白背景或彩色霓虹，采用 `#070707` 极深黑灰底色配 `#d5d1c7` 做旧羊皮石色正文墨水，所有分隔线限定在 14% 透明度。
- **排印错落节奏**：`Stagger--display` 12 列网格逐行向右错落推演全大写重型字体（`line-height: 0.9`），搭配仅 `10px–11px` 的等宽机械索引注记（`IBM Plex Mono`）。

---

## Phase 1：语义映射与跨领域重构选型
为保证全新且不重样的主题体验，本案将其跨界重构为：
- **全新垂直领域**：**SYNTAX BOTANICA** —— 北欧媒体艺术家 Nora Lindqvist 的**参数化植物生态装置与实时环境声景档案馆**（以波罗的海风速仪、古苔藓微伏电流及建筑物微震数据实时编译交互艺术规则）。
- **视觉规范忠实复现**：
  - Obsidian Void：`#070707`
  - Warm Stone Ink：`#d5d1c7`
  - Signal Ivory：`#fffaeb`（差值光标焦点高光）

---

## Phase 2：核心交互与签名微动效复刻清单（5 大关键力学）
1. **双重差值混合模式光标准星（Dual-Difference Reticle Cursor）**
   - 复刻原型 `Cursor__dot`（7px）+ `Cursor__ring`（22px 缓动滞后圆环 + `mix-blend-mode: difference`）。指针掠过标题或可交互条目时外环平滑扩放至 34px 形成反色咬合；移动端自动依据 `(pointer: coarse)` 彻底隐去。
2. **后台实时运行算法场与规则切换矩阵（Live Canvas Engine）**
   - 复刻原型的底层视口生成艺术现场：内置四种可实时运行的规则模拟引擎——`BOOLEAN_CANOPY_V4`（二进制逻辑门随鼠标扰动翻转）、`MOSS_ATTRACTOR_09`（植物生物电轨道引力连线）、`HARMONIC_LADDER`（弗里吉亚气压频谱柱）与 `SEISMIC_SWARM`（地质微震连线网）。点击索引列表任何一行即可即时重写首页后台算法规则。
3. **12 列错落排印与字符解码扰动（Stagger + Scramble Decode）**
   - 复刻原型三行阶梯向右错落的巨型宣言，每次切换作品规则或语种时，标题字母均会通过 `░▒▓#/+=*01` 脉冲符号队列逐字解码归位。
4. **右下边缘垂直旋转声波开关 + 真实 Web Audio 合成器（Vertical-RL `Footer__sound`）**
   - 严格还原原型右侧贴边垂直排版按钮（`writing-mode: vertical-rl; rotate(180deg)`）与 `translateY(18px)` 无限流淌的 SVG 正弦路径（静音时通过 `scaleX` 平滑收束为直线）。点击真正启动浏览器 `AudioContext` 双振荡器低通滤波环境声景，并随所选作品实时变频。
5. **编年体表格索引与右栏粘滞图版档案卡（Index + Specimen Plates）**
   - 左侧极简列表（2018–2025）联动右侧粘滞档案窗口，完整呈现规则伪代码、地理位置与实验室暗室图版实拍。

---

## Phase 3：可访问性与无障碍退化策略
- **声景按需唤醒**：遵守现代浏览器自动播放限制，初始 `aria-pressed="false"` 静音，仅在用户主动点击边缘声波按钮后实例化 `AudioContext`。
- **动态敏感退化**：开启 `prefers-reduced-motion: reduce` 时，静态保留算法粒子拓扑切片，停止字符闪烁乱码与 SVG 波形无限位移动画。
