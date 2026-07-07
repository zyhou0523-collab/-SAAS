# 主数据中心 MDM 设计说明

## 1. 设计目标

统一主数据中心 MDM 为 SRM、WMS、MES、QMS、EAM、数据看板提供一致的数据基础，避免各业务模块重复维护供应商、客户、物料、工厂、仓库、单位、SN 规则和批次规则。

本设计优先兼容现有 WMS 独立版真实结构，尤其是：

- `md_product`
- `md_customer`
- `md_supplier`
- `wms_warehouse`
- `wms_area`
- `wms_location`
- `wms_inventory`
- `wms_serial_number`
- `wms_package_binding`
- `wms_inbound_order`
- `wms_inbound_order_detail`
- `wms_outbound_order`
- `wms_outbound_order_detail`

## 2. 参考依据

已读取并参考以下 WMS 资料：

- `C:\Users\80015587\Documents\WMS_ALPHA_SPEC\wms-alpha-release-v2.2\docs\WMS_CURRENT_DATABASE_STRUCTURE.md`
- `C:\Users\80015587\Documents\WMS_ALPHA_SPEC\wms-alpha-release-v2.2\docs\WMS_SAAS_MIGRATION_NOTES.md`
- `C:\Users\80015587\Documents\WMS_ALPHA_SPEC\wms-alpha-release-v2.2\docs\WMS_PLATFORM_MIGRATION_ASSESSMENT.md`
- `C:\Users\80015587\Documents\WMS_ALPHA_SPEC\wms-alpha-release-v2.2\sql\01_schema.sql`
- `C:\Users\80015587\Documents\WMS_ALPHA_SPEC\wms-alpha-release-v2.2\sql\02_seed_master_data.sql`
- `C:\Users\80015587\Documents\WMS_ALPHA_SPEC\wms-alpha-release-v2.2\sql\03_seed_business_data.sql`

## 3. 总体边界

MDM 负责统一维护稳定主数据：

- 供应商
- 客户
- 物料/产品
- 工厂
- 仓库
- 库区
- 库位
- 单位
- 条码规则
- SN 规则
- 批次规则
- BOM 预留
- 工艺路线、工作中心、产线、设备预留

WMS 负责仓储交易和库存执行：

- 入库单、收货批次、上架
- 出库单、分配、拣货、复核、发货
- 库存余额、SN 状态、包装绑定、库存流水
- 盘点、移动、异常处理

SRM 负责供应商协同过程，MES 负责生产执行过程。二者均引用 MDM 主数据，不另建重复主数据。

## 4. 兼容现有 WMS 的核心策略

现有 WMS 使用“产品”概念，表名为 `md_product`，字段包含 `product_code`、`product_name`、`category`、`spec_model`、`unit`、`sn_managed`、`owner_code`、`battery_flag` 等。

SaaS 平台统一采用“物料/产品主数据”模型：

- 标准字段使用 `material_code`、`material_name`。
- 兼容字段保留 `product_code`、`product_name`。
- 保留 `legacy_wms_product_id`、`legacy_wms_product_code` 用于迁移追溯。
- 保留 WMS 作业相关字段，如 `manage_sn_flag`、`battery_flag`、`shelf_life_days`、`safety_stock`、`aging_threshold_days`。

现有 WMS 仓库、库区、库位结构可平滑映射到：

- `mdm_warehouse`
- `mdm_warehouse_area`
- `mdm_warehouse_location`

并保留 `legacy_wms_*` 兼容字段，确保历史单据和库存可回溯。

## 5. 租户隔离原则

所有 MDM 主数据表必须包含 `tenant_id`。

编码唯一性按租户内唯一控制：

- `UNIQUE (tenant_id, supplier_code)`
- `UNIQUE (tenant_id, customer_code)`
- `UNIQUE (tenant_id, material_code)`
- `UNIQUE (tenant_id, warehouse_code)`
- `UNIQUE (tenant_id, warehouse_id, location_code)`

不同租户之间允许相同编码。例如 `T10001` 和 `T10002` 都可以存在 `GT3-10KD1R11004`。

## 6. 表结构落地文件

MDM 建议 DDL 已生成：

```text
backend/sql/platform-mdm-schema.sql
```

租户隔离演示数据已生成：

```text
backend/sql/platform-mdm-demo-data.sql
```

## 7. 迁移路线

1. 先建立 MDM 标准表和 `mdm_legacy_wms_mapping` 映射表。
2. 按租户导入 WMS 主数据，生成 MDM ID。
3. 清洗并标准化产品、客户、供应商、仓库、库区、库位、单位。
4. 对 WMS 单据补充 MDM 引用 ID，同时保留原 `product_id`、`warehouse_id`、`location_id` 兼容字段。
5. 逐步将 WMS 新单据改为引用 MDM ID，历史单据通过映射表回查。
6. 校验库存、SN、包装绑定、入库、出库、盘点、移动链路是否仍可追溯。
