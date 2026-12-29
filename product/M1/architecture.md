# M1 应用接入与运行边界

[产品范围](README.md) · [委托与结果交付](../../developer/service/admission.md) · [阶段验收](../../acceptance/M1/G2.2/README.md)

**设计范围**　M1 定义业务页面、个人通用助手和应用内助理三条调用路径。各路径共享业务权限与事务规则。受管执行的完整联验尚未完成。

## 系统关系

```mermaid
flowchart TB
    UI[业务页面] -->|人工操作| Backend[业务后端]
    UI -->|应用内对话| App[应用接入层]
    App -->|每轮委托| Service[DiOS Service]
    Service --> Worker[DiOS Worker]
    Task[DiOS Task] --> Worker
    Worker -->|受管执行| Agent[DiAgent]
    Agent -->|受管工具调用| Gate[E2AG]
    Gate --> MCP[应用 MCP 接口]
    Personal[个人通用助手] -->|本人授权| MCP
    MCP --> Backend
    Backend -->|统一校验和提交| Store[(业务记录)]
```

Task 与 Service 使用独立入口，同一 Worker 负责执行治理。普通业务请求不经过 Task。个人通用助手经企业认证及本人授权直连应用 MCP，调用前按业务范围核权。

## 权限与结果

| 边界 | 校验条件 | 失败处理 |
|---|---|---|
| 应用接入层 | 应用身份、目标服务、人员与本轮请求一致 | 终止受理，不以应用凭据替代个人授权 |
| 运行平台 | 运行资格、实际执行身份、模型与工具范围仍有效 | 已失权的运行停止执行，未决结果保留原关联 |
| 业务后端 | 本人权限、组织范围、审批、业务条件和同笔防重 | 拒绝越权请求，事务失败回滚，回执丢失先核实原记录 |
| 结果交付 | 接收方有权查看，业务记录、本人归属和实际次数可核实 | 仅返回有权披露的事实，不自动切换调用路径补写 |

[需求与责任矩阵](../../engineering/standards/traceability.md)列出各方验收依据。[独立服务的文本完成条件](../../developer/service/text.md)只用于判断答复完整性，业务完成须另查实际记录。
