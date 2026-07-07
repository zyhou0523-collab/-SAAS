# SRM 与 WMS 集成预留设计

制定日期：2026-07-07

## 集成边界

SRM 和 WMS 职责边界如下：

| 系统 | 职责 |
| --- | --- |
| SRM | 供应商协同、采购订单确认、送货预约、送货通知、收货结果查看、对账依据 |
| WMS | 到货登记、收货、质检/异常、上架、库存、库内作业、库存流水 |

SRM 不直接维护库存，不执行库内上架、拣货、盘点、SN 状态和库存扣减。

## 集成对象

### SRM 推送 WMS

送货单同步：

- SRM 送货单头。
- SRM 送货单明细。
- 供应商信息快照。
- 采购订单号和行号。
- 物料、批次、SN 管理标识。
- 预计到货时间。
- 收货仓库、库位预留。

接口方向：

```text
SRM -> WMS
```

建议接口：

```text
POST /api/wms/inbound/advance-shipping-notices
```

当前 SRM 侧契约：

```text
POST /api/srm/delivery-notices/{id}/sync-wms
```

### WMS 回传 SRM

收货结果回传：

- WMS 收货单号。
- SRM 送货单号。
- 物料编码。
- 送货数量。
- 实收数量。
- 拒收数量。
- 异常原因。
- 批次号。
- SN 记录摘要。
- 收货时间。
- 收货人。

接口方向：

```text
WMS -> SRM
```

当前 SRM 侧契约：

```text
POST /api/srm/receipt-results/import-wms
```

## 同步日志

SRM 使用 `srm_delivery_wms_sync_log` 记录 WMS 同步：

- `tenant_id`
- `delivery_id`
- `delivery_no`
- `sync_direction`
- `sync_status`
- `target_system`
- `request_url`
- `request_body`
- `response_body`
- `trace_id`
- `error_msg`
- `cost_ms`
- `sync_time`

同时应写入平台接口日志，用于统一排查 ERP、SAP、WMS 和第三方接口问题。

## 状态映射

| SRM 送货单状态 | WMS 状态 | 说明 |
| --- | --- | --- |
| `SUBMITTED` | 未创建 | 供应商已提交，尚未同步 |
| `SYNCING_WMS` | 创建中 | SRM 正在调用 WMS |
| `SYNCED_WMS` | 待收货 | WMS 已生成入库/收货任务 |
| `ARRIVED` | 到货 | WMS 记录到货 |
| `RECEIVED` | 已收货 | WMS 回传收货结果 |
| `CLOSED` | 关闭 | 双方完成或手工关闭 |

WMS 同步状态：

- `NOT_SYNCED`
- `SYNCING`
- `SUCCESS`
- `FAILED`
- `RETRYING`
- `CANCELLED`

## 失败处理

同步失败时：

- 保留送货单业务状态。
- 写入 `srm_delivery_wms_sync_log`。
- 写入平台接口日志。
- 在 SRM 工作台展示同步失败待办。
- 允许有权限用户重试。
- 重试不得重复创建 WMS 单据，必须携带幂等键。

幂等键建议：

```text
tenant_id + delivery_no
```

## 数据校验

推送 WMS 前必须校验：

- 送货单属于当前租户。
- 供应商有效。
- 采购订单已发布且允许送货。
- 送货数量不超过可送货数量。
- 物料在 MDM 中有效。
- 仓库或收货地点有效。
- 批次和 SN 管理要求满足 MDM 规则。

## Preview Mode 设计

Preview Mode 中不调用真实 WMS：

- 送货单同步按钮返回 mock 成功或失败。
- WMS 同步记录展示 mock 请求和响应摘要。
- 收货结果使用 mock WMS 回传数据。
- 支持演示同步失败重试。

## Real Backend Mode 设计

Real Backend Mode 中：

- 通过 `platform-integration` 或集成中心调用 WMS。
- 接口地址、鉴权、超时、重试策略进入集成配置。
- 所有请求响应写接口日志。
- 所有状态变化写操作日志。
- 后续可支持消息队列异步同步。

## 本轮边界

本轮仅预留 SRM 与 WMS 的集成设计，不迁移旧 WMS，不改 WMS 表，不联调真实 WMS。
