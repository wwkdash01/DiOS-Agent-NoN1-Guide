# M1 能力基线与设计增量

| 既有基础 | 沿用部分 | M1 需要建设的能力 |
|---|---|---|
| DiOS Worker 执行 Task | 实例管理、审批、模型与工具访问 | 增加独立 Service 入口，按轮核验委托、派发、停止和结果接收 |
| [应用绑定](https://github.com/HQIT/DiOS/pull/105) | 应用与平台关联 | 明确授权人员、登记专用身份、撤权后阻止新调用 |
| DiAgent 框架运行 | 框架原生推理、工具调用与重试 | 声明镜像入口能力，分别适配 Task 与 Service，隔离会话历史 |
| 应用页面与原生业务操作 | 当前用户权限、校验、事务、业务记录 | 在组件中反馈 Agent 操作，经 MCP 复用相同业务动作，支持用户接管 |

以 [DiOS](https://github.com/HQIT/DiOS/tree/feat/lightweight-runtime-32) 和 [DiAgent](https://github.com/HQIT/DiAgent/tree/master) 的接收分支为对照。分支持续演进，[波次记录](../../project/M1/waves/README.md)保留各次验证范围。
