# M1

## 建设全景

截至 2026-12-29，配置冻结、入口声明和手动会话隔离已在开发仓合入。受管请求从实际派发到业务提交的完整路径尚待联验。

![M1 目标架构与各系统的开发、接收进度](assets/progress.png)

D1 的四项增量分属两波。D1a 与 DL1 已在开发仓合入，DD1 与 D1b 正在开发。图中任务旁的分数按主要增量计算，完整分母见下方建设档案。

| 建设范围 | 开发进度 | 接收进度 | G2.2 在建内容 |
|---|---|---|---|
| [DiOS](work-packages/dios.md) | 1/45 | 1/45 | 调用登记与关闭、主体撤权、目录与身份登记、本人委托、配置隔离 |
| [DiAgent](work-packages/diagent.md) | 2/20 | 0/20 | 工具调用分片校验、文本入口和中断历史 |
| 合计 | **3/65** | **1/65** | 8 个公开增量处于候选验证阶段 |

同一增量可支持多项任务，只计一次。应用侧验证另列在[波次记录](waves/README.md)。此前已接收的[应用绑定 #105](https://github.com/HQIT/DiOS/pull/105)单列。

## 从模块查任务

| 架构位置 | 当前建设项 | 后续建设项 |
|---|---|---|
| DiOS 应用接入与 Service 执行 | [登记与关闭](https://github.com/wwkdash01/DiOS/issues/4)、[本人委托](https://github.com/wwkdash01/DiOS/issues/16)、[专用身份](https://github.com/wwkdash01/DiOS/issues/24) | [实例调度](https://github.com/wwkdash01/DiOS/issues/5)、[认领与启动](https://github.com/wwkdash01/DiOS/issues/10) |
| DiOS 模型与工具通道 | [配置选择与实例隔离](https://github.com/wwkdash01/DiOS/issues/6) | [模型授权](https://github.com/wwkdash01/DiOS/issues/8)、[工具授权](https://github.com/wwkdash01/DiOS/issues/9) |
| DiAgent 入口与框架执行 | [入口与文本会话](https://github.com/wwkdash01/DiAgent/issues/4)、[候选校验](https://github.com/wwkdash01/DiAgent/issues/8) | [事件流适配](https://github.com/wwkdash01/DiAgent/issues/6)、[受管启动](https://github.com/wwkdash01/DiAgent/issues/7) |

## 已合入增量

| 模块 | 开发仓 | 上游 | 接收状态 |
|---|---|---|---|
| O1a 配置与镜像冻结 | [DiOS #26](https://github.com/wwkdash01/DiOS/pull/26) | [DiOS #101](https://github.com/HQIT/DiOS/pull/101) | 已合入 |
| D1a 入口能力声明 | [DiAgent #16](https://github.com/wwkdash01/DiAgent/pull/16) | [DiAgent #28](https://github.com/HQIT/DiAgent/pull/28) | 评审中 |
| DL1 手动会话隔离 | [DiAgent #17](https://github.com/wwkdash01/DiAgent/pull/17) | [DiAgent #27](https://github.com/HQIT/DiAgent/pull/27) | 评审中 |

## 建设顺序

[首波](waves/G2.1/README.md)确定服务修订、可用入口与历史归属。[第二波](waves/G2.2/README.md)核验同笔请求、本人权限与答复。第三波计划补齐镜像选择、资源选择、凭据和框架装配，为后续受管执行准备条件。


## 建设档案

| 要查的问题 | 记录 |
|---|---|
| 后续各波建设什么，前置有哪些？ | [十波建设路线](roadmap.md)和[增量依赖表](dependencies.md) |
| 图上的模块对应哪些任务？ | [模块与增量归属](work-packages/README.md#图中模块与增量归属)列出各模块开发、接收进度及原始 Issue |
| 用户故事由哪些模块实现？ | [需求与工程责任矩阵](traceability.md)按 US 编号关联任务与判断依据 |
| 实际验证到了哪一步？ | [波次记录](waves/README.md)按环境和场景区分已验证能力与限制 |
