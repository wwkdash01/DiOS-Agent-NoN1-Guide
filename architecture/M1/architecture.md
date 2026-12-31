# M1 总体架构

[设计索引](README.md) · [技术选型](selection.md) · [接口契约](contracts.md)

## 受管执行与双端适配

![外部应用 Runtime、DiOS Worker 与 DiAgent Service Adapter 的调用和回调关系](../../docs/agentic-native/architecture.svg)

| 边界 | 请求方向 | 返回方向 |
|---|---|---|
| 外部应用 Runtime | 根据当前登录身份受理请求，持久化本轮关联，向 DiOS Service 发起委托 | 仅把本人获准展示的事件映射为 AG-UI |
| DiOS Worker | 核验应用、本人及本轮许可，管理实例、模型通道及 E2AG 工具通道 | 确认事件归属、授权范围、公开顺序与运行终态 |
| DiAgent Service Adapter | 按部署选定的框架构造原生请求 | 解释原生协议帧，提取可核验的文本、工具和进度事实 |

部署方显式选择 DeepAgents 或 Pydantic AI，用户输入不能改变框架。Task 与 Service 共用 Worker 的运行治理，各自独立启动。Service 不经过 Task，Task 不依赖 AG-UI。既有 [A2A 任务入口](../../docs/dios/README.md)保持原契约。

## 原生业务与工具授权

![人工 API 和应用 MCP 复用业务方法，受管与个人调用分别核验](../../docs/agentic-native/mcp.svg)

前端通过原 API 办理业务，Agent 通过 MCP Tool 调用同一业务方法。工具按业务动作封装，保留原有审批、事务和结果查询。Skill 提供可选指导。

受管请求必须同时满足 DiOS 执行许可与本人当前业务权限。两套系统通过本人委托关联身份，各自在自己的边界上作出决定。个人 Agent 直连使用独立授权，不能用来接续失败的受管写入。

## 对话与页面协同

![对话事件与业务页面操作分别交付](../../docs/agentic-native/interaction.svg)

会话组件展示答复和进度。业务页面独立接收预览和接管通知。多个页面可同时反馈，只有一个页面获准提交。业务模块负责核实是否已写入，DiOS 负责说明运行是否结束。两项结果分别记录，详见[写入与恢复](contracts.md#写入与恢复)。
