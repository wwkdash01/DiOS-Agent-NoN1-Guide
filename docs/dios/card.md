# 获取智能体名片

**GET** `/api/os/runtime/a2a/profiles/{profile_id}/.well-known/agent-card.json`

读取某个执行配置的 Agent Card，确认 RPC 地址、协议版本、认证方式和可用能力。必须已知 `profile_id` 并获准对该配置提交任务。

## 请求示例

以下命令把响应保存到变量 `CARD`。继续提交前，核对输出的 `url` 属于预期的 DiOS 服务。

**Bash · 获取名片**

```bash
CARD=$(curl -fsS \
  -H "Authorization: Bearer $DIOS_TOKEN" \
  "$DIOS_BASE_URL/api/os/runtime/a2a/profiles/$PROFILE_ID/.well-known/agent-card.json")
printf '%s\n' "$CARD" | jq .
RPC_URL=$(printf '%s\n' "$CARD" | jq -er '.url')
```

## 响应字段

| 字段 | 类型 | 含义 |
|---|---|---|
| `url` | string | 提交、查询和取消共用的 JSON-RPC 地址。 |
| `protocolVersion` | string | 本入口使用 `0.3.0`。 |
| `version` | string | 执行配置版本，与 A2A 协议版本分开。 |
| `preferredTransport` | string | 本入口使用 `JSONRPC`。 |
| `name`、`description` | string | 智能体名称和能力说明。 |
| `provider` | object | 服务提供方信息。`documentationUrl` 在名片顶层给出文档地址。 |
| `security`、`securitySchemes` | array、object | 认证要求及对应的 Bearer 方案。 |
| `skills` | array | 该配置提供的能力说明与标识。 |
| `defaultInputModes`、`defaultOutputModes` | array | 本入口均为 `application/json`。 |
| `capabilities` | object | `streaming`、`pushNotifications` 和 `stateTransitionHistory` 均为 `false`。 |

<details>
<summary>查看完整名片 · HTTP 200</summary>

```json
{
  "capabilities": {
    "pushNotifications": false,
    "stateTransitionHistory": false,
    "streaming": false
  },
  "defaultInputModes": [
    "application/json"
  ],
  "defaultOutputModes": [
    "application/json"
  ],
  "description": "Test Agent",
  "documentationUrl": "https://github.com/HQIT/DiOS/blob/feat/lightweight-runtime-32/docs/design/a2a-runtime-56-58.md",
  "name": "Test Agent",
  "preferredTransport": "JSONRPC",
  "protocolVersion": "0.3.0",
  "provider": {
    "organization": "DiOS",
    "url": "https://github.com/HQIT/DiOS"
  },
  "security": [
    {
      "bearer": []
    }
  ],
  "securitySchemes": {
    "bearer": {
      "scheme": "bearer",
      "type": "http"
    }
  },
  "skills": [
    {
      "description": "Submit one DataPart containing goal and exactly one of sample_id or input_payload. Uses registered application input validation. Set configuration.blocking=false; poll tasks/get for completion.",
      "id": "review",
      "name": "Test Agent",
      "tags": [
        "dios-runtime"
      ]
    }
  ],
  "url": "http://test/api/os/runtime/a2a/profiles/review",
  "version": "0b616b75526d76182585c8f866bce7efc3e9a6cf698a3f6e261ed187917c6c13"
}
```

</details>

获取名片返回 `404 PROFILE_NOT_AVAILABLE` 时，不能据此断定历史任务也不可读。配置从目录移除后，已有任务仍可用原 RPC 地址和对象权限查询。
