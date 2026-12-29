# M1 交互路径

| 场景 | 请求路径 | 发生中断后 |
|---|---|---|
| [应用内助理](managed-service.md) | 页面 → 应用后端 → DiOS Service → DiAgent，按需回调应用 MCP | 按原轮次续读状态，提交结果另查业务记录 |
| [个人直连](direct-access.md) | 通用 Agent → 应用 MCP | 由本人重新取得授权并查询原记录 |
| [人工办理](../systems/application.md) | 业务页面 → 原有业务操作 | 保留草稿或查看已提交记录 |

两种 Agent 路径独立授权。受管调用失败时，应用不能擅自改用个人直连重试。
