# SRM 采购订单 SQL 说明

## 新增表

- `srm_purchase_order`
- `srm_purchase_order_line`
- `srm_order_confirm`
- `srm_order_change_record`
- `srm_purchase_order_event`

## 初始化与迁移脚本

- 全量 schema：`sql/mysql/srm/001_srm_schema.sql`
- 演示数据：`sql/mysql/srm/006_srm_purchase_order_demo_data.sql`
- migration：`sql/mysql/srm/migration/V202607080930__srm_purchase_order_confirmation_baseline.sql`

## 租户隔离字段

所有表包含：

- `tenant_id`
- `create_by`
- `create_time`
- `update_by`
- `update_time`
- `del_flag`
- `remark`

## 主数据引用

- `supplier_id` 引用 MDM 供应商和 SRM 供应商扩展。
- `material_id` 引用 MDM 物料。
- `unit_id` 引用 MDM 单位。
- `target_plant_id` 引用 MDM 工厂。
- `target_warehouse_id` 引用 MDM 仓库/收货地点。

## 边界说明

SQL 不包含强 WMS 字段，例如：

- `wms_order_id`
- `wms_inbound_order_no`
- `wms_receipt_no`

外部交互统一放入 `srm_purchase_order_event`，由集成中心或其他模块按客户授权消费。
