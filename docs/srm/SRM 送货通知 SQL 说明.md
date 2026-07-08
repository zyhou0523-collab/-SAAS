# SRM 送货通知 SQL 说明

## 文件

- `sql/mysql/srm/001_srm_schema.sql`
- `sql/mysql/srm/007_srm_delivery_notice_demo_data.sql`
- `sql/mysql/srm/migration/V202607081130__srm_delivery_notice_baseline.sql`

## 新增表

| 表名 | 用途 |
| --- | --- |
| `srm_delivery_notice` | SRM 送货通知 / ASN 表头 |
| `srm_delivery_notice_line` | 送货通知物料明细 |
| `srm_delivery_integration_log` | 标准事件模拟发送、失败、重试记录 |

## 租户隔离

所有表均包含 `tenant_id`、`create_by`、`create_time`、`update_by`、`update_time`、`del_flag`、`remark`。业务查询必须自动追加 `tenant_id` 条件；供应商用户查询必须追加 `supplier_id` 条件。

## 关键约束

- `srm_delivery_notice.purchase_order_id` 引用 `srm_purchase_order`。
- `srm_delivery_notice_line.purchase_order_line_id` 引用 `srm_purchase_order_line`。
- `current_delivery_qty` 不能超过采购订单行剩余可交付数量。
- `srm_delivery_integration_log.event_code` 使用通用事件 `DeliveryNoticeSubmitted`。
