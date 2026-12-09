# 深度界面逆向与跨界重构报告：FOLIO.PRESS（原型：`https://portrait.so/`）

## Phase 0：解构目标站点特征（Why Before What）
`portrait.so` 致力于打造「去中心化创作者永久个人画布」，核心针对 Linktree 千年不变的枯燥垂直按钮流进行全面降维升级：
- **极简画布留白 + 斜体人文衬线**：大片素净纯白配合冷调灰白便当格（`#f8fafc`），仅在标题关键词 *“forever”* 处引入古典人文衬线斜体形成强烈视觉定锚。
- **零摩擦即时拼搭体验**：把用户原本在后台才能看到的画布编辑能力、实时域名抢注与实时入账微商店直接搬到落地页前台可交互演示。

---

## Phase 1：语义映射与跨领域重构选型
为恪守跨界全新垂直品类绝不重样法则，本案将其跨领域重塑为：
- **全新垂直领域**：**FOLIO.PRESS** —— 面向独立**书籍装帧师、孔版印刷师（Risograph）与小众手工出版工坊的个人作品网格主页**。
- **设计系统对齐**：
  - Crisp White Ground：`#ffffff`
  - Slate Bento Surface：`#f4f6f8` / `#f8fafc`
  - Ink & Cobalt Accent：`#111827` / `#2563eb`

---

## Phase 2：核心交互与签名微动效复刻清单（5 大关键力学）
1. **实时交互式不规则便当盒画布拼搭器（Live Bento Grid Composer）**
   - 复刻原型 `col-span-2 row-span-2` 多跨度异步圆角网格，并在顶部配置实时可用工具条（`+ Add Riso Proof` / `+ Add Colophon Note` / `+ Add Workshop Link` / `Reset Grid`），点按即可当场往网格内插入真实可渲染板块。
2. **欧几里得光标距离感应徽章星阵（Proximity Scaling Constellation `OneSimpleLink_logoScale`）**
   - 完整逆向复刻 `portrait.so` 最具匠心的微观细节：环绕中央宣言散布 6 枚印刷工艺方块徽标（`RISO`、`SEWN`、`FOIL`、`LINO`、`300g`、`SOY`）；光标在邻近 240px 半径内游走时，徽标会依据距离线性平滑胀大至 `1.45×`。
3. **Hero 即时域名抢注校验栏（`folio.press/<handle>`）**
   - 保留原型首屏标志性的短链输入条，支持随输入更新预览字符与一键校验状态回馈。
4. **即时创作者画册直购到账模拟器（Instant Balance Settlement Card）**
   - 复刻原型内 `Rowan Blake · $421.67` 实时收款卡片交互：点击「Acquire Zine · $18」立即模拟零抽成直达工作台余额 `$342.00 → $360.00`，并支持「Reset」重置反复体验。
5. **独立域与无锁死档案导出声明三栏卡片**

---

## Phase 3：可访问性与无障碍退化策略
- **减弱动态偏好支持**：在 `prefers-reduced-motion: reduce` 开启时关闭距离感应缩放与卡片按压回弹动画，保证静态稳固阅读。
- **清晰键盘与无障碍反馈**：域名确认与收款到账提示均绑定 `aria-live="polite"` 动态朗读区域。
