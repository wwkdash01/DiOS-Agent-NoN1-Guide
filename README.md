# DiOS · DiAgent · No.N1 技术文档

本仓库维护三个项目的产品设计、系统架构、应用接入指南、工程规范及验证证据。

[在线文档](https://wwkdash01.github.io/DiOS-Agent-NoN1-Guide/) · [版本与兼容性](CHANGELOG.md) · [项目进度](https://github.com/users/wwkdash01/projects/1)

## 系统职责

![交互式服务与异步工作的调用关系](architecture/assets/overview.svg)

| 项目 | 职责 |
| --- | --- |
| [DiOS](https://github.com/HQIT/DiOS) | 管理 Task 和 Service 两类入口的执行身份、运行资源、授权与结果交付。 |
| [DiAgent](https://github.com/HQIT/DiAgent) | 适配智能体框架，执行任务或处理会话请求，接入模型和工具。 |
| [No.N1](https://github.com/HQIT/No.N1) | 组织数字员工、工作分派、轮次、人工介入及成果验收。 |

交互式请求由应用后端调用 DiOS Service。异步工作由 No.N1 组织，通过 DiOS Task 执行。业务应用负责最终权限校验、事务及业务记录。图中包含多个里程碑的目标。M1 聚焦应用内助理与个人直连，数字员工派工另见 [M2](product/M2/README.md)。各项能力的验证范围见[版本说明](CHANGELOG.md)。

## 文档目录

| 目录 | 内容 |
| --- | --- |
| [product/](product/README.md) | 产品目标、里程碑范围、角色、用户故事及业务流程 |
| [architecture/](architecture/README.md) | 系统边界、模块职责、跨系统调用与数据归属 |
| [developer/](developer/README.md) | 应用改造、服务接入、运行配置与示例 |
| [engineering/](engineering/README.md) | 开发流程、质量门禁、变更管理与验证方法 |
| [evidence/](evidence/README.md) | 按里程碑和波次归档的验证条件、操作记录、结果与限制 |

## 阅读路径

### 了解产品与架构

1. [产品目标与里程碑](product/README.md)及[需求追溯](product/M1/user-stories/requirements.md)
2. [系统架构与接口边界](architecture/README.md)
3. [工程标准](engineering/README.md)及[分项验证证据](evidence/README.md)

### 开发与接入

| 接入场景 | 参考文档 |
| --- | --- |
| 业务应用向 Agent 提供操作能力 | [应用设计与改造](developer/agentic-native/README.md) |
| 在应用中接入受管助手 | [DiOS 服务接入](developer/dios/README.md) |
| 验证已配置的独立文本服务 | [DiAgent 文本服务](developer/diagent/text.md) |
| 对接数字员工 | [No.N1 工作模型与接口范围](developer/non1/README.md) |
| 核对业务操作与数据归属 | [装箱业务示例](developer/examples/README.md) |
