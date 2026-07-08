# SRM supplier 数据引用修复说明

## 问题

`srm_supplier_profile` 中存在部分 `supplier_id` 在 `mdm_supplier` 无对应记录，导致 `supplier_code/supplier_name` 返回 null。

## 修复

新增 migration：

`sql/mysql/srm/migration/V202607081730__fill_missing_mdm_supplier_demo_data.sql`

脚本使用 `INSERT IGNORE` 补齐演示供应商主数据，不覆盖既有数据。

## 验证

MySQL 查询结果：

- `orphan_count = 0`
- 12 条 supplier profile 均可关联到 `mdm_supplier.supplier_code/supplier_name`
