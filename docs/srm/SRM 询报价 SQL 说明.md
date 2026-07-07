# SRM 询报价 SQL 说明

## 表清单

本阶段新增或更新以下表：
- `srm_inquiry`
- `srm_inquiry_line`
- `srm_inquiry_supplier`
- `srm_quotation`
- `srm_quotation_line`
- `srm_price_compare`

所有表均包含：
- `tenant_id`
- `create_by`
- `create_time`
- `update_by`
- `update_time`
- `del_flag`
- `remark`

## 关键约束

- `srm_inquiry.inquiry_no` 接入平台编码规则。
- `srm_quotation.quotation_no` 接入平台编码规则。
- `srm_inquiry_line.material_id/unit_id/plant/warehouse` 引用 MDM。
- `srm_inquiry_supplier.supplier_id` 引用 SRM 已准入供应商扩展。
- `srm_quotation` 引用询价单和供应商。
- `srm_quotation_line` 引用询价明细。
- `srm_price_compare` 记录推荐供应商、推荐报价和推荐价格。

## SQL 文件

- Schema：`sql/mysql/srm/001_srm_schema.sql`
- Demo：`sql/mysql/srm/005_srm_sourcing_demo_data.sql`
- Migration：`sql/mysql/srm/migration/V202607072030__srm_sourcing_quotation_baseline.sql`

当前环境未完成 MySQL 运行态验证，SQL 已按 MySQL 8.x 基线编写，后续需在真实 MySQL 环境执行校验。
