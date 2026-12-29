# 页面布局与人工接管

对话用于表达意图、查看摘要和作出决定。工作区承载原有表单、列表和复杂视图。两者通过业务对象关联，用户无需在两个地方重复输入同一份资料。

## 对话与工作区

| 场景 | 对话中的内容 | 工作区的行为 |
|---|---|---|
| 查询多条记录 | [展示可选择的表格或卡片](../examples/README.md#在对话里展开明细并切换汇总) | 保留当前选中项和滚动位置 |
| 查看变更 | 说明对象、动作和关键差异 | 需要展开时，在原有详情区或抽屉中复核 |
| 连续填写 | 简要标明工作状态，避免遮挡 | 在原控件内呈现过程，等待决定时恢复提示 |
| 外部 Agent 操作 | 结果返回原调用端 | 不主动唤起应用内对话，不抢占编辑焦点 |

用户主动收起助理后，保留这个选择。需要用户决定时提供可辨认的提示。窄屏优先保留对象、差异和操作入口，减少不必要的指针移动。

[差异查看演示](../examples/README.md#从对话查看差异并返回原视图)展示了如何在对比抽屉与原工作区之间切换。

## 哪些页面可以参与

空闲且仍有权限的页面可以呈现操作。存在未保存输入、正在拖拽、决策弹窗或不可中断流程时，保护当前操作。一个页面忙碌不代表所有页面都必须采用相同的展示方式。

同一对象打开在多个窗口时，各页可以呈现同一操作，但只有一个页面能代表该次代办提交。切换账号后清除旧身份的内容和操作入口。

## 用户接手时

1. 检查当前页面是否已有可继续编辑的表单。只有加载占位时不提供编辑接管。
2. [用户接手后](../examples/README.md#接管表单并保留已填内容)，保留已填值和未保存草稿，停止其他参与页对同一操作的自动填写与提交。
3. 明确尚未发出提交时，撤销原自动提交资格，由用户继续编辑。
4. 可能已经发出提交时，先[核对业务回执](coordination.md)，避免重复保存。

已经参与的页面全部关闭后，若明确尚未提交且原资格已失效，中断本次代办。不得在后台自动补交。

## 在两个窗口中保护草稿

当预览抵达时，当前窗口可能正在编辑别的内容。[工作区](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/web/src/workspace/Checklist.tsx#L32-L48)把用户草稿与服务端预览分别保存。只有用户主动选择“暂存并查看”，当前草稿才让出表单位置。

```ts
const dirty = !!(draft.title || draft.note)
const own = !!pending && pending.status === 'taken' && takeover?.id === pending.operation_id
const elsewhere = !!pending && pending.status === 'taken' && !own
const protectedDraft = !!pending && !elsewhere && dirty && show !== pending.operation_id
const preview = protectedDraft || elsewhere ? null : pending
```

`elsewhere` 表示另一窗口已接管。此时当前窗口停止展示该项代办的提交入口。服务端仍检查状态和版本，拒绝迟到的确认。示例在当前标签页保留接管操作号，刷新后可恢复原预览，未保存的人工修改不会持久化。

切换身份时，[订阅逻辑](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/web/src/workspace/useWorkspace.ts#L36-L88)关闭旧连接并清空原视图。新连接按当前身份取回快照。可对照[身份切换测试](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/tests/test_checklist.py#L84-L112)检查旧页面是否还会收到新记录。
