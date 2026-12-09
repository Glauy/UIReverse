# 04 — 案例：Victoria Lavine

> 这个案例是「为什么需要 signature moments」的关键证据。  
> 真实运行目录：`.ui-reverse/sites/victorialavine-home/runs/fieldnote-coffee/`

## 网站是什么

- URL：https://www.victorialavine.com/
- 类型：romance / romcom 作者个人品牌站 + 图书营销单页
- 目标：作品发现、newsletter 订阅、社交关注、活动与代理联系
- 受众：romance / romcom 读者，以及出版、媒体、活动合作方
- 视觉世界：剪贴簿桌面——横线纸、粉色 / 奶油色、拍立得、贴纸、胶带、撕纸、手写体、跑马灯缎带

## 关键体验

### 1. 首屏可拖拽贴纸场

- 6 个贴纸围绕中央拍立得和作者名字。
- `react-draggable`，自由拖动，`grab / grabbing` 光标。
- 拖放后位置保留，不回弹。
- hover 时：阴影加深、旋转 6°、上移 8px、放大 1.05，弹性曲线 `cubic-bezier(.34, 1.56, .64, 1)`。
- 入场时每个贴纸用 0.6s `ease-out` 旋转到自己的角度（-12° 到 10°）。

**为什么重要：** 它把「作者主页」变成可玩的剪贴簿，是最能建立 romcom 人格的交互。它不是一条抽象原则，而是一个必须被记录的 signature moment。

### 2. 跑马灯缎带

- 重复文案、长时长 `linear infinite`、旋转的缎带。
- 用作 section 分隔、社会证明和节奏。
- 同一页面有多条，时长随内容长度变化。

### 3. 纸片 hover 物理感

- Polaroid：hover 回正、放大 1.02、阴影加深。
- 书封：hover 旋转 2°、放大 1.05；内层封面保持 -6° 倾斜；层叠阴影。
- 撕纸卡片：hover 抬起、旋转 1°、放大 1.05。
- 导航下划线：宽度 0 → 100%。
- Logo：-12° → 0。

### 4. 剪贴簿层叠系统

横线纸背景、胶带、撕纸边、贴纸、拍立得、swash / script 字体共同构成统一世界观。  
这不是单个装饰，而是一套「纸感系统」。

## 它暴露了旧版 Skill 的什么问题

1. **8 维拆解不会自动捕获拖拽贴纸。**  
   它能分析层级、节奏、对比、状态、动效，但「首屏可以拖动贴纸」这种具体机制需要单独的体验清单。

2. **抽象原则会丢掉灵魂。**  
   如果只提炼「playful / scrapbook / 亲密」这样的原则，新产品可能完全失去可拖拽的乐趣。

3. **通用交互清单会误伤。**  
   旧版 Phase 5 强制 modal / FAQ / scroll progress；这个站没有这些，硬加会破坏气质。

4. **「高级」不等于「克制的极简」。**  
   这个站是 playful maximalism，同样有高质量设计。Skill 不能把一种审美当成 universal premium。

## 不该复制的参考站缺陷

- 没有 `prefers-reduced-motion` 回退。
- 没有 `touch-action` 处理。
- 拖拽贴纸不可键盘操作。
- 自由拖动可能遮住中央名字 / 文案。

新实现应该保留交互意图，但补上移动端、触摸、键盘、reduced-motion 和边界约束。

## 当前 run 状态

- Run ID：`fieldnote-coffee`
- 原始 Run ID（时间戳-模型）：`20261209-004354-deepseek-v4-1-flash-a`
- 模型：`deepseek-v4.1-flash`
- Agent：`opencode`
- 变体：`A`
- 状态：`verified`
- 已有：采集、8 维拆解、体验清单、原则、signature moments/保留契约、新产品、Token、build、报告、模板卡
- 报告：`analysis/report.md`
- 产品：`product/product.md`
- 构建：`product/build/`
- 模板卡：`library/templates/fieldnote-coffee.md`

## 下一步

1. 查看 `analysis/report.md` 与 `product/build/index.html`。
2. 如果要换模型 / prompt / 变体，创建新 run；目录/ID 使用产品 slug 加后缀（例如 `fieldnote-coffee-b`），时间戳和模型记录在 `run.md`。
3. 如果要接真实后端，保留现有 empty/invalid/loading/success 状态与双语错误文案。
4. 如果要复用，优先读 `library/patterns/draggable-tasting-tags/`、`paper-artifact-hover/`、`marquee-ribbon/`。
