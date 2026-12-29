# M2　数字员工与工作交付

[产品概览](../README.md) · [M1 应用助理](../M1/README.md) · [M3 助理代办](../M3/README.md)

**M2 产品探索阶段。** [No.N1 既有设计](https://github.com/HQIT/No.N1/tree/e563f81410c3c3652871c5f365dd8a82dea827f3)按工作目标、执行轮次和成果版本组织分派与验收。M2 增量需求未审定，跨系统验证尚未完成。

## 工作交付与职责

工作负责人分派每周异常清单整理任务前，需明确统计范围、截止时间和完成条件。资料缺失时应记录所缺资料、受影响的执行轮次和后续承办人。验收人按清单逐项核对依据与出处。

| 角色与操作 | 需要核对的对象 | 现有设计依据 |
| --- | --- | --- |
| 组织管理员核定承办资格 | 部门范围、岗位职责、数字员工当前启用的配置及试运行情况。 | [岗位与模板](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/jobs-templates-employees.md) · [员工启用与停用](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/employee-lifecycle.md) |
| 资料维护者核定可用范围 | 按需关联工作空间、资料版本和有效检索范围。能看到文件名不代表内容已经建立索引。 | [工作空间](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/workspaces-26.md) · [索引与检索](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/knowledge-index-proposal-32.md) |
| 工作负责人核对进度 | 工作目标、完成条件、当前承办人、每轮执行及已提交成果。分派完成与执行开始须分别核对。 | [工作分派与轮次](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/work-api-14.md) |
| 经办人接管与交还 | 确认原执行已经停止，保留已办进度和人工处理结果。归还后另行核对下一轮是否派发。 | [接管、归还与审批](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/human-intervention-15.md) |
| 验收人核对完成条件 | 对照完成条件、成果版本与出处。多个岗位分别提交时，汇总与复核仍须保留各岗位的独立成果。 | [多岗位成果与复核](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/workitem-40.md) |

## 答复、审批与验收

- **补充资料或答复。** 经办人补齐本次工作需要的信息。答复本身不授予工具操作权限。
- **批准一项操作。** 有权人员按具体对象和动作作出决定。某项操作获批后，其他操作仍须各自核权。
- **验收或退回成果。** 验收人对照完成条件作出决定。成果不符合要求时，返工应关联原工作及对应版本。执行故障后的重试另行处理。

## M2 拟验证的范围

应用通过 No.N1 组织异步工作，DiOS Task 负责受管执行，DiAgent 负责框架适配与运行。数字员工使用独立执行身份。人工办理和成果确认的具体入口沿用业务应用的职责，No.N1 保存工作、轮次与决定的关联。

待验证事项包括手动、定时和 Webhook 触发的适用条件，以及跨日执行、主动求助、跨轮接续和成果验收。对于同一份工作，仍须实测交还后的新轮次能否取得必要上下文，并在不重复执行的前提下继续。上述范围处于产品讨论阶段，技术方案尚未定版。
