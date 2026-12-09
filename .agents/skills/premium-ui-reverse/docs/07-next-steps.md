# 07 — 下一步与待验证问题

## 优先验证

### 1. Quick 模式在纯 chat 中是否够用

只把 `SKILL.md` 复制到一个没有文件访问的 chat，给它一个 URL，看它是否能：

- 完成产品语境、8 维拆解、体验清单；
- 选出 3–6 个 signature moments；
- 定义新垂直领域产品；
- 输出中文报告 + 拆分代码；
- 不创建不存在的文件 / 工作区。

如果不够，优先补 `SKILL.md` 的 Quick playbook，而不是增加全文长度。

### 2. 跑完 Victoria Lavine 当前 run

当前 run：

```text
.ui-reverse/sites/victorialavine-home/runs/fieldnote-coffee/
```

状态：`captured`。

待完成：

1. 8 维拆解；
2. 决策原则；
3. 3–6 个 signature moments + 保留契约；
4. 新垂直领域产品；
5. Token；
6. build；
7. 中文报告；
8. 模板卡 + 模式卡；
9. evidence + `verified`。

### 3. 同一网站跑第二个模型 / run

目标：验证：

- 新 run 不会覆盖旧 run；
- 两份分析报告可以不同；
- 两个产品形态可以不同；
- `runs/README.md` 对比表可用；
- 模板卡按 run 并存。

### 4. 模板卡 / 模式卡是否真的可复用

选一个 signature moment（例如 draggable sticker field），尝试在新产品中复用：

- 机制是否独立于原站美术；
- 移动端 / touch / reduced-motion 是否可降级；
- pattern card 是否足够让另一个项目直接理解。

## 待决策问题

1. 工作区目录是否要从 `.ui-reverse/` 改成可见的 `ui-reverse-workspace/`？
2. Quick 模式写文件时，默认当前目录平铺，还是默认一个 slug 子目录？
3. 一个 run 是否永远只产出一个产品？如果以后要一个 run 多个产品，是否增加 `product/variants/`？
4. Prompt 版本如何命名（`v1` / 日期 / 语义版本）？
5. 模板卡的 tags / 评分 / 预览图规范是否需要统一？
6. 大型截图和视频是否需要在 `archive/` 之外做压缩策略？
7. 是否需要为 `references/` 增加一个 `00-index.md`，还是保持 `SKILL.md` 的读取表就够？

## 后续增强

- 为 `workspace.py` 增加 `compare` 命令，生成 run 对比表。
- 增加 `library/templates/_example.md` 和 `library/patterns/_example/` 示例。
- 增加 Quick 模式的最小示例（一个完整 URL → 报告 + 代码）。
- 增加 Victoria Lavine 的完整 run 作为 golden sample。
- 考虑把 `docs/05-decisions.md` 拆成 `docs/decisions/ADR-*.md`，如果决策继续增长。
