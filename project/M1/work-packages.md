# M1 工作包与任务

| 系统 | 工作包 | 任务与增量 |
|---|---|---|
| DiOS | [Worker 受管执行](https://github.com/wwkdash01/DiOS/issues/2) · [应用接入、授权与交付](https://github.com/wwkdash01/DiOS/issues/3) | [20 项任务、45 个增量](#dios) |
| DiAgent | [框架装配、入口与响应契约](https://github.com/wwkdash01/DiAgent/issues/2) · [受管启动、资源访问与停止确认](https://github.com/wwkdash01/DiAgent/issues/3) | [11 项任务、20 个增量](#diagent) |

同一增量可能出现在多项任务中。[建设全景](../README.md#m1)按唯一增量统计。[依赖表](dependencies.md)列出每项对应的开发波及外提窗口。

## 图中模块与增量归属

按建设全景中的位置查找任务。每个增量只在下表出现一次。表中两列进度的分母均为该模块主责的公开增量数，已接收的应用绑定另列。

| 模块 | 原始任务 | 主要增量 | 开发 | 接收 |
|---|---|---|---:|---:|
| 应用接入 | [O11](https://github.com/wwkdash01/DiOS/issues/14)、[O13](https://github.com/wwkdash01/DiOS/issues/16) | OJ1 | 0/1 | 0/1 |
| 能力配置 | [O12](https://github.com/wwkdash01/DiOS/issues/15) | OH1 | 0/1 | 0/1 |
| 调用与结果归属 | [O14](https://github.com/wwkdash01/DiOS/issues/17)、[O16](https://github.com/wwkdash01/DiOS/issues/19)、[O17](https://github.com/wwkdash01/DiOS/issues/20) | OJ2、OM1、OM2、OM3、OJ3 | 0/5 | 0/5 |
| 智能体卡片与调用记录 | [O18](https://github.com/wwkdash01/DiOS/issues/23)、[O19](https://github.com/wwkdash01/DiOS/issues/24)、[O20](https://github.com/wwkdash01/DiOS/issues/25) | ON1、ON2a、ON2b、OI1a、OI1b、OI2a、OI2b、OI3a、OI3b、OI4、OO1、OO2、OP1、OP2、OP3 | 0/15 | 0/15 |
| Service 执行 | [O1](https://github.com/wwkdash01/DiOS/issues/4)、[O4](https://github.com/wwkdash01/DiOS/issues/7)、[O7](https://github.com/wwkdash01/DiOS/issues/10)、[O8](https://github.com/wwkdash01/DiOS/issues/11)、[O9](https://github.com/wwkdash01/DiOS/issues/12) | O1a、O1b-1、O1b-2、OF1、OE1、OK1、OE2、OL1 | 1/8 | 1/8 |
| 共享实例治理 | [O2](https://github.com/wwkdash01/DiOS/issues/5)、[O3](https://github.com/wwkdash01/DiOS/issues/6)、[O10](https://github.com/wwkdash01/DiOS/issues/13) | OD1、OD2、OC1、OC2、OC3、OS1、OL2、OQ1a、OQ1b | 0/9 | 0/9 |
| 模型通道 | [O5](https://github.com/wwkdash01/DiOS/issues/8) | OF2 | 0/1 | 0/1 |
| E2AG 工具授权 | [O6](https://github.com/wwkdash01/DiOS/issues/9) | OG1、OG2 | 0/2 | 0/2 |
| 工具回调 | [O15](https://github.com/wwkdash01/DiOS/issues/18) | OH2 | 0/1 | 0/1 |
| Service Adapter | [D1](https://github.com/wwkdash01/DiAgent/issues/4)、[D2+D3](https://github.com/wwkdash01/DiAgent/issues/5)、[D4](https://github.com/wwkdash01/DiAgent/issues/6) | D1a、DL1、DD1、D1b、DF1、DG1、DJ1 | 2/7 | 0/7 |
| 部署选择与 Task | [D9](https://github.com/wwkdash01/DiAgent/issues/12)、[D10](https://github.com/wwkdash01/DiAgent/issues/13)、[D11](https://github.com/wwkdash01/DiAgent/issues/14) | DC1、DC2、DH1、DH2 | 0/4 | 0/4 |
| 框架执行与追踪 | [D5](https://github.com/wwkdash01/DiAgent/issues/7)、[D8](https://github.com/wwkdash01/DiAgent/issues/10)、[D12](https://github.com/wwkdash01/DiAgent/issues/15) | DI2、DI1、DK1、DK2 | 0/4 | 0/4 |
| 当轮资源访问 | [D6](https://github.com/wwkdash01/DiAgent/issues/8)、[D7](https://github.com/wwkdash01/DiAgent/issues/9) | DD2、DE1、DE2、DF2、DG2 | 0/5 | 0/5 |
| 开发指南 | — | OQ2、OQ3 | 0/2 | 0/2 |

## DiOS

按 [DiOS 分支计划](https://github.com/wwkdash01/DiOS/issues/1)列出各项任务的全部关联。同一增量可能参与多个任务，建设全景按主要归属只统计一次。

| 任务 | G2.1 已合入 | G2.2 候选 | 后续增量 |
|---|---|---|---|
| [#4 O1 Service 配置冻结与调用幂等登记](https://github.com/wwkdash01/DiOS/issues/4) | O1a | O1b-1、O1b-2 | OJ2、OJ3、OL2、OE1、OQ1a、OQ1b、OE2 |
| [#5 O2 共享实例、容量与并发隔离](https://github.com/wwkdash01/DiOS/issues/5) | — | — | OD1、OD2、OL1 |
| [#6 O3 镜像与能力准入](https://github.com/wwkdash01/DiOS/issues/6) | — | OC1 | OC2、OC3、OS1、OD2、ON2a、ON2b |
| [#7 O4 逐轮通道](https://github.com/wwkdash01/DiOS/issues/7) | — | — | OF1 |
| [#8 O5 模型授权](https://github.com/wwkdash01/DiOS/issues/8) | — | — | OF2 |
| [#9 O6 工具授权](https://github.com/wwkdash01/DiOS/issues/9) | — | — | OG1、OG2 |
| [#10 O7 受管执行的认领与启动](https://github.com/wwkdash01/DiOS/issues/10) | — | O1b-1、O1b-2 | OD2、OE1 |
| [#11 O8 可选文本交付与事件核验](https://github.com/wwkdash01/DiOS/issues/11) | — | — | OK1、OL2、OE2、OM1 |
| [#12 O9 停止与释放](https://github.com/wwkdash01/DiOS/issues/12) | — | — | OL1、OL2 |
| [#13 O10 硬中断恢复](https://github.com/wwkdash01/DiOS/issues/13) | — | O1b-1、O1b-2 | OL2、OQ1a、OQ1b |
| [#14 O11 应用绑定与凭据](https://github.com/wwkdash01/DiOS/issues/14) | 此前已收 | — | — |
| [#15 O12 MCP 与 Skill 按需声明及效果核验](https://github.com/wwkdash01/DiOS/issues/15) | — | — | OH1 |
| [#16 O13 本人委托与受限执行](https://github.com/wwkdash01/DiOS/issues/16) | — | OJ1 | — |
| [#17 O14 轮次绑定与出队重验](https://github.com/wwkdash01/DiOS/issues/17) | — | O1b-1、O1b-2、OJ1 | OJ2、OJ3、OM2、OM3 |
| [#18 O15 回调协商与派发授权](https://github.com/wwkdash01/DiOS/issues/18) | — | — | OH2、OL2、OG1、OG2 |
| [#19 O16 重连与交付](https://github.com/wwkdash01/DiOS/issues/19) | — | — | OL2、OM1、OM2、OM3 |
| [#20 O17 分域停新、撤权与停妥](https://github.com/wwkdash01/DiOS/issues/20) | — | O1b-1、O1b-2 | OI2a、OI2b、OJ2、OJ3、OL2、ON2a、ON2b、OG2 |
| [#23 O18 智能体入口、启动与退役](https://github.com/wwkdash01/DiOS/issues/23) | — | OC1 | OC3、ON1、ON2a、ON2b |
| [#24 O19 应用凭据的签发、受领与换发](https://github.com/wwkdash01/DiOS/issues/24) | — | OI1a、OI1b | OI2a、OI2b、OI3a、OI3b、OI4、OJ3 |
| [#25 O20 智能体调用记录与执行追踪](https://github.com/wwkdash01/DiOS/issues/25) | — | — | OO1、OP1、OO2、OP2、OP3 |
| 开发指南 | — | — | OQ2、OQ3 |

## DiAgent

按 [DiAgent 分支计划](https://github.com/wwkdash01/DiAgent/issues/1)列出各项任务的全部关联。同一增量可能参与多个任务，建设全景按主要归属只统计一次。

| 任务 | G2.1 已合入 | G2.2 候选 | 后续增量 |
|---|---|---|---|
| [#4 D1 入口声明与可选文本会话](https://github.com/wwkdash01/DiAgent/issues/4) | D1a、DL1 | DD1、D1b | DD2 |
| [#5 D2+D3 DeepAgents 与 Pydantic AI 手动对话](https://github.com/wwkdash01/DiAgent/issues/5) | — | — | DC2、DF1、DG1、DI1、DJ1 |
| [#6 D4 双框架事件流适配](https://github.com/wwkdash01/DiAgent/issues/6) | — | — | DC2、DF1、DG1、DI1、DF2、DG2、DJ1 |
| [#7 D5 双框架受管启动](https://github.com/wwkdash01/DiAgent/issues/7) | — | — | DF1、DG2、DI2 |
| [#8 D6 受管模型通道](https://github.com/wwkdash01/DiAgent/issues/8) | — | DD1 | DC2、DF1、DG1、DI1、DH1、DD2、DE2、DF2、DG2、DI2、DH2 |
| [#9 D7 工具与可选 Skill](https://github.com/wwkdash01/DiAgent/issues/9) | — | — | DE1、DE2、DF2、DG2、DJ1 |
| [#10 D8 逐轮停止与资源释放](https://github.com/wwkdash01/DiAgent/issues/10) | — | — | DF1、DI1、DF2、DG2、DI2、DH2、DJ1 |
| [#12 D9 Pydantic AI 独立装配](https://github.com/wwkdash01/DiAgent/issues/12) | — | — | DC1、DC2 |
| [#13 D10 Pydantic AI 的手动与受管 Task](https://github.com/wwkdash01/DiAgent/issues/13) | — | — | DF1、DH1、DF2、DG2、DH2 |
| [#14 D11 DeepAgents 受管 Task 绑定与回执](https://github.com/wwkdash01/DiAgent/issues/14) | — | — | DF2、DG2、DH2 |
| [#15 D12 Pydantic AI 追踪导出](https://github.com/wwkdash01/DiAgent/issues/15) | — | — | DK1、DK2 |
