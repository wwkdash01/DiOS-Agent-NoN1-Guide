# 操作一致性与异常恢复

一次业务操作可以经历多次网络请求，也可能同时呈现在多个页面。应用应在首次提交前建立可恢复的操作关联，以同一份业务记录判断操作是否生效。

## 前后端协同与操作标识

| 标识 | 关联范围 | 用途 |
|---|---|---|
| 请求号与轮次标识 | 一次用户请求及受管执行 | 定位原轮次、恢复读取，区分重复传输与新的请求。 |
| 工具调用标识 | 本轮中的一次工具调用 | 对应工具提议和回执。同名同参的两次调用仍需分别处理。 |
| 业务操作号 | 本人发起的一次业务变更 | 关联预览、确认、提交与结果查证。重试沿用原操作号。 |
| 操作版本 | 同一操作的某次状态 | 拒绝已失效的确认、接管或迟到反馈。 |

用户在两个窗口打开同一份预览时，两页看到的是同一项业务操作。窗口 A 先完成接管后，窗口 B 即使已经显示“确认创建”，其旧版本确认也必须失效。

## 提交与接管的互斥规则

预览期间不持有业务写事务。提交方进入事务后重新检查本人权限、目标对象、操作版本及已确认内容，再调用原业务逻辑。事务成功后，应用以可查证的回执更新各端视图。

[参考实现的状态转换](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/domain/checklist.py#L160-L170)将版本核对与状态修改放在同一事务内。确认和接管同时到达时，先成功的变更会使另一方持有的版本失效。

```python
permitted = row["status"] == "pending" or (row["status"] == "taken" and action == "cancel")
if row["version"] != version or not permitted:
    raise Conflict("操作已由其他页面处理，请重新读取")
```

示例中，`pending` 表示等待决定，`taken` 表示已接管。接管后的人工保存携带新版本，进入[创建逻辑](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/server/domain/checklist.py#L143-L158)。已保存的操作进入 `committed`，已取消的操作进入 `cancelled`。另见[并发确认与接管测试](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/tests/test_checklist.py#L113-L126)。

## 按提交阶段恢复

| 已确认的事实 | 处理方式 |
|---|---|
| 从未有页面参与，且允许独立办理 | 在授权和业务条件满足时由后端直接办理。连接服务异常不能当作无人参与。 |
| 部分参与页失联，尚未提交 | 排除已失联页面。只有确认原提交未发出、旧资格已失效且仍有合格原参与页时，才可重新选择提交方。 |
| 最后一个可提交页退出，确认尚未提交 | 撤销原资格并中断操作。页面恢复后不自动续办，也不转入后台补交。 |
| 请求可能已经发出，但回执丢失 | 只读查证原操作的状态、记录归属与生效次数。未查明前不重新提交。 |
| 记录已生效，页面尚未更新 | 重读记录并刷新视图。取消或关闭窗口不会撤销已完成的事务。 |
| 批量操作部分完成 | 保留已完成项，仅处理具备继续条件的未完成项。结果未知的项须先查证。[分项续办演示](../examples/README.md#补齐条件后只续办未完成项) |

[场景演示 · 回执中断后核实原操作](../examples/README.md#us-07-业务办理异常与恢复)

## 代码参考 · 丢失回执后的查证

在个人清单中启用“模拟回执丢失”并直接创建一条记录。[请求适配器](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/web/src/workspace/api.ts#L30-L36)在收到成功响应后丢弃正文，工作区按原操作号查询回执。客户端只有在回执状态为 `committed` 且记录的操作号匹配时，才显示保存成功。

```ts
const result = await request<Receipt>(route(id), user)
if (result.status === 'cancelled') {
  setUnknown(undefined)
  setMessage('已查证原代办已取消，未创建记录。')
} else {
  accept(result, id, manual, true)
}
```

[查证与结果处理](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/web/src/workspace/Checklist.tsx#L51-L77)保留无法核实的操作号供再次查询。此示例验证成功回执丢失后的处理，不覆盖服务崩溃或跨库恢复。

## 复核重复提交

在参考仓根目录激活虚拟环境后，连续执行以下命令。两次创建使用相同身份、操作号和内容，返回的记录 ID 应当一致。第三条命令只读取原结果。

```bash
python -m demo.client create --user alice --operation-id guide-01
python -m demo.client create --user alice --operation-id guide-01
python -m demo.client receipt --user alice --operation-id guide-01
```

[并发防重测试](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/tests/test_checklist.py#L61-L68)核对同一操作只生成一条记录，并拒绝同号异参的写入。[MCP 回执恢复测试](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/tests/test_checklist.py#L127-L133)核对查证过程没有再次写入。
