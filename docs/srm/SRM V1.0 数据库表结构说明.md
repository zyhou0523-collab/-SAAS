# SRM V1.0 数据库表结构说明

## 1. 数据库

当前 Real Backend 使用：

- `supply_chain_saas_dev`

## 2. 主要表

| 表 | 说明 |
| --- | --- |
| `srm_supplier_profile` | SRM 供应商扩展档案 |
| `srm_supplier_qualification` | 供应商资质 |
| `srm_supplier_contact` | 供应商联系人 |
| `srm_supplier_user` | 供应商用户绑定 |
| `srm_inquiry` | 询价单 |
| `srm_inquiry_line` | 询价明细 |
| `srm_inquiry_supplier` | 询价邀请供应商 |
| `srm_quotation` | 报价单 |
| `srm_quotation_line` | 报价明细 |
| `srm_price_compare` | 价格对比与推荐 |
| `srm_purchase_order` | 采购订单 |
| `srm_purchase_order_line` | 采购订单明细 |
| `srm_order_confirm` | 供应商确认 |
| `srm_order_change_record` | 订单变更记录 |
| `srm_delivery_notice` | 送货通知 |
| `srm_delivery_notice_line` | 送货通知明细 |
| `srm_delivery_integration_log` | 送货集成记录 |
| `srm_fulfillment_result` | 履约结果 |
| `srm_fulfillment_result_line` | 履约结果明细 |
| `srm_reconciliation` | 对账单 |
| `srm_reconciliation_line` | 对账明细 |
| `srm_invoice` | 发票登记 |

## 3. 多租户字段

主要业务表均包含：

- `tenant_id`
- `create_by`
- `create_time`
- `update_by`
- `update_time`
- `del_flag`
- `remark`

## 4. 当前数据状态

5.9 验证前后关键表计数一致，未产生 `TEST_5_9` 残留。

## 5. 参考 SQL

- `sql/mysql/srm/001_srm_schema.sql`
- `sql/mysql/srm/005_srm_sourcing_demo_data.sql`
- `sql/mysql/srm/006_srm_purchase_order_demo_data.sql`
- `sql/mysql/srm/007_srm_delivery_notice_demo_data.sql`
- `sql/mysql/srm/008_srm_fulfillment_reconciliation_invoice_demo_data.sql`
