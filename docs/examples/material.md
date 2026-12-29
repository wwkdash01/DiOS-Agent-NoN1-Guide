# 创建本人的私有物料

[开发者手册](../README.md) · [适用版本](../../CHANGELOG.md)

> **业务应用原生接口 · 需要能维护本人资料的销售账号**

本节的 `/api/v1/base/private-materials` 由示例装箱应用提供。调用前需部署提供该接口的业务应用。DiOS 和 DiAgent 均不提供此业务端点。

## 从完整规格创建

使用能维护私有物料的页面用户登录。通过 `GET /api/v1/auth/me` 核对当前账号 ID。确认企业许可有效，准备未被基础物料和本人现有私料使用的料号。普通创建允许从空表单开始，无需引用来源物料。用户不必提供操作号。

从受信客户端提交以下请求。示例中的占位符由客户端替换。访问票仅写入请求头。每次独立创建使用新请求键，客户端应在首次发送前持久关联本次请求与该键。

```http
POST /api/v1/base/private-materials HTTP/1.1
Authorization: Bearer <当前页面用户的访问票>
Content-Type: application/json
Idempotency-Key: <本次创建的唯一请求键>
```

```json
{
  "sku": "EXAMPLE-BOX-01",
  "length": 600,
  "width": 400,
  "height": 300,
  "weight": 20,
  "pallet_length": 1200,
  "pallet_width": 800,
  "pallet_height": 150,
  "pallet_weight": 20,
  "tray_layer_qty": 4,
  "pallet_gross_weight": 300,
  "pallet_volume": 1.2,
  "carton_label": "EXAMPLE",
  "model": "BOX-01",
  "stack_pattern_gp": "3/3",
  "stack_pattern_hq": "4/3"
}
```

尺寸用毫米，重量用千克，体积用立方米。箱体三边、单件毛重、整托毛重及整托体积均须为正值。填写托盘尺寸时须给齐正值长、宽、高。页面录入另需填写大于零的单层台数（`tray_layer_qty`），示例为 4。型号、外箱标签及两种可解析的叠法必填。示例为接口字段示范，实际装箱前须复核业务规格及返回的 `issues` 警告。

## 校验本人、记录及次数

1. 成功创建返回 HTTP 201。记录响应的 `id`、`sku`、`owner_user_id` 及 `issues`。核对所有者等于登录用户 ID。普通表单传入 `owner_user_id`、`operation_id` 或 `correction` 会被拒绝。
2. 以原用户调用 `GET /api/v1/base/private-materials?scope=mine&q=EXAMPLE-BOX-01`。关键词是模糊筛选。逐页按料号精确匹配，已有回执时同时比对记录 ID。核实仅有一条符合条件的本人记录。其他用户可有同名私料，禁止只凭料号跨人关联。
3. 若需回归验证，在隔离环境按原键和原请求重发。有效保留期内相同主体再次使用该键返回 HTTP 409，错误码为 `IDEMPOTENCY_CONFLICT`。重新读取记录，确认数量、记录 ID 和所有人未变。重放明细不计为业务创建次数。
4. 以另一名无跨人管理权的普通用户检查可见范围。`scope=mine` 只返回该用户的资料。不可见对象可能返回 404，可见但不可管理的对象可能返回 403。确认原记录未被改写。

| 客户端观察 | 处理要求 |
|---|---|
| HTTP 400，缺少或非法请求键 | 使用 1 至 200 位可见 ASCII 请求键。相同主体跨路径、跨方法共用键空间 |
| 已明确事务回滚 | 修正资料后可沿用原键。新业务意图须独立建键 |
| HTTP 409 或连接中断，无法确认提交 | 先核实本人记录、原始请求与已有回执。冲突本身不能证明原笔成功。保留期外也不得盲目重放 |
| 保存返回成功且有警告 | 分开提示保存结果与规格风险，不把警告误报为第二次保存请求 |

## 后端复用与专项修正

普通路由通过 `_submission` 接管请求占位所在事务。`preview_private` 执行权限与规格检查，预览不占号。`_create_private` 完成受控创建，内部插入只刷新数据。业务调用者应在同一事务内核本人现权、检查占号、写入物料及必要关联，再统一提交。异常须回滚，成功日志只在提交后记录。不要在调用方另开一次创建事务。

基于原操作证据的修正走 `POST /api/v1/base/private-materials/corrections`。由业务后端保留原始 `operation_id`、来源和修正依据。回执丢失时使用 `GET /api/v1/base/private-materials/corrections/{operation_id}` 查原笔。仅在返回 `verified` 且与原委托一致时确认修正成功。证据不足或内容不符需人工核实，不能把普通创建当成专项修正结果。

---

[页面身份与撤权](page.md)

本批验证　[GE2](../../evidence/M1/G2.2/business.md#ge2由本人从空白表单创建)
