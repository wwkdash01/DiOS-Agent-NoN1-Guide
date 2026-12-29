# 查询任务

**POST** `/api/os/runtime/a2a/profiles/{profile_id}`　`tasks/get`

读取指定任务的当前状态。调用方需要目标任务的 `run.read` 权限。查询不会创建新的执行尝试。使用提交时的 `RPC_URL` 和 `TASK_ID`。

## 请求示例

**Bash · 查询同一任务**

```bash
TASK=$(curl -fsS "$RPC_URL" \
  -H "Authorization: Bearer $DIOS_TOKEN" \
  -H 'Content-Type: application/json' \
  --data "$(jq -nc --arg task "$TASK_ID" '{
    jsonrpc: "2.0", id: "query-001", method: "tasks/get",
    params: {id: $task}
  }')")
printf '%s\n' "$TASK" | jq .
```

| 字段 | 类型 | 约束 |
|---|---|---|
| `params.id` | string | 必填。原任务 ID，1 至 160 个字符。 |
| `params.historyLength` | integer 或 null | 可选。负数返回 `-32602`。传入正数也只返回当前快照。 |
| `params.metadata` | object 或 null | 可选。附加元数据，不授予读取权限。 |

后续查询保留 `TASK_ID`。为区分多次查询，可以将顶层 `id` 改为 `query-002`。本例第一次查询得到 `submitted`，第二次得到 `completed`。两次请求使用不同的 RPC 请求 ID，查询的任务 ID 相同。

<details>
<summary>首次查询 · 已受理</summary>

```json
{
  "id": "query-001",
  "jsonrpc": "2.0",
  "result": {
    "contextId": "review-session",
    "id": "85ca9118-4e89-4510-95fe-d3ef208e60c1",
    "kind": "task",
    "metadata": {
      "dios": {
        "runId": "85ca9118-4e89-4510-95fe-d3ef208e60c1",
        "version": 1,
        "runtimeState": "queued",
        "cancelRequested": false,
        "observedAt": 1798531820.506002,
        "attemptId": null
      }
    },
    "status": {
      "state": "submitted",
      "timestamp": "2026-12-29T08:10:20.433019+00:00"
    }
  }
}
```

</details>

<details>
<summary>再次查询 · 已完成，含可下载成果</summary>

```json
{
  "id": "query-002",
  "jsonrpc": "2.0",
  "result": {
    "artifacts": [
      {
        "artifactId": "723d628b-4daa-4c6c-bc29-3bc56e29d740",
        "metadata": {
          "dios": {
            "sha256": "68a2012835845c140e4fc32bef6c7d84d6590fa871c3d875d0e5b5211e7c1a8f",
            "size": 56,
            "attemptId": "778609a5-41d7-42d5-94c5-bc15a418a279"
          }
        },
        "name": "723d628b-4daa-4c6c-bc29-3bc56e29d740.json",
        "parts": [
          {
            "file": {
              "mimeType": "application/json",
              "uri": "http://test/api/os/runtime/runs/85ca9118-4e89-4510-95fe-d3ef208e60c1/artifacts/723d628b-4daa-4c6c-bc29-3bc56e29d740/download"
            },
            "kind": "file"
          }
        ]
      }
    ],
    "contextId": "review-session",
    "id": "85ca9118-4e89-4510-95fe-d3ef208e60c1",
    "kind": "task",
    "metadata": {
      "dios": {
        "runId": "85ca9118-4e89-4510-95fe-d3ef208e60c1",
        "version": 12,
        "runtimeState": "succeeded",
        "cancelRequested": false,
        "observedAt": 1798531820.692,
        "attemptId": "778609a5-41d7-42d5-94c5-bc15a418a279"
      }
    },
    "status": {
      "state": "completed",
      "timestamp": "2026-12-29T08:10:20.672004+00:00"
    }
  }
}
```

</details>

## 任务对象

下表字段位于 `result` 下。提交、查询与取消成功时均返回同一结构的任务对象。

| 字段 | 类型 | 含义 |
|---|---|---|
| `id` | string | 任务 ID，与 DiOS 的运行 ID 相同。 |
| `contextId` | string | 消息上下文标识，不能用作任务 ID。 |
| `kind` | string | 固定为 `task`。 |
| `status.state` | string | 当前 A2A 状态，详见下一节。 |
| `status.timestamp` | string | 任务最近一次更新的时间，带时区。 |
| `metadata.dios` | object | 运行状态、版本与观测信息。 |
| `artifacts` | array，可省略 | 当前可见的已校验结果文件。没有可返回的文件时省略。 |

### 运行信息　`result.metadata.dios`

| 字段 | 类型 | 含义 |
|---|---|---|
| `runId` | string | 与 `result.id` 相同。 |
| `version` | integer | 本次读取的运行记录版本。 |
| `runtimeState` | string | DiOS 的细分运行状态。 |
| `cancelRequested` | boolean | 是否已请求取消。`true` 不能证明任务已停止。 |
| `observedAt` | number | 本次读取状态的观测时间，以 Unix 秒表示。 |
| `attemptId` | string 或 null | 当前执行尝试标识。尚无执行尝试时可以为空。 |

## 状态与处理

| A2A 状态 | DiOS 状态 | 客户端处理 |
|---|---|---|
| `submitted` | `queued` | 任务已受理，等待调度。稍后继续查询。 |
| `working` | `executing`、`validating` 或 `retry_wait` | 正在执行、校验或等待重试。继续查询原任务。 |
| `completed` | `succeeded` | 停止轮询。按权限读取成果。 |
| `failed` | `failed` | 停止轮询并报告执行失败。 |
| `canceled` | `cancelled` | 停止轮询。两种协议的取消状态拼写不同。 |
| `unknown` | `reconciliation_required` 等 | 结果尚不确定。保留原任务 ID 并稍后核对，避免重复提交。 |

连接超时表示本次查询未取得可靠响应。它不会将任务状态改为 `failed`。同样，`completed` 说明执行成功，不代表调用方一定有权下载成果。

收到 `completed` 后，按[下载成果](download.md)读取返回的文件。需要提前终止执行时，调用[取消任务](cancel.md)。
