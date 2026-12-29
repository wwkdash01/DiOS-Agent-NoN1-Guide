# 区分现有主体与新登记的专用身份

[开发者手册](../README.md) · [适用版本](../../versions/README.md)

> **部署维护 · 新登记行保持禁用**

## 识别两类目录记录

| 目录记录 | 适用操作 | 禁止操作 |
|---|---|---|
| 既有无用途标记的应用主体 | 在已有绑定流程内逐次验证应用令牌、授权和目标版本 | 混用人员令牌、管理令牌、Task 授权、对象管理或发布权 |
| 有 `purpose` 的专用人员或应用主体 | 受信部署者首次登记。人员初始空权，应用至多一项单目标连接授权。均保持禁用 | 使用通用登录、旧应用接入、启停、投影、更新或轮换接口激活 |

已登记的历史摘要和当前槽位不得复用。撤销后不得删除历史或通过旧目录恢复资格。新专用行尚不提供启用与发证流程。

## 维护已有应用绑定

在独立 Service 配置名下指定已登记的 Service Agent。由部署方维护 `DIOS_RUNTIME_POLICY_FILE`、目录绝对路径 `identity_catalog` 和与 `DIOS_RUNTIME_SCOPE` 一致的范围。配置中的 `profile_digest` 应与当前发布对应。每次换版都应更新绑定。

应用授权项的 `actions` 为空列表。其 `permissions` 以及工作策略的 `caller`、`service`、`workload` 和 `resource` 四层均包含同一项完整权限。服务层只允许一个目标。

| 字段 | 值 |
|---|---|
| `action` | `service.connect` |
| `resource_kind` | `agent_service` |
| `resource_id` | 部署方登记的 Agent ID |
| `resource_version` | 当前配置摘要，64 位小写十六进制 |
| `constraint_revision` | 当前 `policy_id` |

调用 `authorize_application(db, token, service)` 时使用服务端确定的配置名。该检查读取策略及目录并从业务库核实目标仍为 Service。无效凭据、权限不完整、混用其他授权或目标已删除时终止。应用凭据保存在应用后端受保护的配置中，不得放入页面、模型环境、日志、URL 或提案。服务接入校验不会自动撤销历史 Task 权限。发现主体混用时先停用旧资格，分离主体并重新核对两种入口。

## 在维护窗口登记新专用主体

1. 先升级所有目录读写端，停掉并发写者、同步作业及轮换定时器。核实唯一 Service 目标与部署策略，业务库和运行库指向同一部署。准备可核对的连续目录历史。缺少前提时停止。
2. 将维护文件、策略及目录放在用户工作区、共享挂载和制品目录之外。使用绝对路径，受信所有人控制的父目录权限为 0700，常规文件为 0600。初始版本 1 的主体目录为空。
3. 在维护 JSON 内提供以下全部字段，不能追加自定义字段。

| 字段 | 准备要求 |
|---|---|
| `issuer`、`scope`、`service` | 实际签发域、部署范围和服务配置名 |
| `principal`、`purpose`、`key` | 未使用过的主体 ID、`operator` 或 `application`、本次唯一登记键 |
| `policy`、`catalog` | 用 `app.runtime.store.digest` 对生效策略对象及当前目录对象分别计算的摘要 |
| `generation`、`history` | 从 1 开始的代次，等于历史长度加 1。首代历史为空列表，其后按顺序给出每一代的 `generation` 和完整 `catalog` 对象 |
| `isolated` | 受信部署者在核实停写、版本与挂载隔离后才可填写布尔值 `true` |

4. 在已初始化运行库的 DiOS `backend` 工作目录中，令 `PRIVATE_REQUEST` 指向受保护的维护文件，执行下列命令。

```sh
python -m app.runtime.cli identity-register --file "$PRIVATE_REQUEST"
```

5. 核对返回的 `principal_id`、`revision=1` 和 `enabled=false`。保留原文件及摘要以供查证。锁忙先重读版本。发布结果不明时仅重试原文件。变更请求内容、复用旧 ID 或撤销余量不足均应停止登记。回退时保持可读的新格式和撤销记录，禁止通过覆盖旧目录回滚身份。

---

[运行登记与关闭](admission.md)

本批验证　[OI1a](../../acceptance/M1/G2.2/platform.md#oi1a专用身份与普通任务共用目录) · [OI1b](../../acceptance/M1/G2.2/platform.md#oi1b首次登记与维护重试)
