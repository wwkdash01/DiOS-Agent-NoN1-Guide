# 后端业务能力 MCP 化

通过模型上下文协议（MCP）向获准的 Agent 提供业务能力。工具负责接收业务参数、调用原有业务操作并返回结构化结果。应用继续负责对象访问、业务校验、审批、事务与记录归属。

![应用 MCP 接入架构。个人授权与受管委托分别核验，读取、写入和原有人工入口复用业务模块。](mcp.svg)

**图 3-3　两种 Agent 接入方式与原生业务操作。** 图中写入路径表示需要协调预览与提交的场景。只读调用无需等待页面反馈。Skill 为可选的知识和操作指导，不参与授权裁决。

## 工具边界

工具粒度由业务动作决定。每个工具应能独立说明用途、输入、权限、实际副作用和完成条件。Agent 根据用户目标组合操作。页面的点击、切换页签和视图旋转无需逐一映射为工具。

| 业务动作 | 输入约束 | 结果语义 |
|---|---|---|
| 查询 | 使用原业务支持的筛选、排序及分页条件 | 返回可见记录和覆盖范围。区分条件无效、未命中和仅返回部分结果。 |
| [核算](../examples/README.md#us-04-应用助理-agent-业务代办) | 提供必要的原始数据和核算条件 | 返回核算结果、依据或缺失项。仅请求核算时不得附带写入。 |
| 创建 | 按原业务规则校验字段。仅在存在来源约束时要求来源 | 保留创建事务的完整性，返回已生效记录的标识及关键事实。 |
| 结果查证 | 使用原操作号，并核实调用方对该操作的访问权 | 返回原操作状态及获准的记录信息。查证不得重新触发写入。 |

例如，创建一条新记录可能同时涉及唯一性检查、关联数据保存与业务审计。若原业务要求这些动作同时成功，应在一次业务事务中完成，不应拆成多个需要 Agent 依次调用的底层写工具。

## 工具与 Skill 的分工

Tool 定义可执行的业务动作。Skill 可以说明筛选策略、核算规则的适用条件或结果解释方式。应用仍须依据实际效果判断读写性质。即使工具名为“检查”，只要调用会更新业务状态，就必须按写操作处理。

结构化结果以业务对象和状态为核心。应用内助理可将记录渲染为卡片或差异表，个人客户端可使用文本或列表。工具输入不应依赖浏览器窗口、控件标识或屏幕坐标。

## 代码参考 · 复用原生创建逻辑

个人清单的人工保存和 MCP 直接创建都调用 `Checklist.create`。人工接管后的保存可以携带预览版本，直接创建工具只接受操作号与业务内容。

**[HTTP 保存入口](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/http/app.py#L102-L105)**

```python
@app.post("/api/items")
def create(body: Save, store=Depends(current)):
    return store.create(body, body.version)
```

**[MCP 创建工具](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/mcp/app.py#L48-L52)**

```python
@server.tool()
@checked
def create_item(operation_id: OperationId, title: Title, note: Note = "") -> dict[str, Any]:
    """Directly create one item. Reuse the operation ID when retrying."""
    return current().create(Draft(operation_id=operation_id, title=title, note=note))
```

两个入口分别解析身份，再进入[同一创建事务](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/domain/checklist.py#L143-L158)。需要人工确认时，演示客户端调用 `preview_item`，由用户在原表单中确认或接管。[入口一致性测试](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/tests/test_checklist.py#L32-L42)核对只读调用未改变记录，且 MCP 能读取同一用户手工保存的条目。
