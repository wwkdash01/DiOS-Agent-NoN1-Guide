# DiOS · DiAgent · No.N1

本项目支持个人通过通用 Agent 办理业务、企业在业务应用中集成智能助理，以及通过数字员工平台分派和管理工作。

本仓库集中维护三个项目的产品设计、技术架构、工程建设、协作规范与验收记录。

## 里程碑与当前进展

截至 2026-12-29，M1 已完成部分功能验证，受管派发与个人直连写入尚未完成端到端联验。

| 里程碑 | 主要目标 | 当前阶段 | 开发进度 | 接收进度 |
|---|---|---|---|---|
| [**M1**](project/M1/README.md) | 实现 Agentic Native 业务应用改造，支持个人 Agent 直连与应用内助理代办 | G2.2 开发与验证 | **3/65** | **1/65** |
| [**M2**](product/M2/README.md) | 实现工作分派、异步执行、跨轮协作、人工介入与成果验收 | G0 产品设计 | — | — |
| [**M3**](product/M3/README.md) | 支持通过应用助理完成数字员工的工作分派、介入与验收 | G0 产品设计 | — | — |

两列进度均按 [GitHub Project](https://github.com/users/wwkdash01/projects/1) 中 DiOS 和 DiAgent 的计划增量总数统计。**开发进度**计入内部开发仓已合入的增量，**接收进度**计入上游仓库已合入的增量。G0、G1 阶段以「—」表示。

## 系统目标架构与职责

![系统总体架构](architecture/assets/overview.svg)

| 系统 | 定位 | 核心职责 |
|---|---|---|
| [DiOS](https://github.com/HQIT/DiOS) | 智能体运行平台 | 提供 Task 与 Service 执行入口，管理执行身份、运行资源、实例生命周期、访问授权与结果交付。 |
| [DiAgent](https://github.com/HQIT/DiAgent) | 智能体执行框架适配与运行 | 适配 DeepAgents 与 Pydantic AI，负责上下文管理、模型调用、工具调用及执行追踪。 |
| [No.N1](https://github.com/HQIT/No.N1) | 数字员工工作平台 | 管理数字员工、工作分派、执行轮次、人工介入与成果验收。 |
| 业务应用 | 业务能力与人机协作载体 | 通过前端和 MCP 提供业务操作能力，管理业务权限、规则、事务与数据。 |

## 仓库内容

| 目录 | 内容 |
|---|---|
| [product/](product/README.md) | 产品愿景、里程碑规划、用户故事、业务流程。 |
| [architecture/](architecture/README.md) | 总体架构、各系统内部架构、模块职责、接口契约与技术决策。 |
| [project/](project/README.md) | 建设全景、工作包与依赖、开发波次、分项验证及上游接收进度。 |
| [acceptance/](acceptance/README.md) | 里程碑联合验收、版本组合与交付结论。 |
| [engineering/](engineering/README.md) | 研发工作流、协作机制、设计评审、开发交付、质量控制与版本管理。 |

## 快速开始

- **上游作者**：[用户故事](product/M1/user-stories/README.md) → [产品目标与里程碑](product/README.md) → [系统架构](architecture/README.md)
- **外部接入开发者**：[开发者文档](docs/README.md)
- **其他维护者**：[工程规范](engineering/README.md) → [建设全景](project/M1/README.md) → [联合验收](acceptance/README.md)
