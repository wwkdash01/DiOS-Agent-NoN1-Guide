# DiOS A2A 任务接口

外部应用通过 A2A 提交一项工作。DiOS 异步执行任务，应用通过轮询读取状态。应用保留任务 ID，之后可查询进度、请求取消或下载已完成的成果。

本章适用于 `/api/os/runtime/a2a` 任务入口。此入口不提供消息流、推送通知或状态变更历史。

适用版本为 A2A 0.3.0、JSON-RPC 2.0 和 Runtime 契约 1。协议说明见 [DiOS 任务入口](https://github.com/HQIT/DiOS/blob/7714e8db3e69cffff121b18cdbbf51c32fd1d293/docs/design/a2a-runtime-56-58.md)。

## 接口清单

| 操作 | 调用方式 | 调用后保留 |
|---|---|---|
| [获取智能体名片](card.md) | GET · Agent Card | 目标配置的 RPC 地址 |
| [提交任务](send.md) | POST · `message/send` | 原始消息与任务 ID |
| [查询任务](get.md) | POST · `tasks/get` | 任务状态及可见成果 |
| [取消任务](cancel.md) | POST · `tasks/cancel` | 停止请求与最终状态 |
| [下载成果](download.md) | GET · 下载地址 | 文件、字节数与摘要 |

## 调用时序

![提交、轮询、按需取消及下载成果的调用顺序](sequence.svg)

如果提交时已获得最终状态，可以跳过轮询。任务尚未结束时，按客户端的等待预算安排轮询，或保留任务 ID 稍后查询。关闭连接不会取消任务。

## 调用约定

### 准备调用

在同一个 Bash 会话中依次执行获取名片、提交和查询命令。示例使用 curl、jq、uuidgen 和 Python 3。根据部署方提供的配置设置以下环境变量。

| 环境变量 | 示例 | 说明 |
|---|---|---|
| `DIOS_BASE_URL` | `https://dios.example.com` | 服务根地址，不含末尾斜杠。 |
| `PROFILE_ID` | `review` | 已授权的执行配置标识。 |
| `DIOS_TOKEN` | 由部署方提供 | 调用方的 Bearer 访问令牌。 |
| `SAMPLE_ID` | `first-item` | 本例使用的登记输入编号，实际取值由所选配置决定。 |

示例使用测试执行器和两笔合成任务。第一笔用于查询和下载，第二笔用于演示取消。报文中的 `http://test` 只代表测试环境。

### 认证与版本

以下示例统一使用 `Authorization: Bearer <token>`。提交、查询和取消共用一个 POST 地址，使用 `Content-Type: application/json`。可选请求头 `X-DiOS-Runtime-Contract` 当前支持 `1`。

### JSON-RPC 请求

| 字段 | 类型 | 含义 |
|---|---|---|
| `jsonrpc` | string | 必填，固定为 `"2.0"`。 |
| `id` | string 或 integer | 必填。关联一次请求及其响应。下一次调用可另取新值。 |
| `method` | string | 必填。`message/send`、`tasks/get` 或 `tasks/cancel`。 |
| `params` | object | 必填。由各方法定义。整个请求体不得超过 256 KiB。 |

`messageId` 标识一次提交的消息，`result.id` 标识已受理的任务，最外层的 `id` 只标识本次 RPC 请求。重发同一条消息时保留原 `messageId`，查询和取消时传入原任务 ID。

## 错误处理

先检查 HTTP 状态码。对于 RPC 方法，即便 HTTP 返回 `200`，响应仍可能包含 `error`。只有读到 `result.status.state`，才能判断任务本身的状态。

| HTTP | 错误示例 | 建议处理 |
|---|---|---|
| `401` | `AUTH_UNAUTHENTICATED` | 确认身份凭据有效。 |
| `403` | 权限不足 | 核对调用方获准的操作范围。 |
| `404` | `PROFILE_NOT_AVAILABLE` | 获取名片时核对配置是否存在且对当前主体可见。 |
| `409` | `RUNTIME_CONTRACT_UNSUPPORTED` | 核对契约版本请求头。 |
| `413` | 请求或预览过大 | 检查请求体大小或改用原始文件下载。 |
| `422` | 参数校验失败 | 检查下载格式等 HTTP 参数。 |
| `503` | 服务暂不可用 | 核实运行服务配置及依赖状态。 |

| RPC 错误码 | 含义 | 建议处理 |
|---|---|---|
| `-32700` | 解析失败 | 核对 JSON 语法与编码。 |
| `-32600` | 请求无效 | 核对版本、请求标识与方法名类型。 |
| `-32601` | 方法不存在 | 使用协议方法名，例如 `tasks/get`。 |
| `-32602` | 参数无效或提交冲突 | 结合 `error.message` 核对输入及原消息。 |
| `-32001` | 任务不可见 | 核对任务 ID、原配置及对象权限。 |
| `-32002` | 任务不可取消 | 查询原任务，显示已确定的结果。 |
| `-32003` | 不支持推送 | 改用 `tasks/get` 轮询。 |
| `-32004` | 操作不受支持 | 使用非阻塞提交，移除流式、续订或追加消息选项。 |
| `-32005` | 输出格式不兼容 | 允许 `application/json`。 |
| `-32603` | 内部错误 | 已知任务 ID 时查询原任务。首次提交回执丢失时按原消息重试。 |

<details>
<summary>HTTP 401 · 缺少身份凭据</summary>

```json
{
  "detail": "AUTH_UNAUTHENTICATED"
}
```

</details>

<details>
<summary>HTTP 200 · JSON-RPC 任务不可见</summary>

```json
{
  "error": {
    "code": -32001,
    "message": "Task not found"
  },
  "id": "query-003",
  "jsonrpc": "2.0"
}
```

</details>
