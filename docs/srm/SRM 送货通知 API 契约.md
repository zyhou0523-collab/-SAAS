# SRM 送货通知 API 契约

## 基础路径

- Preview Mode: `/api/srm/**`
- Real Backend Mode: `/api/srm/**`

## 送货通知接口

| 方法 | 路径 | 说明 | 隔离要求 |
| --- | --- | --- | --- |
| GET | `/api/srm/delivery-notices` | 查询送货通知列表 | `tenant_id`，供应商用户追加 `supplier_id` |
| GET | `/api/srm/delivery-notices/{id}` | 查询送货通知详情 | `tenant_id`，供应商用户追加 `supplier_id` |
| POST | `/api/srm/delivery-notices` | 新建送货通知 | 来源采购订单必须已确认且可交付 |
| PUT | `/api/srm/delivery-notices/{id}` | 编辑送货通知 | 仅当前租户、当前供应商范围 |
| POST | `/api/srm/delivery-notices/{id}/submit` | 提交送货通知 | 提交后更新采购订单已计划交付数量 |
| POST | `/api/srm/delivery-notices/{id}/cancel` | 取消送货通知 | 当前租户内操作 |
| POST | `/api/srm/delivery-notices/{id}/close` | 关闭送货通知 | 当前租户内操作 |

## 来源采购订单接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/srm/purchase-orders/deliverable` | 查询可创建送货通知的采购订单 |
| GET | `/api/srm/purchase-orders/{id}/deliverable-lines` | 查询采购订单剩余可交付明细 |

## 标准交互接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/api/srm/delivery-notices/{id}/emit-event` | 模拟发送 `DeliveryNoticeSubmitted` |
| GET | `/api/srm/delivery-notices/{id}/integration-records` | 查询交互记录 |
| POST | `/api/srm/delivery-notices/{id}/retry-integration` | 模拟失败重试成功 |

## 请求头

- `X-Tenant-Id`: 当前租户。
- `X-User-Id`: 当前用户。
- `X-Username`: 当前账号。
- `X-Data-Scope`: 数据范围，供应商用户必须落到供应商范围。
