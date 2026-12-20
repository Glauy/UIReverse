# 06 · 去 AI 感摄影美术指导规范与资产替换清单（SOP）

> **核心结论**：当前全库图片统一存放于 `/src/assets/images/`（共 **254** 个本地文件），已被所有独立站点、首页画廊封面与区域设计点共用。之所以当前部分图片显得「AI 感重、拉低模板高级感」，根因不是工具本身，而是早期生成提示词落入了 **对称工具桌摆拍、屏幕指指点点团队、高微反差 HDR 与人造轮廓光** 等 AI 常见套路。本规范与配套清单 `/src/data/image-manifest.json` 旨在将全站视觉系统升级为「**真实中画幅/胶片编辑摄影**」，并支持按优先级分批原地替换、零改动生效。

---

## 一、 现状诊断：为什么目前这些图显“AI 味”？

| 问题症状（附实图观察） | 典型示例 | 为什么拉低模板高级感 |
|---|---|---|
| **1. “摆拍匠人 + 对称满桌道具”综合征** | `CALCE`（灰度粉尘老人抹墙）、`MERIDIAN`（桌面整整齐齐排 6 把木刨）、`ECHOGRID`（实验台刻意堆满金属弹簧与岩石） | 现实商业官网或顶级画册不会把几十件工具像货架一样排在前景桌面；高度对称 + 过度戏剧化柔光烟雾一眼就能看出 AI 拼贴。 |
| **2. “团队指着假屏幕微笑”商务图库风** | `CineBoard 帧迹`（两人站在窗前指着乱码监视器屏幕、旁边立着乱码分镜板） | 一旦画面出现“人手指向屏幕 UI”、“模糊的剪贴板手写字”、“完美露齿微笑 + 逆光城市天际线”，品牌可信度立刻坍塌为廉价 SaaS 宣传图。 |
| **3. HDR 高微反差与塑料皮肤质感** | `Moremud`（水花颗粒过度锐化）、部分工程师/主理人肖像 | 真实中画幅/35mm 镜头存在物理景深衰减、暗部过渡柔和与肤质颗粒；全画面从前景到背景每一根汗毛和水花都 razor-sharp 是典型数字合成感。 |
| **4. 缺乏“负空间构图”与品牌色调锁定** | `MOZHI 墨枢`（古建斗拱下面放一条荧光绿激光线配蓝图） | 顶级网站（如 Aesop、Cereal、Teenage Engineering、OVEN+CO）讲究 **1 个克制主体 + 40% 安静留白**，而非塞满各种元素去图解产品功能。 |
| **5. 跨站高复用（65 张图多站共用）** | 同一张工作室或器材图在 2~3 个发散版里重复出现 | 破坏不同产品谱系（`Editorial / Spatial / SaaS / Hardware`）之间的独立气质隔离。 |

---

## 二、 真实编辑摄影五条美术指导红线（`Anti-AI-Slop`）

以后无论是重新生成替换现有图片，还是为全新站点生成首图，提示词必须严格遵守以下五项结构准则：

1. **真实物理镜头与胶片光学特征（Optical Signature）**
   - 必须指定真实的物理器材与底片光学特性，拒绝 `"8k ultra detailed, hyperrealistic, studio masterpiece, cinematic glow"` 等 AI 词汇：
     - **编辑/人文（Editorial）**：`Mamiya 7 II 65mm f/4 + Kodak Portra 400`，自然窗光、柔和高光滚落、可见颗粒。
     - **空间/建筑（Spatial）**：`Hasselblad 500C/M Planar 80mm f/2.8 + Kodak Portra 160`，安静建筑侧向天光、低饱和矿石/原木本色。
     - **SaaS/工具（SaaS — 物景隐喻）**：`Leica M6 Summicron 35mm f/2 + Ilford HP5 / Fuji Pro 400H`，**禁止拍电脑屏幕或软件界面**（真实 UI 应由 HTML/DOM 渲染；摄影仅拍建筑光影、纸本装帧、精密实体道具）。
     - **硬件/科学（Hardware）**：`Phase One XF IQ4 120mm Macro`，漫反射顶箱柔光、深沉纯哑黑、克制的氧化铝漫反光。
2. **单一视觉重心 + 35–45% 呼吸留白（Single Subject + Negative Space）**
   - 一张图只拍 **一个克制的主体**（一道建筑光影切面、一个旋转机械旋钮微距、一只静置石板上的陶瓷器皿），将其置于三分点而非正中心，周围留出至少 `35%–45%` 的干净墙面、地面、水面或暗室负空间。
3. **单向自然光源（Single Directional Daylight / Controlled Spot）**
   - 仅允许阴天漫射北窗光、真实阴雨户外天光或单一建筑筒灯；**严禁**出现蓝橙双色轮廓光（Teal-Orange Rim Light）、人造雾气耶稣光（God Rays）和夸张霓虹反光。
4. **“三不拍”铁律（Strict Negative Guardrails）**
   - 不拍**手指指着屏幕/白板/分镜板**的人物群像；
   - 不拍**桌面整齐排开超过 3 件工具**的对称陈列；
   - 不拍**带可读伪文字、假图表、激光线或网页 UI 画面**的摄影图。
5. **色彩极性与宿主站点明暗一致（Tonal Polarity Lock）**
   - 如果站点是暗室风（如 `#0a0a0a`），配图需带有压暗中间调（`Cinestill 800T / low-key overcast`），避免亮白高饱和糖水图把页面刺穿；如果站点是手账暖纸风（如 `#f1efea`），配图需保持低反差暖米灰调。

---

## 三、 统一资产路径、原图备份与按需替换清单机制

### 1. 路径统一 & 原图无损备份
- **唯一图库目录**：`/src/assets/images/`
- **原图安全备份**：[`/backups/original-images/`](../backups/original-images/) —— 已将现有全部 **254** 个本地文件完整备份至独立目录（位于 `src/assets/` 之外，不参与 `vite build` 打包）。任何替换都只原地覆盖，原图随时可回退，**绝不直接删除旧图**。
- **全量分级台账**：[`/src/data/image-manifest.json`](../src/data/image-manifest.json)（共 **257** 条记录，含实测像素、`aspectRatio`、所属站点及按需分级状态 `status`）。

### 2. 先评估再生成（省额度分层策略）

> **铁律**：优质图与达标图一律保留、零额度消耗；已完成重制并标记为 **`verified_editorial`** 的资产，**后续禁止再次生成覆盖**。

| 状态 (`status`) | 数量 | 含义与处理策略 |
| :-: | :-: | :--- |
| **`keep_as_is`** | **217 张** | 经逐张审视，构图、光影与质感均自然克制（含 **49 张**首页封面与绝大多数内页实拍）——**直接保留，不消耗生成额度**。 |
| **`verified_editorial`** | **12 张** | **已完成去 AI 化实拍级重制并归档**（`04 Moremud` / `10 CALCE` / `25 MERIDIAN` / `28 MOZHI` / `29 CineBoard` / `30 ECHOGRID` / `visaro` / `flexora-zhengshi` / `55 SUYOU` / `66 ZHUOYI` / `68 CHUYIN` / `69 YINGJIE`），原图已存于 `/backups/original-images/`——**后续无需再次生成**。 |
| **`deferred_optional`** | **24 张** | 其余次要图或非必须图——**暂不调用生图工具**，除非后续用户明确点名精修对应单页。 |
| **`missing_on_disk`** | **3 项** | `freshfold` 站点与设计点引用的 3 张磁盘缺失文件线索（`rongjie_*`），后续修单站时按需处理。 |
| **`vector_exempt`** | **1 项** | 矢量 SVG 资源，无需处理。 |

### 3. 替换操作闭环
1. **永远备份先行**：替换前先确认 `/backups/original-images/` 留档；
2. 生成前先查 `/src/data/image-manifest.json`：凡 `status` 为 `keep_as_is` 或 `verified_editorial` 的条目**直接跳过**，绝不重复消耗额度；
3. 如用户后续另行指定精修条目，按条目 `aspectRatio`、`promptEn` 与 `negativeRules` 生成后原地覆盖 `/src/assets/images/<filename>`，并立即把 `status` 改为 `"verified_editorial"`。


