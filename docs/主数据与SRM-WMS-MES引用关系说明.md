# 主数据与 SRM/WMS/MES 引用关系说明

## 1. 总原则

SRM、WMS、MES 不重复维护主数据。业务单据只保存 MDM 主键引用和必要业务快照。

建议业务单据同时保存：

- `tenant_id`
- MDM 主键 ID
- 业务发生时快照编码
- 业务发生时快照名称

这样可以兼顾主数据变更后的历史展示和数据一致性。

## 2. SRM 引用关系

### 2.1 采购订单

SRM 采购订单表头引用：

- `mdm_supplier.supplier_id`
- `mdm_supplier.supplier_code`
- `mdm_supplier.supplier_name`

采购订单明细引用：

- `mdm_material.material_id`
- `mdm_material.material_code`
- `mdm_material.material_name`
- `mdm_unit.unit_code`

### 2.2 送货单/ASN

SRM 送货单表头引用：

- 供应商：`supplier_id`
- 工厂：`plant_id`
- 收货仓库：`warehouse_id`

送货单明细引用：

- 物料：`material_id`
- 单位：`unit_id`
- 批次规则：`batch_rule_id`
- SN 规则：`sn_rule_id`

SRM 生成 ASN 后，WMS 可按同一组 MDM ID 创建预期到货通知。

## 3. WMS 引用关系

### 3.1 预期到货通知单

WMS 表头引用：

- `supplier_id`
- `customer_id`
- `plant_id`
- `warehouse_id`

WMS 明细引用：

- `material_id`
- `unit_id`
- `sap_plant_code`
- `sap_storage_location`
- `sn_rule_id`
- `batch_rule_id`

兼容字段保留：

- `legacy_wms_product_id`
- `legacy_wms_warehouse_id`
- `sap_plant`
- `sap_storage_location`

### 3.2 库存

WMS 库存余额引用：

- `material_id`
- `warehouse_id`
- `area_id`
- `location_id`
- `batch_no`
- `sn_code`
- `pallet_code`
- `box_code`

库存表仍属于 WMS 交易表，不进入 MDM。MDM 负责提供物料、仓库、库区、库位和规则。

### 3.3 出库单

WMS 出库表头引用：

- `customer_id`
- `warehouse_id`
- 调拨场景引用 `target_warehouse_id`

WMS 出库明细引用：

- `material_id`
- `unit_id`
- `batch_no`
- `sn_code`

## 4. MES 引用关系

MES 工单表头引用：

- `plant_id`
- `production_line_id`
- `work_center_id`
- `bom_id`

MES 工单产品引用：

- 成品 `material_id`
- BOM 组件 `component_material_id`

MES 完工入库时向 WMS 传递：

- `tenant_id`
- `mes_work_order_no`
- `material_id`
- `material_code`
- `plant_id`
- `warehouse_id`
- `sn_code`
- `batch_no`

## 5. 数据看板引用关系

数据看板不直接维护主数据，只通过 MDM 主键聚合：

- 供应商绩效按 `supplier_id`
- 库存周转按 `material_id`、`warehouse_id`
- 生产达成按 `plant_id`、`production_line_id`
- 出入库效率按 `warehouse_id`、`area_id`

