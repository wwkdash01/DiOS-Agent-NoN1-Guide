# 工程建设

截至 2026-12-29，M1 正在验证第二波候选。首波三项已在开发仓合入，其中一项获上游接收。

| 里程碑 | 阶段 | 开发进度 | 接收进度 | 当前范围 |
|---|---|---|---|---|
| [M1](#m1) | G2.2 | 3/65 | 1/65 | 登记与撤权、本人委托、模型配置和文本会话 |
| [M2](../product/README.md#m2) | G0 | — | — | 数字员工派工、执行与验收 |
| [M3](../product/README.md#m3) | G0 | — | — | 通过助理办理 M2 的工作 |

M1 统计 DiOS 和 DiAgent 的公开增量。按编号去重，开发仓与上游分别按实际合入计数。[GitHub Project](https://github.com/users/wwkdash01/projects/1) 保留任务状态与变更记录。

## M1

### 建设全景

配置冻结、入口声明和手动会话隔离已在开发仓合入。受管请求从实际派发到业务提交的完整路径尚待联验。

![M1 目标架构与各系统的开发、接收进度](M1/assets/progress.png)

D1 的四项增量分属两波。D1a 与 DL1 已在开发仓合入，DD1 与 D1b 正在开发。图中任务旁的分数按主要增量计算，各模块对应的增量见[工作包](M1/work-packages.md#图中模块与增量归属)。

| 建设范围 | 开发进度 | 接收进度 | G2.2 在建内容 |
|---|---|---|---|
| [DiOS](M1/work-packages.md#dios) | 1/45 | 1/45 | 调用登记与关闭、主体撤权、目录与身份登记、本人委托、配置隔离 |
| [DiAgent](M1/work-packages.md#diagent) | 2/20 | 0/20 | 工具调用分片校验、文本入口和中断历史 |
| 合计 | **3/65** | **1/65** | 8 个公开增量处于候选验证阶段 |

同一增量可支持多项任务，只计一次。应用侧验证另列在[波次记录](#波次与验证)。此前已接收的[应用绑定 #105](https://github.com/HQIT/DiOS/pull/105)单列。

### 从模块查任务

| 架构位置 | 当前建设项 | 后续建设项 |
|---|---|---|
| DiOS 应用接入与 Service 执行 | [登记与关闭](https://github.com/wwkdash01/DiOS/issues/4)、[本人委托](https://github.com/wwkdash01/DiOS/issues/16)、[专用身份](https://github.com/wwkdash01/DiOS/issues/24) | [实例调度](https://github.com/wwkdash01/DiOS/issues/5)、[认领与启动](https://github.com/wwkdash01/DiOS/issues/10) |
| DiOS 模型与工具通道 | [配置选择与实例隔离](https://github.com/wwkdash01/DiOS/issues/6) | [模型授权](https://github.com/wwkdash01/DiOS/issues/8)、[工具授权](https://github.com/wwkdash01/DiOS/issues/9) |
| DiAgent 入口与框架执行 | [入口与文本会话](https://github.com/wwkdash01/DiAgent/issues/4)、[候选校验](https://github.com/wwkdash01/DiAgent/issues/8) | [事件流适配](https://github.com/wwkdash01/DiAgent/issues/6)、[受管启动](https://github.com/wwkdash01/DiAgent/issues/7) |

### 已合入增量

| 模块 | 开发仓 | 上游 | 接收状态 |
|---|---|---|---|
| O1a 配置与镜像冻结 | [DiOS #26](https://github.com/wwkdash01/DiOS/pull/26) | [DiOS #101](https://github.com/HQIT/DiOS/pull/101) | 已合入 |
| D1a 入口能力声明 | [DiAgent #16](https://github.com/wwkdash01/DiAgent/pull/16) | [DiAgent #28](https://github.com/HQIT/DiAgent/pull/28) | 评审中 |
| DL1 手动会话隔离 | [DiAgent #17](https://github.com/wwkdash01/DiAgent/pull/17) | [DiAgent #27](https://github.com/HQIT/DiAgent/pull/27) | 评审中 |

### 建设顺序

[首波](M1/G2.1/README.md)确定服务修订、可用入口与历史归属。[第二波](M1/G2.2/README.md)核验同笔请求、本人权限与答复。第三波计划补齐镜像选择、资源选择、凭据和框架装配，为后续受管执行准备条件。

### 建设档案

| 要查的问题 | 记录 |
|---|---|
| 后续各波建设什么，前置有哪些？ | [十波建设路线](M1/roadmap.md)和[增量依赖表](M1/dependencies.md) |
| 图上的模块对应哪些任务？ | [模块与增量归属](M1/work-packages.md#图中模块与增量归属)列出各模块开发、接收进度及原始 Issue |
| 用户故事由哪些模块实现？ | [需求与工程责任矩阵](M1/traceability.md)按 US 编号关联任务与判断依据 |

### 波次与验证

| 波次 | 受验范围 | 状态 |
| --- | --- | --- |
| [G2.1　初始部署与隔离](M1/G2.1/README.md) | 数据库初始化、身份归属、运行入口预检和会话隔离 | 限定范围已验收，六份交付已内部合入 |
| [G2.2　调用授权与本人业务](M1/G2.2/README.md) | 调用登记、单轮委托、本人创建、撤权与答复历史 | 十项功能、十一份候选交付已完成分项验证，待终审 |

#### 使用者与验证对象

| 使用者 | 验证对象 |
| --- | --- |
| 业务人员与应用管理员 | [首次登录](M1/G2.1/business.md)、[私有物料归属与调岗](M1/G2.2/business.md) |
| 服务部署人员 | [框架与入口预检](M1/G2.1/platform.md)、[专用身份和实例选择](M1/G2.2/platform.md) |
| 应用与适配器开发者 | [工具分片和文本会话](M1/G2.2/agent.md)、[委托和回调授权](M1/G2.2/platform.md) |

#### 证据归属

| 来源 | 记录内容 |
|---|---|
| [DiOS 原仓证据目录](https://github.com/HQIT/DiOS/tree/223869d7077ed71e7d791fa726973d5414d0f43f/docs/design/evidence) | 对应版本的专项技术证据与验证结果 |
| [工程手册](https://github.com/HQIT/DiOS/blob/223869d7077ed71e7d791fa726973d5414d0f43f/docs/engineering/handbook.md) | 验收依据、责任范围与版本要求 |
| 各波次记录 | 跨系统操作、参与变更、适用版本、观察结果、限制与原仓引用 |

复核时按记录所列版本定位原始材料。原仓更新不改变历史结论。未公开的测试数据、身份凭据和日志不随证据索引分发。
