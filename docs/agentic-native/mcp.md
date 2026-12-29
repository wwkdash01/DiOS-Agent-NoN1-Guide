# 后端 MCP 改造

将应用原有的业务操作通过模型上下文协议（MCP）提供给 Agent。人工入口和 MCP 入口都调用原有业务逻辑，由应用统一判断可见范围、校验输入并提交事务。

## 怎样拆分工具

一个 Tool 对应一项能够单独说明用途、权限和结果的业务动作。以查询、核算和创建为例，三者可以组合使用，也可以独立使用。

| 业务动作 | 输入 | 结构化结果 |
|---|---|---|
| 查询 | 筛选条件、分页范围 | 可见记录、命中范围、是否还有下一页 |
| 核算 | 已知数据与核算条件 | 结果、计算依据或缺失资料 |
| 创建 | 原生创建所需的字段，有来源约束时携带来源 | 记录标识、关键事实或明确的失败原因 |

用户可能只需要核算结果。也可能已经提供完整资料，可以直接创建。让 Agent 按目标组合工具，保留各业务动作独立执行的能力。Skill 可以补充领域知识和操作建议，无需把它设为调用工具的必经步骤。

## 从原有业务操作开始

1. 找到人工入口实际执行校验、读写和事务提交的位置。把工具参数转换为该操作已经接受的业务输入。
2. 从可信授权上下文确定本人、组织及可操作范围。不要让模型通过参数自行指定操作者的权限。
3. 在读取或写入时重新核对目标对象和当前权限。需要审批、唯一性检查或来源核验时，沿用应用原有规则。
4. 保留完整业务事务。保存记录、关联必要数据和防重检查继续由原业务处理，避免让 Agent 逐步拼接底层写入。
5. 返回允许披露的结构化事实。应用内对话可以显示卡片，个人 Agent 可以显示文字或表格。

## 将同一项创建操作开放给 MCP

个人清单的 HTTP 和 MCP 入口都把数据交给 `Checklist.create`。人工接管后的保存额外携带预览版本。MCP 的直接创建工具不接受接管版本，也不接收用户身份字段。

**[HTTP 入口](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/http/app.py#L102-L105)**

```python
@app.post("/api/items")
def create(body: Save, store=Depends(current)):
    return store.create(body, body.version)
```

**[MCP 工具](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/mcp/app.py#L48-L52)**

```python
@server.tool()
@checked
def create_item(operation_id: OperationId, title: Title, note: Note = "") -> dict[str, Any]:
    """Directly create one item. Reuse the operation ID when retrying."""
    return current().create(Draft(operation_id=operation_id, title=title, note=note))
```

`current()` 从工具进程绑定的演示身份构造业务对象。[同一事务中的创建与防重](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/domain/checklist.py#L143-L159)对相同操作号、相同内容返回原记录，对同号异参拒绝写入。若需要本人确认，调用 `preview_item` 提出建议，用户再从原表单确认或接管。

在示例仓根目录激活虚拟环境后，可以直接调用工具。第二次创建沿用原操作号，核对返回的记录 ID 应保持相同。

```bash
python -m demo.client create --user alice --operation-id guide-01
python -m demo.client create --user alice --operation-id guide-01
python -m demo.client receipt --user alice --operation-id guide-01
```

[HTTP 与 MCP 共用业务逻辑的测试](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/tests/test_checklist.py#L32-L42)还核对了查询不产生写入、人工新增的记录可经 MCP 读取。

## 两种调用来源

**个人直连**由用户独立授权个人 Agent 访问应用 MCP。应用核对企业身份及本人权限，结果返回原客户端。页面离线也不改变业务规则。

**应用内受管调用**由应用后端发起本轮委托。收到工具调用时，核验调用来源、委托与具体业务权限。具体的确认与提交规则见[前后端协同](coordination.md)。

## 如何返回可核实的结果

以查询后另存为例，Agent 需要知道查询覆盖了哪些记录、是否还要继续获取下一页，以及新记录是否已保存。

| 返回结果 | 应用提供的事实 | 调用端如何继续 |
|---|---|---|
| 查询条件无效 | 无效的字段或范围 | 提示修正条件 |
| 没有匹配记录 | 实际生效的查询范围 | 说明本次查询未命中 |
| 只取得部分结果 | 当前页与剩余范围 | 需要全量结果时继续查询 |
| 创建成功 | 新记录标识、归属及关键字段 | 展示新记录，保留原记录 |
| 提交后回执丢失 | 能定位本次操作的标识 | 先查证原操作，避免重复创建 |
