# 深度界面逆向与跨界重构报告：MINTPRESS LABS（原型：`https://www.bannerbear.com/`）

## Phase 0：解构目标站点特征（Why Before What）
`bannerbear.com` 是一款将枯燥的后端图片与 PDF 自动化渲染接口打造为高转化率独立工具品牌的典范：
- **日照暖黄（`#fff6d1`）+ 强对比薄荷绿（`#69cf95`）+ 暗室 Dracula 代码块**：用极其阳光友好的设计工作台消解开发者接口的冰冷壁垒，同时保留 `.dracula` 深炭色语法终端向工程师传递严谨与即插即用感。
- **所见即所得的活体演示策略**：直接将参数编辑框、JSON 实时报文与成品卡片拼在同一画框中，让访问者在 10 秒内验证“改参数即刻出成品”的产品闭环。

---

## Phase 1：语义映射与跨领域重构选型
为确保与既有展示集彻底零垂直领域重复，本案将其跨领域重塑为：
- **全新垂直领域**：**MINTPRESS LABS** —— 面向**建筑事务所、美术馆布展登记部与重型结构工坊的自动化工程图签、墙签铭牌与矢量印刷 PDF 生成 API**。
- **核心颜色映射表**：
  - Sunlit Drafting Canvas：`#fff6d1` / `#fef9e7`
  - Signature Mint CTA：`#69cf95` + `#18241e` 硬阴影按压描边
  - Blueprint Sky Surface：`#eef6ff`
  - Dracula Terminal Dark：`#282a36` / `#50fa7b` / `#ff79c6` / `#8be9fd`

---

## Phase 2：核心交互与签名微动效复刻清单（5 大关键力学）
1. **硬描边立体胶囊按钮（`.bb-btn-mint` Tactile Press Physics）**：悬停微浮、按下物理塌陷硬阴影 `0 1px 0 #18241e`。
2. **层叠画板与悬浮 Dracula 请求徽章（`.v5x-layer-stack`）**：实拍建筑图签桌照之上叠放可浮动响应的 JSON 请求块，直观展现设计稿与 API 载荷叠合感。
3. **实时表单 × JSON 报文 × 物理样张同步工作台**：编辑展览主标题、展区编码、材质或高亮色票，瞬间联动改写 Dracula 报文与右侧 300 DPI 铭牌样张，点击「立即盖章试打」触发物理印章飞入动效。
4. **四语言 SDK 终端切换与一键复制（Node.js / Python / Ruby / cURL）**。
5. **四大实体物理行业用例网格**。

---

## Phase 3：可访问性与无障碍退化策略
- `prefers-reduced-motion: reduce` 开启时取消按钮位移塌陷与盖章弹跳动画，保持静态 crisp 呈现。
- 全数值（毫秒延迟、毫米公差、比例尺）启用 `tabular-nums` 等宽对齐。
