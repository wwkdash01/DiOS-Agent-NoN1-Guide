# M1 技术选型与决策依据

[设计索引](README.md) · [总体架构](architecture.md) · [接口契约](contracts.md)

## 版本与证据

**已锁定**指指定提交的依赖文件有明确版本。**候选**指 G1 已核查发行物或历史用法，仍需在目标环境验证。**协议基线**只约束通信双方。各项版本按运行端区分，不能互相替代。

| 运行端 | 组件与版本 | 依据及验证范围 |
|---|---|---|
| DiAgent 公共依赖 | CPython 3.12，Linux amd64；FastAPI 0.169.1、openai 3.76.1、opentelemetry-api 1.46.2 | [546d9af 公共锁](https://github.com/wwkdash01/DiAgent/blob/546d9af30043b411c7c485a3f44b64664494f2c2/requirements/common.txt) |
| DiAgent · Pydantic AI | `pydantic-ai-slim[openai]==2.84.0` | [框架锁](https://github.com/wwkdash01/DiAgent/blob/546d9af30043b411c7c485a3f44b64664494f2c2/requirements/pydantic-ai.txt) · [独立安装与构建验证](https://github.com/wwkdash01/DiAgent/pull/20) |
| DiAgent · DeepAgents | `deepagents==0.7.58`、`langchain-openai==1.8.11`、`mcp==1.30.0` | [框架锁](https://github.com/wwkdash01/DiAgent/blob/546d9af30043b411c7c485a3f44b64664494f2c2/requirements/deepagents.txt) · [独立构建验证](https://github.com/wwkdash01/DiAgent/pull/21)。G1 调研时的 0.7.56 已由该基线更新 |
| 外部应用 · MCP 服务端 | Python 3.12，官方 MCP Python SDK，候选 `mcp==2.4.1`、`mcp-types==2.4.1` | G1 核查发行包和依赖声明。待验证联合安装、启动及实际握手 |
| 受管工具通道 | MCP `2025-06-18` | DiOS 受管握手协议基线。个人客户端另行协商 |
| 外部应用 · Runtime | Python Runner，候选 `ag-ui-protocol==1.0.0`，PostgreSQL 持久化 | 待核目标锁、事件映射与重连行为。数据库沿用应用部署版本 |
| 外部应用 · 浏览器 | React，CopilotKit 的 `@copilotkit/react-core` 1.92.1 为比对基线；历史 `@ag-ui/client` 1.0.5 | `/v2` 是导出子路径。目标版本以受验锁文件为准，只有直接使用客户端才增加直接依赖 |
| DiAgent · 遥测导出 | 候选 `opentelemetry-sdk`、`opentelemetry-exporter-otlp-proto-http`、`opentelemetry-proto` 1.46.2 | API 的锁定不能证明 SDK 已启用或已成功导出 |

## 业务工具协议与 SDK

**T11　外部应用用 Python 封装业务工具。** 采用[官方 MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)提供 MCP 服务端，优先无状态 [Streamable HTTP](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports)。在现有 FastAPI 应用下独立挂载 ASGI 子应用，由父应用统一管理启动和关闭。短操作优先返回 JSON。业务操作号与结果保存在应用侧，恢复查询不依赖原 HTTP 连接。

| 决策项 | 依据与约束 |
|---|---|
| 实现库 | [Python SDK 发行包](https://pypi.org/project/mcp/)提供协议处理、工具声明及传输支持。应用负责身份映射、业务参数与原生事务，避免自行维护协议分发逻辑。 |
| 传输选择 | 受管回调需要跨进程 HTTP 接入、来源校验和资源授权。个人清单[参考实现](../../docs/agentic-native/README.md)使用本地 stdio，不能据此推断受管 HTTP 已通过联验。 |
| 会话策略 | 优先无状态传输，避免把页面参与、业务去重或工具执行资格保存在连接中。长操作由业务记录和状态查询承接。 |
| 依赖兼容 | 候选 2.4.1 在 Python 3.12 下要求 Pydantic ≥ 2.12、httpx2 ≥ 2.10、sse-starlette ≥ 3。须与实际 Web 依赖共同解析、锁定、冷启动，检查多进程是否重复初始化。 |
| 协议兼容 | 按 [MCP 初始化规范](https://modelcontextprotocol.io/specification/2025-06-18/basic/lifecycle)验证协议版本、能力和工具 Schema。不得根据 SDK 主版本推定双方兼容。 |
| 复验条件 | SDK、代理前缀、授权资源地址或握手版本变化时，重验发现、受众、工具列表、授权调用、拒绝路径和中断查证。握手成功不授予调用权。 |

**备选部署。** 当联合依赖解析失败或应用生命周期与 SDK 无法兼容时，再评估独立 MCP 服务进程。拆进程需要单独处理网络、身份传递、部署和故障恢复。

## 框架与运行隔离

**S01、T03–T07**　保留 [DeepAgents](https://github.com/langchain-ai/deepagents) 兼容路径，Pydantic AI 优先采用 [Slim 与显式依赖](https://ai.pydantic.dev/install/)。分别构建，避免文本入口或历史读取提前加载另一个框架。部署者指定框架与入口，缺少能力时明确拒绝。换框架须复验手动与受管入口、Task 与 Service 的适用组合。

同一实例内，可信异步负载按轮隔离上下文、取消范围与模型客户端。无法证明隔离时采用实例内受限执行进程。全局互斥会阻塞无关请求，单纯增加容器也无法证明同实例隔离。验证时让甲等待、乙完成，取消甲后核对乙仍可继续。清理状态不明时保留占用。

## 通信与双端适配

**S02、S03、T08、T17**　内部采用 [Chat Completions](https://platform.openai.com/docs/api-reference/chat) 兼容文本流，非文本扩展须显式协商。外部应用接收 JSON 与 SSE，按原请求只读续订，超出保留窗口时读取快照。将提交与续读分开，避免重连触发第二次执行。

DiAgent 的 Python Adapter 解释原生事件。DeepAgents 适配消息块，Pydantic AI 适配 [PartStartEvent、PartDeltaEvent 与 PartEndEvent](https://ai.pydantic.dev/api/messages/)。起始帧可能携带正文，结束快照不能重复追加。DiOS 确认事件身份、授权和顺序，应用侧 Python Runtime 只把可见部分映射为 [AG-UI 事件](https://docs.ag-ui.com/concepts/events)。框架直接输出 UI 事件会把展示协议和执行框架绑定在一起，也无法替代平台授权。

## 对话组件与操作协调

**S04–S06、T15–T18**　复用 [CopilotChat](https://docs.copilotkit.ai/reference/v2/components/CopilotChat) 的订阅和布局，通过受控输入与建议操作接入应用后端。默认提交可能另行发起执行，因此应用 Runtime 统一受理并通过 PostgreSQL 持久排队。同人同会话按序，浏览器刷新只恢复展示。

页面使用独立 SSE 通知和 HTTP 反馈。多页可参与，只有一个页面具备提交资格。最后一页退出时按[写入与恢复](contracts.md#写入与恢复)裁决。仅当结果确定、历史完整且只有一份可见答复时，才允许省略最后一次模型复述。复验须覆盖重复提交、接管保值及后续指代。

## 身份与授权

**T12–T14**　个人直连优先复用企业 IdP。应用作为 OAuth 受保护资源，核验发行者、受众、稳定主体、组织与当前权限。采用[资源发现](https://www.rfc-editor.org/rfc/rfc9728)、[资源指示器](https://www.rfc-editor.org/rfc/rfc8707)及授权码与 PKCE S256。M1 未指定统一 IdP 厂商，也不新建授权服务。账号关联以受信身份为准，禁止按显示名或邮箱推断。

受管路径使用独立应用凭据与逐轮本人委托。沿用 [DiOS 应用绑定](https://github.com/HQIT/DiOS/pull/105)及已有签发链，分别核验执行和结果接收权。凭据换发、撤权或组织调整时重新核验，详见[逐轮核验变更](https://github.com/HQIT/DiOS/pull/117)。

## 执行追踪

**S07、T19**　首期仅采集 traces。Pydantic AI 路径要求导出，其他框架按能力声明。Python SDK 经 [OTLP HTTP Exporter](https://opentelemetry-python.readthedocs.io/en/latest/exporter/otlp/otlp.html) 使用 [OTLP/HTTP Protobuf](https://opentelemetry.io/docs/specs/otlp/) 同机直达 DiOS，复用现有时间轴与查询权限。首期不依赖独立 Collector，也不要求容器获得可写遥测目录。

逐 span 核验来源与轮次。正文默认关闭，缺失阶段不得补零。部分拒收时不能整批重发。导出失败不改变业务操作结果。跨机采集或新增指标、日志信号时重新评估传输和部署边界。
