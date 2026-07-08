# SRM 履约对账开票 SQL 说明

## 新增表

- `srm_fulfillment_result`
- `srm_fulfillment_result_line`
- `srm_reconciliation`
- `srm_reconciliation_line`
- `srm_invoice`

## 租户隔离

所有新增表均包含 `tenant_id`、`create_by`、`create_time`、`update_by`、`update_time`、`del_flag`、`remark`。

## 关键关系

- `srm_fulfillment_result.delivery_notice_id` 引用 `srm_delivery_notice`。
- `srm_fulfillment_result.purchase_order_id` 引用 `srm_purchase_order`。
- `srm_fulfillment_result_line.delivery_notice_line_id` 引用 `srm_delivery_notice_line`。
- `srm_reconciliation_line.fulfillment_result_line_id` 引用履约结果明细。
- `srm_invoice.reconciliation_id` 引用对账单。

## 脚本

- schema：`sql/mysql/srm/001_srm_schema.sql`
- demo：`sql/mysql/srm/008_srm_fulfillment_reconciliation_invoice_demo_data.sql`
- migration：`sql/mysql/srm/migration/V202607081430__srm_fulfillment_reconciliation_invoice_baseline.sql`
