# No.N1 工作模型与接入边界

No.N1 负责工作组织、轮次与成果管理。以下表格引用 No.N1 已有设计文档，供接口比对。M2 与 M3 的跨系统接线尚未作为稳定接口发布。

| 对象 | 上游设计依据 | 集成核对项 |
|---|---|---|
| 数字员工 | [岗位、模板与员工](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/jobs-templates-employees.md) | 员工启用条件、岗位范围与可用配置 |
| 工作和执行轮次 | [工作接口](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/work-api-14.md) | 原工作标识、本轮输入、交付条件和承办人 |
| 人工参与 | [介入和归还](https://github.com/HQIT/No.N1/blob/e563f81410c3c3652871c5f365dd8a82dea827f3/docs/design/human-intervention-15.md) | 区分补充资料、审批动作和验收成果 |

## 适用限制

工作分派与任务启动分别记录。执行方返回结果后，工作是否满足完成条件由上层业务判定。一次模型回答不能代替验收决定。

- [M2 数字员工与工作交付](../../product/M2/README.md)
- [M3 助理代办](../../product/M3/README.md)
