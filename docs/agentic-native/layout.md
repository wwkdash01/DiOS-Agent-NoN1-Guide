# 前端布局与交互协调

工作区布局协调对话、原生组件和多个页面的参与状态。原有业务页面保留用户的操作位置，应用后端负责关联本人的连接、操作和提交资格。

![前端交互架构。会话经应用 Runtime 交付，参与页经 SSE 接收预览，完成与接管经独立请求反馈。](interaction.svg)

**图 3-2　会话事件、操作预览与页面反馈。** 图中两个页面属于同一用户。其他用户只按自身权限刷新业务记录，不接收该用户的操作预览。

## 通道职责

| 通道 | 传递内容 | 接收方处理 |
|---|---|---|
| 会话请求与 AG-UI 事件 | 用户输入、获准的答复片段、工具结果和执行状态 | 应用 Runtime 受理请求，将允许展示的事件转换为会话组件可消费的形式。 |
| 页面状态下行 | 与本人、业务操作和目标对象关联的预览或刷新提示 | 参与页通过服务器发送事件（SSE）接收变化，判断目标是否可见、能否参与。 |
| 页面反馈上行 | 可见性变化、展示完成、人工接管或取消意图 | 应用后端根据当前会话、页面和操作归属核实反馈，统一决定后续动作。 |

会话可以通过[结构化结果](../examples/README.md#在对话里展开明细并切换汇总)承载筛选与追问。需要查看复杂对象时，使用原有详情视图或抽屉，关闭后恢复原来的选择与观察位置。参见[工作区联动演示](../examples/README.md#从对话查看差异并返回原视图)。

## 参与页与提交资格

1. **确定参与范围**　 发出预览时记录本次操作的有效参与页。存在未保存输入、拖拽、决策弹窗或不可中断流程时，保留当前操作。外部客户端触发的变化不主动唤起应用内助理。
2. **汇总页面反馈**　 已确认断开的页面退出等待。若仍有有效参与页，按剩余页面的完成情况继续。新打开或恢复的页面读取当前状态，不补发原提交。
3. **处理接管**　 只有具备可编辑内容的页面才提供接管。任一有效接管生效后，接管页保留已填值，其他页面停止自动操作，旧版本的完成反馈失效。参见[原表单接管演示](../examples/README.md#接管表单并保留已填内容)。
4. **确定唯一提交方**　 满足确认与权限条件后，只允许一个提交方调用原业务接口。最后一个可提交页面退出时，按[提交阶段](coordination.md)判断中断或查证。

## 代码参考 · 草稿保护

参考应用将已有草稿和远端预览分开存放。`show` 记录用户主动选择查看的操作号，`takeover` 记录本窗口接管的操作。预览到达时先计算本页是否可以切换表单内容。

```ts
const dirty = !!(draft.title || draft.note)
const own = !!pending && pending.status === 'taken' && takeover?.id === pending.operation_id
const elsewhere = !!pending && pending.status === 'taken' && !own
const protectedDraft = !!pending && !elsewhere && dirty && show !== pending.operation_id
const preview = protectedDraft || elsewhere ? null : pending
```

[工作区实现](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/web/src/workspace/Checklist.tsx#L16-L49)使用标签页会话存储标记接管窗口。刷新可恢复原预览，未保存的人工修改不会持久化。[快照订阅](https://github.com/wwkdash01/agentic-native-example/blob/d828e76c2fdad1e29f0f6376f95a4fefe52056d4/web/src/workspace/useWorkspace.ts#L35-L88)按身份重新建立连接。示例后端以操作版本处理并发，不识别同一用户的不同窗口，也不等待所有页面完成展示。
