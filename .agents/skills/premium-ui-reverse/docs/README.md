# premium-ui-reverse 文档

这里是**给人看**的项目文档，记录目标、架构、关键决策、案例和教训。  
它不是 AI 执行规范；AI 执行规范在 `SKILL.md` 和 `references/`。

## 文档地图

| 文档 | 内容 |
|---|---|
| `01-philosophy.md` | 这个 Skill 为什么存在、核心信念、什么算成功 |
| `02-architecture.md` | Quick / Workspace 两种模式、分层、数据流、核心概念 |
| `03-workspace.md` | Site / Run 工作区契约、目录、状态、命令 |
| `04-case-victoria-lavine.md` | Victoria Lavine 案例拆解与关键发现 |
| `05-decisions.md` | 关键决策记录（ADR 风格） |
| `06-lessons.md` | 迭代中得到的经验、失败信号、反模式 |
| `07-next-steps.md` | 待验证问题与下一步 |
| `08-skill-authoring.md` | 从这个 Skill 沉淀出的 Skill 写作方法 |

## 来源优先级

| 层 | 文件 | 读者 | 作用 |
|---|---|---|---|
| AI 入口 | `SKILL.md` | Agent | 最短入口、硬规则、模式、按需读取表 |
| AI 细节 | `references/*.md` | Agent | 按阶段加载的详细规范 |
| 人类文档 | `docs/*.md` | 人 | 目标、架构、决策、案例、教训 |
| 项目记录 | `README.md` | 人 | 从想法到当前状态的时间线 |
| 运行示例 | `.ui-reverse/` | 人 / Agent | 真实案例的工作区样例 |

## 最重要的不变量

1. **先理解 why，再动手。**
2. **新产品必须换内容 / 换垂直领域，不能做表面复刻。**
3. **保留体验 DNA，不只是抽象原则。**
4. **Quick 模式不需要工作区；Workspace 模式才需要。**
5. **Site 只是分组；Run 才是执行单元；每次 run 重新分析。**
6. **一个 run = 一份自己的报告 + 一个自己的产品 + 一张自己的模板卡。**
7. **聊天不是存储；决策、证据、产物必须落盘或写入输出。**
8. **`SKILL.md` 保持短小，细节按需加载。**
