# 系统架构

应用内交互由 DiOS Service 受理，数字员工执行的异步工作由 No.N1 组织、DiOS Task 承接。两类入口共用运行治理。下图展示目标调用方向，省略结果返回。

![系统关系](assets/overview.svg)

## 接口与数据归属

| 对象 | 责任系统 | 关联条件 |
|---|---|---|
| [工作与轮次](non1.md) | No.N1 | 一个工作可关联多轮执行，人工验收以成果版本为准 |
| [执行与授权](M1/systems/dios.md) | DiOS | 对应执行身份、调用、运行记录和授权有效期 |
| [框架调用](M1/systems/diagent.md) | DiAgent | 按入口声明匹配框架与传输能力 |
| 业务对象与事务 | 业务应用 | 按当前用户权限、对象标识和业务幂等规则处理 |

## 里程碑设计

[M1](M1/README.md) 覆盖应用内受管服务和个人直连。[M2](../product/M2/README.md) 延伸到数字员工执行，[M3](../product/M3/README.md) 探索由助理代办派工与验收。后两项处于产品设计阶段。

## 调用关系

- [应用内受管调用](M1/interactions/managed-service.md)
- [应用接入及权限边界](M1/README.md)
- [版本与适用条件](../CHANGELOG.md)
