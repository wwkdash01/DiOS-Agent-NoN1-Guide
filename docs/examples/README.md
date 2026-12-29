# 场景演示

视频按 M1 用户故事编排，录自 DiOS 与 GDW 交互原型，使用模拟数据，均无声。

## US-01 智能体创建与运行管理

[用户故事 US-01](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-01.md) · DiOS 原型演示

管理员为业务应用创建 Service 智能体，选择模型，配置工具并启动服务。卡片显示服务从停止到可用的状态变化。

[![创建智能体并在卡片上启动服务](../product/media/agents.png)](../product/media/agent.mp4)

[服务配置与运行状态](../product/agents.md)

## US-02 应用接入凭据管理

[用户故事 US-02](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-02.md) · DiOS 原型演示

管理员为指定应用签发具名凭据，并在列表中核对状态。原型简化了领取和激活过程，交付前仍需确认凭据已生效。

[![为指定应用签发具名凭据并查看状态](../product/media/credentials.png)](../product/media/credential.mp4)

[凭据签发、领取与交付](../product/credentials.md)

## US-03 业务应用接入与管理

[用户故事 US-03](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-03.md) · GDW 原型演示

工作区的助理入口处于灰色状态。管理员在系统参数中验证服务地址和凭据并保存，用户随即可以在原页面打开助理。

[![验证 DiOS 连接并在工作区打开已启用的应用助理](03.jpg)](03.mp4)

[身份认证与授权边界](../agentic-native/authorization.md)

## US-04 应用助理 Agent 业务代办

[用户故事 US-04](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-04.md) · GDW 原型演示

### 在当前页面提问并核对结果

用户从工作区打开助理，查找单层台数偏低的物料，再选中一项查看核算依据。对话展开时，原列表仍然可见。

[![应用内助理展示筛查结果和选中项的核算依据](04.jpg)](04.mp4)

### 在对话里展开明细并切换汇总

用户展开一条结果查看明细，再追问另一种汇总方式。助理在对话中更新统计，保留工作区的当前视图。

[![展开结果明细并追问新的汇总维度](12.jpg)](12.mp4)

### 在多行表格中同步填写字段

用户委托助理填写多行数据。表格中的指针同时标出正在填写的单元格，方便逐行核对。

[![助理指针同时标出三行中的不同单元格](21.jpg)](21.mp4)

### 批量处理时逐行显示结果

部分行需要排除，部分行需要补齐。用户在面板中核对每一行的处理结果，在对话中查看实际纳入的行数。

[![面板逐行列出排除和补填的内容，对话显示汇总](22.jpg)](22.mp4)

### 从对话查看差异并返回原视图

用户从对话打开差异抽屉，核对新旧值。收起抽屉后，可以在原来的三维视图中继续查看。

[![从对话打开差异抽屉并返回三维视图](32.jpg)](32.mp4)

[前端组件设计与改造](../agentic-native/components.md) · [前端布局与交互协调](../agentic-native/layout.md)

## US-05 通用 Agent 业务代办

[用户故事 US-05](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-05.md) · GDW 原型演示

用户已授权个人 Agent 直连业务应用。无需打开业务网页，用户就能在同一会话中筛查、核算并另存修正版，核对新记录的归属和创建次数。

[![通用 Agent 在原会话中返回核算结果和新记录，原记录保持不变](05.jpg)](05.mp4)

[后端业务能力 MCP 化](../agentic-native/mcp.md) · [身份认证与授权边界](../agentic-native/authorization.md)

## US-06 业务操作确认与人工接管

[用户故事 US-06](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-06.md) · GDW 原型演示

### 核对变更后发起代办

用户对照当前值和核算值，修改新记录的编号后选择创建。助理填写表单，完成后在对话中列出新记录和保留的原记录。

[![核对变更，指定新编号并主动发起创建](06.jpg)](06.mp4)

### 接管表单并保留已填内容

用户在填写过程中接管表单，助理停止操作。已填内容留在原处，用户可以直接补齐空白字段。

[![助理停止填写，用户在原表单中补齐空白字段](13.jpg)](13.mp4)

### 在一页接管，其他页面同步停止

两个窗口正在填写同一份表单。用户在右侧接管并继续修改，左侧随即停止填写，提示已在另一页接管。填写片段已放慢。

[![右侧接管后保留已填值，左侧停止填写并显示接管提示](multi.jpg)](multi.mp4)

[前端布局与交互协调](../agentic-native/layout.md) · [写入确认与授权](../agentic-native/authorization.md)

## US-07 业务办理异常与恢复

[用户故事 US-07](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-07.md) · GDW 原型演示

### 回执中断后核实原操作

提交后回执中断，用户暂时无法确定结果。应用核实原操作后，在原对话中更新为已保存，并显示仅创建一次。

[![原对话从回执中断提示更新为保存成功，未重复创建](07.jpg)](07.mp4)

### 补齐条件后只续办未完成项

三项工作中有两项已完成。用户补充最后一项所需的信息后，助理只继续办理这一项。

[![补充信息后只处理剩余一项](33.jpg)](33.mp4)

[操作一致性与异常恢复](../agentic-native/coordination.md)

## US-08 智能体调用记录与执行追踪

[用户故事 US-08](https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide/blob/main/product/M1/US-08.md) · DiOS 原型演示

管理员对比两次请求。第一笔的主要耗时来自模型调用，第二笔在网关鉴权时被拒绝，没有进入模型执行阶段。

[![定位慢请求，对比模型和工具耗时，再检查网关鉴权失败](../product/media/requests.png)](../product/media/trace.mp4)

[调用记录与执行追踪](../product/tracing.md)
