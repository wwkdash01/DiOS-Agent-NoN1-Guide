# M1 需求、工程责任与验证矩阵

[项目首页](../../README.md) · [工程实践](../README.md) · [需求索引](../../product/M1/user-stories/requirements.md) · [项目看板](https://github.com/users/wwkdash01/projects/1)

M1 需求追溯矩阵（RTM）适用于设计、贡献及验收人员。各项产品目标通过稳定编号关联工程责任和验收条件。交付状态以实际接收记录及对应版本的验证结果为准。

**需求范围**　[角色需求索引](../../product/M1/user-stories/requirements.md)保留四类角色的 22 项需求。US 编号表示产品故事。开发者需求还涉及应用改造与接入指南，不能只根据八个故事判断覆盖。

**任务映射**　工程任务中的 O 编号归属 [DiOS](https://github.com/wwkdash01/DiOS/issues/1)，D 编号归属 [DiAgent](https://github.com/wwkdash01/DiAgent/issues/1)。下表链接到贡献仓库的真实任务。一个任务可拆成多个增量，一个增量也能覆盖多个故事。接收状态以相应 PR 和目标分支为准。

| 故事 | 核心约束 | 主要工程责任 | 查验方式 |
| --- | --- | --- | --- |
| [US-01 创建与运行](../../product/M1/user-stories/US-01.md) | 所选入口及运行能力相符 | [O18 入口与生命周期](https://github.com/wwkdash01/DiOS/issues/23) · [D1 入口声明](https://github.com/wwkdash01/DiAgent/issues/4) | [启动与复用](#us-01) |
| [US-02 凭据管理](../../product/M1/user-stories/US-02.md) | 凭据只对指定应用生效 | [O19 签发与换发](https://github.com/wwkdash01/DiOS/issues/24) | [新旧凭据](#us-02) |
| [US-03 应用接入](../../product/M1/user-stories/US-03.md) | 应用连接与用户执行分权 | [O11 应用绑定](https://github.com/wwkdash01/DiOS/issues/14) · [O13 本人委托](https://github.com/wwkdash01/DiOS/issues/16) | [完整 PR 实例](#us-03) |
| [US-04 应用内代办](../../product/M1/user-stories/US-04.md) | 每轮独立核权，按实际结果答复 | [O14 轮次绑定](https://github.com/wwkdash01/DiOS/issues/17) · [D4 事件适配](https://github.com/wwkdash01/DiAgent/issues/6) | [问答和工具调用](#us-04) |
| [US-05 通用Agent](../../product/M1/user-stories/US-05.md) | 企业认证与本人授权后可直连 | 业务应用的 MCP 入口、权限校验与事务 | [独立直连](#us-05) |
| [US-06 确认与接管](../../product/M1/user-stories/US-06.md) | 确认对象明确，接管后停止自动操作 | 业务应用与 [O6 工具授权](https://github.com/wwkdash01/DiOS/issues/9) · [O15 回调授权](https://github.com/wwkdash01/DiOS/issues/18) | [确认与竞争](#us-06) |
| [US-07 异常与恢复](../../product/M1/user-stories/US-07.md) | 恢复时不重复产生业务效果 | [O10 中断恢复](https://github.com/wwkdash01/DiOS/issues/13) · [O16 结果交付](https://github.com/wwkdash01/DiOS/issues/19) · 业务应用 | [恢复与防重](#us-07) |
| [US-08 执行追踪](../../product/M1/user-stories/US-08.md) | 授权范围内可定位一次请求 | [O20 调用记录](https://github.com/wwkdash01/DiOS/issues/25) · [D12 追踪导出](https://github.com/wwkdash01/DiAgent/issues/15) | [分段耗时](#us-08) |

下文给出验证判据和一条已经接收的代码路径。表中的任务关联说明责任范围，不表示相应故事已验收。

## US-01

**创建、启动与复用。** 对照[智能体管理故事](../../product/M1/user-stories/US-01.md)，分别验证冷启动、复用和重建时的入口、镜像身份与授权。在部署时只安装所选框架，检查缺少另一框架时的启动行为。启动失败应能修正配置，停用后应如实显示状态。

[O3 镜像准入](https://github.com/wwkdash01/DiOS/issues/6) · [D5 受管启动](https://github.com/wwkdash01/DiAgent/issues/7) · [D9 独立装配](https://github.com/wwkdash01/DiAgent/issues/12)

## US-02

**换发与撤销。** 在[凭据管理](../../product/M1/user-stories/US-02.md)中区分签发、一次性受领和生效。换发成功后以旧凭据重新发起连接，核对它已失效，另一应用的有效凭据仍可用。若激活回执丢失，先查当前状态，不得自动再签发一份。

## US-03

**从应用接入追到已合入代码。** [US-03](../../product/M1/user-stories/US-03.md) 要求管理员验证连接、保存有效配置，并在配置失败时保留原有可用设置。以下记录只证明其中的服务端绑定校验。

| 核对点 | 可复查的依据 |
| --- | --- |
| 产品需求与工作范围 | [应用接入与管理](../../product/M1/user-stories/US-03.md) → [DiOS 接入工作包](https://github.com/wwkdash01/DiOS/issues/3) → [O11 应用绑定](https://github.com/wwkdash01/DiOS/issues/14) |
| 贡献仓库 | [wwkdash01/DiOS PR #22](https://github.com/wwkdash01/DiOS/pull/22) · [合入提交 771da8f](https://github.com/wwkdash01/DiOS/commit/771da8f809ee76c14e9d9ee18efca0c6059771f2) |
| 上游接收 | [HQIT/DiOS PR #105](https://github.com/HQIT/DiOS/pull/105) · [接收提交 b9e55ce](https://github.com/HQIT/DiOS/commit/b9e55ce759d600c1059d06c61a27a67ef809d6c8) |
| 接收版本中的实现 | [`_binding`](https://github.com/HQIT/DiOS/blob/b9e55ce759d600c1059d06c61a27a67ef809d6c8/backend/app/services/service_app_binding.py#L45-L99) 核对主体、目标和权限。[`authorize_application`](https://github.com/HQIT/DiOS/blob/b9e55ce759d600c1059d06c61a27a67ef809d6c8/backend/app/services/service_app_binding.py#L102-L110) 检查目标仍为 Service。 |
| 测试边界 | [连接授权不赋予 Task 或用户权限](https://github.com/HQIT/DiOS/blob/b9e55ce759d600c1059d06c61a27a67ef809d6c8/backend/tests/test_service_app_binding.py#L65-L88) · [目标权限与策略替换](https://github.com/HQIT/DiOS/blob/b9e55ce759d600c1059d06c61a27a67ef809d6c8/backend/tests/test_service_app_binding.py#L168-L213) |

**反向检查。** 从 #105 回看，应用连接获准仍不足以证明用户委托有效。后者见 [O13](https://github.com/wwkdash01/DiOS/issues/16)。管理员在页面保存配置、用户登录后发起委托和真实业务写入，还需分别验证。测试源码能说明断言范围，某个部署版本是否通过还要看该版运行记录。

## US-04

**问答和工具调用。** 对照[应用内代办](../../product/M1/user-stories/US-04.md)，分别验证无工具问答、只查询和获准办理。可选文本入口须拒绝多候选或跨帧索引漂移。文本流完整只证明该段答复可读，工具是否执行、业务是否完成仍须核实。

[O8 文本交付](https://github.com/wwkdash01/DiOS/issues/11) · [O12 可选能力](https://github.com/wwkdash01/DiOS/issues/15) · [D1 文本契约](https://github.com/wwkdash01/DiAgent/issues/4) · [D7 工具与指导](https://github.com/wwkdash01/DiAgent/issues/9)

## US-05

**独立直连。** 关闭应用页面，在无 DiOS 接入的条件下从[通用Agent](../../product/M1/user-stories/US-05.md)发起获准查询和变更。核对本人权限、必要审批、实际记录与客户端结果。撤销权限后复试。平台没有调用记录是这条路径的正常现象，验收依据来自应用后端和发起端。

## US-06

**确认与接管。** 对照[确认与接管](../../product/M1/user-stories/US-06.md)，分别测试拒绝、确认后内容实质改变、接管先发生和提交已发出。拒绝时对应写入次数为零。接管先发生时保留已填内容并停止后续自动操作。已经发出的操作按原笔核实。完全访问仍受业务权限、审批和受管执行条件约束。

[O17 停止与撤权](https://github.com/wwkdash01/DiOS/issues/20) · [D8 停止与资源释放](https://github.com/wwkdash01/DiAgent/issues/10)

## US-07

**结果待核与幂等性。** 在[异常恢复](../../product/M1/user-stories/US-07.md)中区分“确定没有发出”和“可能已经发出”。模拟回执丢失后，检查客户端是否先查原操作，业务后端是否只记录同一笔获准变更。再换一个独立的新请求，确认文字相似不会误拦合法操作。

[O1 调用登记](https://github.com/wwkdash01/DiOS/issues/4)可以约束同一调用的运行记录数量。即使只有一个 Run，也要核对实际业务写入次数。[查看漏检分析示例](../review/defect-escape.md)

## US-08

**按权限定位请求。** 从[目标智能体的调用记录](../../product/M1/user-stories/US-08.md)核对请求标识、鉴权、转发、模型和工具耗时。请求没有转发时不得虚构后续耗时。换用无权查看的身份复核访问边界。业务结果由业务应用核实。

## 维护这张矩阵

新增或修订 PR 时，从受影响的故事反查共享依赖，再从实际差异回查所有调用方。共享实例、资源隔离、凭据和恢复路径即使没有独立页面，也要纳入[四层验证](../review/independent-review.md)。在对应 Issue 和 PR 记录具体版本、回归证据和缺口，避免把实时状态复制到多份文档。

[固定版本引用规则](documentation.md#在-pr-中引用固定版本) · [PR 编写与合入](../contribution/pull-requests.md)
