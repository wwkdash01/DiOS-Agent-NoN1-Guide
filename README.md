# DiOS · DiAgent · No.N1

业务用户可以在原有应用中使用智能助理，也可以授权个人 Agent 直接办理业务。M1 以业务应用、DiOS 和 DiAgent 的协作为建设范围。

## 里程碑与当前进展

| 里程碑 | 主要目标 | 当前阶段 | 开发进度 | 接收进度 |
|---|---|---|---:|---:|
| [M1](product/README.md#m1) | Agentic Native 应用改造，支持应用内助理与个人 Agent 直连 | [G2.2 · 已完成内部交付](#m1-建设全景) | **11/65** | **1/65** |
| M2 | — | G0 · 产品设计中 | — | — |
| M3 | — | G0 · 产品设计中 | — | — |

截至 2026-12-30，上游已接收 DiOS [#101](https://github.com/HQIT/DiOS/pull/101)。DiOS [#117](https://github.com/HQIT/DiOS/pull/117)、[#118](https://github.com/HQIT/DiOS/pull/118)、[#119](https://github.com/HQIT/DiOS/pull/119) 和 DiAgent [#27](https://github.com/HQIT/DiAgent/pull/27)、[#28](https://github.com/HQIT/DiAgent/pull/28) 正在评审。受管派发、个人 Agent 直连写入与人工接管仍待端到端联验。

## 系统职责

| 系统 | 职责 |
|---|---|
| 业务应用 | 提供人工入口和 MCP 业务操作，管理本人权限、业务规则、事务与记录。 |
| [DiOS](https://github.com/HQIT/DiOS) | 通过 Worker 承载 Task 与 Service，管理执行身份、运行资源、访问授权和结果交付。 |
| [DiAgent](https://github.com/HQIT/DiAgent) | 适配智能体框架，处理模型调用、工具使用和执行事件。 |
| [No.N1](https://github.com/HQIT/No.N1) | 管理数字员工、工作分派与成果。 |

## M1 建设全景

![M1 业务应用、DiOS 与 DiAgent 的目标架构与交付索引](assets/M1.png)

| 建设范围 | G2.2 内部交付内容 | 开发进度 | 接收进度 |
|---|---|---:|---:|
| 业务应用 | 本人身份、调岗撤权与本人创建记录 | — | — |
| [DiOS](https://github.com/wwkdash01/DiOS/issues/1) | 调用登记与关闭、主体绑定与撤权、身份目录、本人委托和配置隔离 | 7/45 | 1/45 |
| [DiAgent](https://github.com/wwkdash01/DiAgent/issues/1) | 模型响应分片校验、单答复与会话历史 | 4/20 | 0/20 |

[GitHub Project](https://github.com/users/wwkdash01/projects/1) 按公开增量编号去重。开发进度统计开发仓已合入项，接收进度统计上游已合入项。业务应用不计入公开分母，已接收的[应用绑定 #105](https://github.com/HQIT/DiOS/pull/105)单列。

## 仓库内容

| 入口 | 内容 |
|---|---|
| [项目全景](#m1-建设全景) | 三方建设范围、当前波次与接收进度 |
| [docs/](docs/README.md) | 《DiOS 产品与开发指南》源文件、截图与演示视频 |
| [product/](product/README.md) | 产品目标、角色需求、用户故事与业务流程 |
| [engineering/](engineering/README.md) | 工程工作流、开发规范与质量保障 |

## 快速开始

- **上游作者**　[用户故事](product/README.md#用户故事) · [角色与需求](product/M1/requirements.md)
- **外部接入开发者**　[DiOS 产品与开发指南](https://wwkdash01.github.io/DiOS-Agent-NoN1-Guide/)
- **手册维护者**　[在 main 上更新与发布手册](engineering/standards/documentation.md#手册仓维护流程)
- **业务仓贡献者**　[工程规范](engineering/README.md) · [开发任务与依赖](https://github.com/users/wwkdash01/projects/1)
