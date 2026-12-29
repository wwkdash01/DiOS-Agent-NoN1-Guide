# 取消任务

**POST** `/api/os/runtime/a2a/profiles/{profile_id}`　`tasks/cancel`

对尚未结束的任务提出取消请求。调用方须同时持有目标任务的 `run.read` 与 `run.cancel` 权限。

## 请求示例

这里使用另一笔仍在执行的任务。将其 `result.id` 保存为 `CANCEL_TASK_ID`。已完成的任务无法取消。

**Bash · 请求取消**

```bash
curl -fsS "$RPC_URL" \
  -H "Authorization: Bearer $DIOS_TOKEN" \
  -H 'Content-Type: application/json' \
  --data "$(jq -nc --arg task "${CANCEL_TASK_ID:?请指定待取消的任务 ID}" '{
    jsonrpc: "2.0", id: "cancel-001", method: "tasks/cancel",
    params: {id: $task}
  }')"
```

| 字段 | 类型 | 约束 |
|---|---|---|
| `params.id` | string | 必填。待取消任务的 ID，1 至 160 个字符。 |
| `params.metadata` | object 或 null | 可选。附加元数据。 |

## 取消结果

本例在执行过程中发出取消请求。响应中的 `result.metadata.dios.cancelRequested` 为 `true`，表明取消请求已登记。`result.status.state` 仍为 `working`，因此还需继续[查询原任务](get.md)。

**HTTP 200 · 已提出取消请求**

```json
{
  "id": "cancel-001",
  "jsonrpc": "2.0",
  "result": {
    "contextId": "review-session",
    "id": "fdc51c1d-3795-4ef6-ac97-a28542adc1ce",
    "kind": "task",
    "metadata": {
      "dios": {
        "runId": "fdc51c1d-3795-4ef6-ac97-a28542adc1ce",
        "version": 3,
        "runtimeState": "executing",
        "cancelRequested": true,
        "observedAt": 1798531821.1319895,
        "attemptId": "e65b67bc-1c83-45a6-9fb7-559b1c9cd515"
      }
    },
    "status": {
      "state": "working",
      "timestamp": "2026-12-29T08:10:21.128006+00:00"
    }
  }
}
```

| 当前情况 | 响应 | 下一步 |
|---|---|---|
| 任务还在排队 | `canceled` | 已确认取消，停止轮询。 |
| 任务正在执行 | `working` 并且 `cancelRequested=true` | 显示“正在取消”，继续用 `tasks/get` 核对原任务。 |
| 任务已取消 | `canceled` | 重复请求返回已有结果。 |
| 任务已成功或失败 | `-32002` | 不能再取消。查询原任务以取得最终结论。 |

本例在执行停止后重新查询第二笔任务，最终状态为 `canceled`。取消状态只描述任务的执行结果。

<details>
<summary>查看停止后的查询响应</summary>

```json
{
  "id": "query-004",
  "jsonrpc": "2.0",
  "result": {
    "contextId": "review-session",
    "id": "fdc51c1d-3795-4ef6-ac97-a28542adc1ce",
    "kind": "task",
    "metadata": {
      "dios": {
        "runId": "fdc51c1d-3795-4ef6-ac97-a28542adc1ce",
        "version": 4,
        "runtimeState": "cancelled",
        "cancelRequested": true,
        "observedAt": 1798531821.152991,
        "attemptId": "e65b67bc-1c83-45a6-9fb7-559b1c9cd515"
      }
    },
    "status": {
      "state": "canceled",
      "timestamp": "2026-12-29T08:10:21.144019+00:00"
    }
  }
}
```

</details>

<details>
<summary>查看取消已完成任务的错误响应</summary>

```json
{
  "error": {
    "code": -32002,
    "message": "Task cannot be canceled"
  },
  "id": "cancel-003",
  "jsonrpc": "2.0"
}
```

</details>
