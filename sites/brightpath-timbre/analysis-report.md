# BrightPath Reverse Engineering (Divergence 02) — TIMBRE 声律集

- **Reference Source**: `https://brightpath-wbs.framer.website/`
- **Variant**: **发散 02 · TIMBRE 声律集**（与同源「发散 01 · 知径学社」平行共存）
- **Output Directory**: `/sites/brightpath-timbre/`

---

## 1. Exact Framer Tokens Preserved from Live Inspection

本版从 `brightpath-wbs.framer.website` 实时页面提取原始设计 Token 并保留核心双色标题语态：

| Token Role | Exact Hex Value | Structural Usage |
| :--- | :--- | :--- |
| Warm Cream Canvas | `#f4f0e5` / `#f1ebe2` / `#f2eee8` | 温润纸感底色，避免传统音乐教培网站冰冷暗色或刺眼纯白 |
| Forest Sage Highlight | `#497e64` | 标志性双色标题高亮词（如 `生活频率`、`乐器色块`、`演奏导师`）及主操作色 |
| Charcoal Ink | `#1f2022` / `#211a14` | 深邃对比区（`900+ / 92% / 4.9/5` 数据墙与底部自信行动条） |
| Track 01 Indigo | `#2f2f68` | 古典钢琴与和声曲式色块 |
| Track 02 Plum | `#5e1f35` | 木吉他指弹与民谣编曲色块 |
| Track 03 Forest | `#497e64` | 大提琴与室内乐重奏色块 |
| Track 04 Terracotta | `#cf610c` | 合成器采样与数字作曲色块 |

---

## 2. Independent Vertical Positioning (TIMBRE 声律集)

以全新独立语境将 BrightPath 的「伴学信任 + 透明计划」模板重构为**现代器乐、指弹编曲与室内乐 1 对 1 伴学社**：
1. **反考级焦虑**：主轴针对成年人零基础及青少年兴趣学习，强调从「最想弹会的三首歌」入手，每次课带走 60% 慢速分轨复习包。
2. **真实声学交互**：四门声部色块除联动 12 周阶梯路线外，还内置基于浏览器 **Web Audio API** 的真实合成器/电钢和弦试听按钮（`Cmaj9` / `Fmaj7` / `Gm` / `Dmaj7`）。
3. **无年卡压迫计费**：完整复刻原站 `Simple plans · No stress, no surprises` 结构，提供单人私教 / 双人室内乐重奏即时切换与无损退费承诺。

---

## 3. Preserved Signature Mechanics (`main.js`)

1. **四色主题乐器方向探针 + Web Audio 实时声学试听**
2. **三大数据信任墙（`900+` / `92%` / `4.9/5` tabular-nums 对齐）**
3. **按声部筛选的演奏家名录（联动一键回填预约表单）**
4. **线下木质琴房 vs 居家双机位直播参数切换面板**
5. **单人 / 双人透明课时费切换 + FAQ 手风琴 + `aria-live` 预约校验**
