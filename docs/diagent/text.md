# 启动并调用独立文本服务

[开发者手册](../README.md) · [适用版本](../../CHANGELOG.md)

> **独立部署 · 适用于已配置模型的 DeepAgents 手动实例**

## 选择入口与声明能力

部署方显式选择框架和入口。手动实例使用 DeepAgents，文本入口为 `service-http-v1`，模型客户端选用已配置的 OpenAI 或 vLLM。名称与版本须与当前包锁和镜像一致。下例展示手动实例的部署声明。

```json
{
  "framework": "deepagents",
  "entry": "service",
  "entries": {
    "service": {
      "package": "agent",
      "requires": [],
      "transport": "service-http-v1",
      "lock": {
        "roots": [{"name": "agent"}],
        "packages": [{"manifest": {
          "kind": "harness",
          "name": "agent",
          "declaration": {
            "capabilities": [],
            "adapter": {
              "contract_version": "0.2",
              "id": "agent",
              "version": "1",
              "harness": "deepagents",
              "harness_version": "0.7.58",
              "transport": "service-http-v1",
              "max_input_bytes": null
            }
          }
        }}]
      }
    }
  }
}
```

将声明作为 `DIAGENT_DEPLOYMENT` 环境变量传入相匹配的镜像。导入应用前用 `app.entry_capabilities.select(deployment)` 做预检。预检按所选入口检查根包。受管预检另核正整数输入上限、隔离能力、工具拦截和取消确认，禁止将此手动声明用于生产受管实例。Pydantic AI 的部署选项和手动实例的实际实现支持须分别核实。Task 的文件入口保持独立。

## 在隔离环境启动

以下命令用于已配备 G2.2 受验候选及匹配依赖的 DiAgent 环境。受验版本见[验证记录](../../evidence/M1/G2.2/agent.md)，上游默认分支不保证提供相同入口。操作目录为 DiAgent 应用根目录。将上面的声明保存为 `deployment.json`。准备仅供本实例使用的模型配置文件 `models.yaml`，采用所在版本的模型配置格式。确认其中的模型标识、供应方、模型地址和访问凭据由部署方配置。下文使用 `example-model` 作为调用标识。凭据不要写入仓库。

```sh
export DIAGENT_DEPLOYMENT="$(cat deployment.json)"
export LLM_MODELS_CONFIG_PATH="$PWD/models.yaml"
export AGENT_WORKSPACE="$(mktemp -d)"
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

在另一终端执行 `curl -fsS http://127.0.0.1:8000/health`，确认状态为 `healthy`。这一步只检查服务进程，仍需请求实际模型。若入口声明不被接受，请检查框架、传输和包锁，避免去掉声明后继续运行。完成后停止实例，按部署方的保留策略处置临时工作区。

## 发送一轮请求

在隔离网络中启动已配置模型的手动实例，先读 `GET /health`，再向同一实例发送请求。只开放健康检查的环境无法执行以下模型请求。下例中的 `example-model` 须替换为目标实例已配置的模型标识。

```http
POST /v1/chat/completions HTTP/1.1
Content-Type: application/json
```

```json
{
  "model": "example-model",
  "messages": [{"role": "user", "content": "你好"}],
  "n": 1,
  "stream": true
}
```

将请求体保存为 `request.json`。确认客户端有权调用所配模型。下例使用本机回环入口。

```sh
curl -fsS -N -H 'Content-Type: application/json' \
  --data-binary @request.json http://127.0.0.1:8000/v1/chat/completions
```

## 校验普通答复与流式答复

省略 `stream` 可得到普通答复。省略 `session_id` 仅执行当前轮。会话标识只用于查找历史，不提供身份凭证。请求 JSON 不允许重复键，`n` 可省略，显式提供时只接受整数 1。

| 位置 | 接收条件 | 处理异常 |
|---|---|---|
| OpenAI / vLLM 异步模型适配层 | 每次调用只有一个候选。工具分片按工具序号合并，参数须能还原为 JSON 对象。工具步骤以 `tool_calls` 结束。普通文本须非空并以 `stop` 结束 | 候选多于一个、索引漂移、重复键、截断或非法尾帧均中止当前尝试。工具步骤不能当作整轮结果 |
| 模型流尾部 | 仅显式协商 `stream_options.include_usage=true` 时，可在终止帧与独立 `[DONE]` 之间出现一次空候选用量帧。核正常 EOF | 缺少完成标记或尾后仍有数据时拒绝提交 |
| 对调用者的普通文本答复 | `choices` 只有一项，角色为 `assistant`，内容非空，`finish_reason` 为 `stop` | 返回错误，不写入半轮历史 |
| 对调用者的文本流 | 每个文本帧只有一个候选，`index` 可省略，显式值只能是整数 0。按序拼接 `delta.content`，仅一次 `stop`，随后独立的 `data: [DONE]`，正常结束 | 外层不得发送空候选用量帧。工具、推理、状态事件不计入答复。中断前片段只能作部分展示 |

带工具的对话只在根运行正常结束后发出最终文本。独立服务将完整答复和本轮用户输入成对写入有效会话。删除、过期、淘汰或进程退出后，迟到答复不能重建历史。调用方在接收完成前断连时，服务端仍可能已提交，禁止自动重放。

**旧 DiOS Chat 的限制。** 旧入口在中断后可能将部分文本重新送入同一会话的下一轮。遇到中断、索引异常、缺少完成标记或主动停止读取时，保留原轮未明状态，先核实业务结果，再另起会话。不得把错误后的结束事件当作成功。旧历史清理及两处读口的隔离仍待后续修复。

---

[常驻模型配置](../dios/launch.md)

本批验证　[DD1](../../evidence/M1/G2.2/agent.md#dd1交错分片与工具调用校验) · [D1b](../../evidence/M1/G2.2/agent.md#d1b中断答复与续问历史)
