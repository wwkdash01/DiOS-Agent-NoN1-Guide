# 提交任务

**POST** `/api/os/runtime/a2a/profiles/{profile_id}`　`message/send`

向指定配置提交一条用户消息，取得可供后续查询的 Task。调用方需要该配置的 `run.submit` 与 `run.read` 权限。提交为非阻塞操作。

## 请求示例

本例引用已登记的输入。新任务使用新的 `messageId`，示例通过 uuidgen 生成。重试时直接复用下方的 `REQUEST`，不要重新生成消息标识。

**Bash · 提交并保存任务 ID**

```bash
MESSAGE_ID="review-$(uuidgen)"
REQUEST=$(jq -nc --arg msg "$MESSAGE_ID" --arg sample "$SAMPLE_ID" '{
  jsonrpc: "2.0", id: "send-001", method: "message/send",
  params: {
    message: {
      kind: "message", role: "user", messageId: $msg,
      contextId: "review-session",
      parts: [{kind: "data", data: {
        goal: "检查边界条件", sample_id: $sample
      }}]
    },
    configuration: {blocking: false}
  }
}')
RECEIPT=$(curl -fsS "$RPC_URL" \
  -H "Authorization: Bearer $DIOS_TOKEN" \
  -H 'Content-Type: application/json' \
  --data "$REQUEST")
printf '%s\n' "$RECEIPT" | jq .
TASK_ID=$(printf '%s\n' "$RECEIPT" | jq -er '.result.id')
```

## 消息与输入

下表字段相对于 `params`。一次提交只允许一个用户消息，消息中只包含一个结构化数据片段。

| 字段 | 类型 | 约束 |
|---|---|---|
| `message` | object | 必填。设置 `kind: "message"`、`role: "user"`。 |
| `message.messageId` | string | 必填。1 至 160 个字符，重试时保持不变。 |
| `message.contextId` | string | 可选。传入时长度为 1 至 160 个字符。省略时服务端生成稳定的上下文标识。 |
| `message.parts` | array | 必填。唯一一项的 `kind` 为 `data`，`data` 为下表定义的对象。 |
| `configuration.blocking` | boolean | 使用 `false`。`true` 返回 `-32004`。 |
| `configuration.acceptedOutputModes` | array | 可选。非空时必须包含 `application/json`。 |
| `configuration.historyLength` | integer | 可选。不能为负数。当前不交付历史消息。 |
| `metadata` | object | 可选。参与提交一致性检查，重试时保留。 |

### 业务输入　`params.message.parts[0].data`

| 字段 | 类型 | 约束 |
|---|---|---|
| `goal` | string | 必填。1 至 2,000 个字符，不得全为空白。 |
| `sample_id` | string | 与 `input_payload` 二选一。1 至 160 个字符，必须指向当前配置已登记的输入。 |
| `input_payload` | object | 与 `sample_id` 二选一。内容须符合目标应用已注册的输入结构。 |

`data` 不接受额外字段。不要在消息中指定已有 `taskId` 追加对话，也不能用文本片段或文件片段代替结构化输入。

## 受理与重试

本例中的 `result.status.state` 为 `submitted`，说明任务已进入队列。保存 `result.id` 和本次使用的 `RPC_URL`，用于[查询](get.md)或[取消](cancel.md)任务。

**HTTP 200 · 提交成功**

```json
{
  "id": "send-001",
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
        "observedAt": 1798531820.458004,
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

DiOS 按协议版本、执行配置、调用主体和 `messageId` 识别同一次提交。在原授权、配置和输入保持一致时，重发原消息会返回同一个任务的当前状态。

如需重试，只重复以下两条命令。

```bash
RECEIPT=$(curl -fsS "$RPC_URL" \
  -H "Authorization: Bearer $DIOS_TOKEN" \
  -H 'Content-Type: application/json' \
  --data "$REQUEST")
TASK_ID=$(printf '%s\n' "$RECEIPT" | jq -er '.result.id')
```

复用原标识却改变上下文或内容会收到 `-32602 IDEMPOTENCY_CONFLICT`。先核实原请求。只有用户明确发起另一项工作时才分配新的消息标识。

<details>
<summary>查看冲突响应 · HTTP 200</summary>

```json
{
  "error": {
    "code": -32602,
    "message": "IDEMPOTENCY_CONFLICT"
  },
  "id": "send-003",
  "jsonrpc": "2.0"
}
```

</details>
