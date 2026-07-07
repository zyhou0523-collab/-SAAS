# WMS 主数据现状分析表

## 1. 说明

本表基于现有 WMS 独立版 `sql/01_schema.sql` 和 `WMS_CURRENT_DATABASE_STRUCTURE.md` 梳理。WMS 当前是独立单体数据库，未内建 SaaS `tenant_id`，但已经存在产品、客户、供应商、仓库、库区、库位、库存、SN、包装绑定等结构。

## 2. 主数据现状分析

| WMS 当前表名 | 当前字段名 | 字段含义 | 当前被哪些业务单据引用 | 是否通用主数据 | 是否建议迁移到 MDM | 字段改名或标准化 | 保留兼容字段 | 迁移风险说明 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `md_product` | `id` | 产品自增 ID | 入库明细、出库明细、库存、SN、包装绑定、库存流水 | 是 | 是 | 迁移为 `material_id` | `legacy_wms_product_id` | 历史 WMS 单据依赖自增 ID，需要映射表 |
| `md_product` | `product_code` | 产品编码 | 入库报表、出库报表、库存查询 | 是 | 是 | 标准为 `material_code` | `product_code`、`legacy_wms_product_code` | WMS 使用产品概念，SRM/MES 更偏物料概念 |
| `md_product` | `product_name` | 产品名称 | 单据展示、报表展示 | 是 | 是 | 标准为 `material_name` | `product_name` | 主数据改名不能影响历史展示 |
| `md_product` | `spec_model` | 规格型号 | 入库、出库、库存展示 | 是 | 是 | 标准为 `specification` 或 `model` | `spec_model` | 规格和型号需拆分或保留原字段 |
| `md_product` | `unit` | 单位 | 入库明细、出库明细、报表 | 是 | 是 | 迁移为 `unit_code`，关联 `mdm_unit` | `unit` | 当前仅字符串，缺少单位换算 |
| `md_product` | `sn_managed` | 是否 SN 管理 | SN 采集、收货、拣货、发货、报表 | 是 | 是 | 标准为 `manage_sn_flag` | `sn_managed` | 影响 WMS 作业逻辑，必须直接兼容 |
| `md_product` | `owner_code`、`owner_name` | 货主编码和名称 | 库存、仓库、VMI、报表 | 是 | 部分迁移 | 设计为货主主数据或客户/供应商扩展 | 保留 `owner_code` | 货主当前混在客户/供应商/仓库维度 |
| `md_product` | `battery_flag` | 是否电池类产品 | SN、报表、业务展示 | 是 | 是 | 作为物料扩展字段保留 | `battery_flag` | 不能在第一阶段废弃 |
| `md_product` | `shelf_life_days`、`safety_stock`、`aging_threshold_days` | 保质期、安全库存、库龄阈值 | 库存报表、库龄报表 | 是 | 是 | 保留为 WMS/库存扩展字段 | 原字段保留 | 影响报表和预警 |
| `md_customer` | `id` | 客户 ID | 出库单表头 `customer_id` | 是 | 是 | 迁移为 `customer_id` | `legacy_wms_customer_id` | 出库历史单据要回填 MDM ID |
| `md_customer` | `customer_code` | 客户编码，也承载货主/供应商型资料 | 出库单、货主维度、VMI | 是 | 是 | 租户内唯一 | `legacy_wms_customer_code` | `customer_type` 含 OWNER、SUPPLIER，需要清洗分类 |
| `md_customer` | `customer_type` | 客户类型 | 出库、VMI、货主识别 | 是 | 是 | 标准化为 DIRECT/OWNER/SUPPLIER 等字典 | 原值保留 | 类型值不统一会影响迁移 |
| `md_customer` | `country_region`、`delivery_address` | 国家区域和收货地址 | 出库发运、客户展示 | 是 | 是 | 迁移为 `country_region`、`address` | 原字段保留 | 地址质量需清洗 |
| `md_supplier` | `id` | 供应商 ID | 入库单表头 `supplier_id` | 是 | 是 | 迁移为 `supplier_id` | `legacy_wms_supplier_id` | 入库单需回填 MDM 供应商 ID |
| `md_supplier` | `supplier_code` | 供应商编码 | 入库、VMI、SRM 对接 | 是 | 是 | 租户内唯一 | `legacy_wms_supplier_code` | SRM 未来会成为供应商权威来源 |
| `md_supplier` | `vmi_flag` | 是否 VMI 供应商 | VMI 入库、仓库归属 | 是 | 是 | 保留为供应商扩展字段 | `vmi_flag` | 与仓库 VMI 标识需要一致性校验 |
| `wms_warehouse` | `id` | 仓库 ID | 入库、出库、库存、SN、盘点、移动 | 是 | 是 | 迁移为 `warehouse_id` | `legacy_wms_warehouse_id` | 仓库既是主数据也是作业边界 |
| `wms_warehouse` | `warehouse_code` | 仓库编码 | 所有仓储作业和报表 | 是 | 是 | 租户内唯一 | `legacy_wms_warehouse_code` | 当前全局唯一，SaaS 后改为租户内唯一 |
| `wms_warehouse` | `owner_type`、`owner_code` | 仓库货主类型和编码 | VMI、3PL、多货主 | 是 | 是 | 关联客户/供应商/货主主数据 | 保留原字段 | 货主模型需单独治理 |
| `wms_area` | `warehouse_id`、`area_code` | 仓库下库区编码 | 上架、库存、盘点、移动 | 是 | 是 | 迁移为 `mdm_warehouse_area` | `legacy_wms_area_id`、`legacy_wms_area_code` | 需要保持仓库下唯一 |
| `wms_area` | `quality_status_limit` | 库区质量状态限制 | 上架、库存状态控制 | 是 | 是 | 标准化为质量状态字典 | 原字段保留 | 直接影响上架策略 |
| `wms_location` | `location_code` | 库位编码 | 库存、SN、上架、拣货、盘点、移动 | 是 | 是 | 迁移为 `mdm_warehouse_location.location_code` | `legacy_wms_location_code` | 库位需按仓库内唯一 |
| `wms_location` | `rack_no`、`level_no`、`column_no` | 货架层列 | 库位展示、上架、拣货 | 是 | 是 | 保留 | 原字段保留 | 无 |
| `wms_location` | `capacity`、`frozen_flag` | 容量和冻结 | 上架、拣货、盘点、移动 | 是 | 是 | 保留 | 原字段保留 | 冻结状态影响作业 |
| `wms_inventory` | `product_id`、`warehouse_id`、`location_id` | 库存引用产品、仓库、库位 | 库存余额、出库分配、报表 | 否，交易余额 | 否，保留 WMS | 改为引用 MDM ID | 兼容原 ID | 库存不应迁到 MDM，但必须引用 MDM |
| `wms_inventory` | `batch_no`、`pallet_code`、`box_code` | 批次、托盘、箱码 | 库存、SN、包装、报表 | 部分是规则 | 规则迁 MDM，余额留 WMS | 建批次/条码规则 | 原字段保留 | 批次和包装是作业结果，不能简单主数据化 |
| `wms_serial_number` | `sn_code` | SN 编码 | 入库 SN、出库 SN、库存追溯 | 否，实例数据 | 规则迁 MDM，实例留 WMS | SN 规则迁 MDM | `sn_code` 保留 | SN 状态是 WMS 核心交易状态 |
| `wms_package_binding` | `pallet_code`、`box_code`、`sn_code` | 托盘/箱/SN 绑定 | 包装、入库、出库、报表 | 否，作业关系 | 规则迁 MDM，绑定留 WMS | 条码规则迁 MDM | 原字段保留 | 绑定关系是交易结果 |
| `wms_inbound_order` | `supplier_id`、`customer_id`、`warehouse_id` | 入库表头引用供应商、客户、仓库 | 预期到货、收货、SAP 回传 | 引用主数据 | 否，单据留 WMS | 引用 MDM ID | 原字段保留 | 历史单据需快照 |
| `wms_inbound_order_detail` | `product_id`、`sap_plant`、`sap_storage_location` | 入库明细引用产品、SAP 工厂、库存地点 | SN 采集、收货、上架、SAP 回传 | 引用主数据 | 否，单据留 WMS | 引用 MDM 物料、工厂、仓库映射 | 原字段保留 | SAP 字段必须兼容 |
| `wms_outbound_order` | `customer_id`、`warehouse_id`、`target_warehouse_id` | 出库表头引用客户、仓库 | 分配、拣货、发货、调拨 | 引用主数据 | 否，单据留 WMS | 引用 MDM 客户、仓库 | 原字段保留 | 调拨目标仓库要校验同租户 |
| `wms_outbound_order_detail` | `product_id`、`unit`、`batch_no` | 出库明细引用产品、单位、批次 | 分配、拣货、发货、SAP 回传 | 引用主数据 | 否，单据留 WMS | 引用 MDM 物料和单位 | 原字段保留 | 批次处理与库存一致性相关 |

