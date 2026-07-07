# WMS 主数据到 MDM 字段映射表

## 1. 映射原则

- WMS 原表自增主键不直接作为平台主键，迁移后使用 MDM 主键，并通过 `mdm_legacy_wms_mapping` 保留映射。
- WMS 稳定字段优先保留兼容字段，避免后续 WMS 迁移大面积返工。
- 产品概念统一为物料/产品主数据，标准字段使用 `material_*`，兼容字段保留 `product_*`。
- 所有新表新增 `tenant_id`，编码唯一性改为租户内唯一。

## 2. 原表到新表映射

| WMS 原表 | MDM 新表 | 迁移动作 | 说明 |
| --- | --- | --- | --- |
| `md_product` | `mdm_material` | 迁移 | 产品/物料主数据统一 |
| `md_customer` | `mdm_customer` | 迁移 | 客户、货主型数据先迁入客户主数据，后续可拆货主 |
| `md_supplier` | `mdm_supplier` | 迁移 | 供应商准入和资质后续由 SRM 补充 |
| `wms_warehouse` | `mdm_warehouse` | 迁移 | 仓库作为企业级仓储资源进入 MDM |
| `wms_area` | `mdm_warehouse_area` | 迁移 | 库区跟随仓库迁移 |
| `wms_location` | `mdm_warehouse_location` | 迁移 | 库位跟随仓库迁移 |
| `wms_inventory.batch_no` | `mdm_batch_rule` | 抽取规则 | 批次实例留 WMS，规则进入 MDM |
| `wms_serial_number.sn_code` | `mdm_sn_rule` | 抽取规则 | SN 实例留 WMS，规则进入 MDM |
| `wms_package_binding.pallet_code/box_code` | `mdm_barcode_rule` | 抽取规则 | 绑定关系留 WMS，编码规则进入 MDM |
| `wms_inbound_order`、`wms_outbound_order` | WMS 单据表 | 不迁入 MDM | 单据通过 MDM ID 引用主数据 |

## 3. 字段映射明细

| WMS 原表 | WMS 原字段 | MDM 新表 | MDM 新字段 | 迁移方式 | 是否清洗 | 是否保留兼容 |
| --- | --- | --- | --- | --- | --- | --- |
| `md_product` | `id` | `mdm_material` | `legacy_wms_product_id` | 直接保存 | 否 | 是 |
| `md_product` | `product_code` | `mdm_material` | `material_code` | 直接迁移 | 去重校验 | 是，另存 `product_code` |
| `md_product` | `product_name` | `mdm_material` | `material_name` | 直接迁移 | 空值校验 | 是，另存 `product_name` |
| `md_product` | `product_name_en` | `mdm_material` | 扩展字段或 i18n 资源 | 延后迁移 | 是 | 是 |
| `md_product` | `category` | `mdm_material` | `material_type` | 字典映射 | 是 | 否 |
| `md_product` | `spec_model` | `mdm_material` | `specification`、`model` | 可拆分或整体迁移 | 是 | 是 |
| `md_product` | `product_family` | `mdm_material` | `product_family` | 直接迁移 | 否 | 是 |
| `md_product` | `product_class` | `mdm_material` | `product_class` | 直接迁移 | 否 | 是 |
| `md_product` | `unit` | `mdm_material`、`mdm_unit` | `unit_code` | 直接迁移并补单位主数据 | 是 | 是 |
| `md_product` | `sn_managed` | `mdm_material` | `manage_sn_flag` | 直接迁移 | 否 | 是 |
| `md_product` | `battery_flag` | `mdm_material` | `battery_flag` | 直接迁移 | 否 | 是 |
| `md_product` | `shelf_life_days` | `mdm_material` | `shelf_life_days` | 直接迁移 | 否 | 是 |
| `md_product` | `safety_stock` | `mdm_material` | `safety_stock` | 直接迁移 | 否 | 是 |
| `md_product` | `aging_threshold_days` | `mdm_material` | `aging_threshold_days` | 直接迁移 | 否 | 是 |
| `md_customer` | `id` | `mdm_customer` | `legacy_wms_customer_id` | 直接保存 | 否 | 是 |
| `md_customer` | `customer_code` | `mdm_customer` | `customer_code` | 直接迁移 | 租户内去重 | 是 |
| `md_customer` | `customer_name` | `mdm_customer` | `customer_name` | 直接迁移 | 空值校验 | 是 |
| `md_customer` | `customer_type` | `mdm_customer` | `customer_type` | 字典映射 | 是 | 是 |
| `md_customer` | `country_region` | `mdm_customer` | `country_region` | 直接迁移 | 标准化国家区域 | 是 |
| `md_customer` | `delivery_address` | `mdm_customer` | `address` | 直接迁移 | 地址清洗 | 是 |
| `md_customer` | `vmi_flag` | `mdm_customer` | `vmi_flag` | 直接迁移 | 否 | 是 |
| `md_supplier` | `id` | `mdm_supplier` | `legacy_wms_supplier_id` | 直接保存 | 否 | 是 |
| `md_supplier` | `supplier_code` | `mdm_supplier` | `supplier_code` | 直接迁移 | 租户内去重 | 是 |
| `md_supplier` | `supplier_name` | `mdm_supplier` | `supplier_name` | 直接迁移 | 空值校验 | 是 |
| `md_supplier` | `supplier_type` | `mdm_supplier` | `supplier_type` | 字典映射 | 是 | 是 |
| `md_supplier` | `vmi_flag` | `mdm_supplier` | `vmi_flag` | 直接迁移 | 否 | 是 |
| `wms_warehouse` | `id` | `mdm_warehouse` | `legacy_wms_warehouse_id` | 直接保存 | 否 | 是 |
| `wms_warehouse` | `warehouse_code` | `mdm_warehouse` | `warehouse_code` | 直接迁移 | 租户内去重 | 是 |
| `wms_warehouse` | `warehouse_name` | `mdm_warehouse` | `warehouse_name` | 直接迁移 | 空值校验 | 是 |
| `wms_warehouse` | `warehouse_type` | `mdm_warehouse` | `warehouse_type` | 字典映射 | 是 | 是 |
| `wms_warehouse` | `region`、`country`、`city` | `mdm_warehouse` | `region`、`country`、`city` | 直接迁移 | 行政区标准化 | 是 |
| `wms_warehouse` | `owner_type`、`owner_code` | `mdm_warehouse` | `owner_type`、`owner_code` | 直接迁移 | 校验货主存在 | 是 |
| `wms_area` | `id` | `mdm_warehouse_area` | `legacy_wms_area_id` | 直接保存 | 否 | 是 |
| `wms_area` | `area_code` | `mdm_warehouse_area` | `area_code` | 直接迁移 | 仓库内去重 | 是 |
| `wms_area` | `quality_status_limit` | `mdm_warehouse_area` | `quality_status_limit` | 直接迁移 | 字典标准化 | 是 |
| `wms_location` | `id` | `mdm_warehouse_location` | `legacy_wms_location_id` | 直接保存 | 否 | 是 |
| `wms_location` | `location_code` | `mdm_warehouse_location` | `location_code` | 直接迁移 | 仓库内去重 | 是 |
| `wms_location` | `rack_no`、`level_no`、`column_no` | `mdm_warehouse_location` | 同名字段 | 直接迁移 | 否 | 是 |
| `wms_location` | `capacity`、`frozen_flag` | `mdm_warehouse_location` | 同名字段 | 直接迁移 | 否 | 是 |

