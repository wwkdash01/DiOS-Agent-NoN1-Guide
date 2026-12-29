# 开发者手册

[项目首页](../README.md) · [适用版本](../versions/README.md) · [本次更新](../versions/M1-G2.2.md)

**适用范围**　M1 G2.2。业务应用可独立实施 Agentic Native 改造。接入内置助手时，应用后端连接 DiOS，由 DiAgent 按部署声明执行。当前候选仅支持分段验证，完整受管派发尚未开放。

## Agentic Native 应用设计改造指南

| 模块 | 内容 | 适用版本 |
|---|---|---|
| [新应用设计](native/new.md) | 业务对象、完成条件与用户决策 | M1 设计目标 |
| [现有流程评估](native/adapt.md) | 存量页面、后端资产与改造范围 | M1 设计目标 |
| [业务能力与权限](native/parity.md) | 工具边界、本人权限、事务一致性 | M1 设计目标 |
| [操作反馈与接管](native/handover.md) | 页面反馈、草稿保留、中断核查 | M1 设计目标 |
| [通用助手](native/direct.md) | 个人授权与独立办理 | M1 设计目标 |
| [新增功能与验收](native/extend.md) | 入口差异、操作次数与业务回执 | M1 验收要求 |
| [普通物料创建](examples/material.md) | 保存、重复请求与归属核对 | G2.2 原生接口 |
| [页面身份](examples/page.md) | 实时订阅、连接失效与重登 | G2.2 原生接口 |

## DiOS 服务接入指南

| 模块 | 内容 | 适用版本 |
|---|---|---|
| [应用内助手](service/connect.md) | 应用权限与个人授权 | M1 设计目标 |
| [接入配置与恢复](service/operate.md) | 连接验证、停用与中断恢复 | M1 设计目标 |
| [独立文本服务](service/text.md) | 部署声明、启动命令、模型帧与历史提交 | G2.2 手动实例 |
| [常驻实例](service/launch.md) | 模型选择、工作区校验和实例复用 | G2.2 普通服务 |
| [主体目录与登记](service/directory.md) | 目录升级和首次登记 | G2.2 部署维护端 |
| [登记、授权与关闭](service/admission.md) | 委托、原调用重试与撤权 | G2.2 平台内部接口 |

## 应用案例

[装箱业务三幕示范](examples/README.md)采用合成资料，覆盖规格维护、计划编制和方案复核。示范中的助手行为为设计目标。业务系统本批实测见[本人操作与权限验证](../acceptance/M1/G2.2/business.md)。
