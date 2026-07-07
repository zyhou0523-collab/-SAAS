# SRM 与 MDM 引用关系说明

制定日期：2026-07-07

## 基本原则

SRM 不重复维护供应商、物料、单位、工厂、仓库、库位等稳定主数据。SRM 只维护协同过程数据和 SRM 业务扩展字段。

所有 MDM 引用必须满足：

- 相同 `tenant_id`。
- 引用对象未逻辑删除。
- 引用对象状态可用。
- 保存业务快照字段，避免主数据后续修改影响历史单据展示。

## 供应商引用

主数据来源：

```text
mdm_supplier
```

SRM 使用场景：

- 供应商档案扩展。
- 供应商准入。
- 供应商资质。
- 询价邀请。
- 报价单。
- 采购订单。
- 送货单。
- 收货结果。
- 对账单。
- 发票登记。

SRM 表中建议保存：

- `supplier_id`
- `supplier_code`
- `supplier_name`

其中 `supplier_id` 用于关联，`supplier_code` 和 `supplier_name` 用于历史快照展示。

## 物料/产品引用

主数据来源：

```text
mdm_material
```

SRM 使用场景：

- 询价明细。
- 报价明细。
- 采购订单明细。
- 送货单明细。
- 收货结果明细。
- 对账明细。

SRM 表中建议保存：

- `material_id`
- `material_code`
- `material_name`
- `specification`
- `unit_code`

SRM 不维护物料是否管理 SN、批次、SAP 工厂和库存地点的主数据定义，但应在单据行保留必要快照，便于 WMS 和 SAP 对接。

## 单位引用

主数据来源：

```text
mdm_unit
```

SRM 使用场景：

- 询价数量单位。
- 报价单位。
- 采购订单单位。
- 送货数量单位。
- 收货和对账单位。

SRM 表中建议保存：

- `unit_code`
- `unit_name`

## 工厂、仓库、库位引用

主数据来源可能存在两套命名，按当前项目实际路线适配：

```text
mdm_factory 或 mdm_plant
mdm_warehouse
mdm_zone 或 mdm_warehouse_area
mdm_location 或 mdm_warehouse_location
```

SRM 使用场景：

- 采购订单交货工厂。
- 采购订单收货仓库。
- 送货单预计到货仓库。
- WMS 收货结果回传仓库、库区、库位。

SRM 表中建议保存：

- `factory_id` 或 `factory_code`
- `warehouse_id` 或 `warehouse_code`
- `location_id` 或 `location_code`
- `sap_plant`
- `sap_storage_location`

## 文件中心引用

SRM 不保存真实文件二进制。附件统一进入平台文件中心。

使用场景：

- 资质证书附件。
- 询价附件。
- 报价附件。
- 送货单附件。
- 收货异常附件。
- 发票附件。

SRM 表中保存：

- `file_id`
- `file_group_id`
- `attachment_count`

## 编码规则引用

SRM 单号通过平台编码规则生成：

| 单据 | 编码规则建议 |
| --- | --- |
| 供应商准入单 | `SRM_ADMISSION_NO` |
| 询价单 | `SRM_RFQ_NO` |
| 报价单 | `SRM_QUOTE_NO` |
| 采购订单 | `SRM_PO_NO` 或外部订单号 |
| 送货单 | `SRM_ASN_NO` |
| 对账单 | `SRM_REC_NO` |
| 发票登记 | `SRM_INV_REG_NO` |

编码规则必须支持按租户独立配置。

## 字典引用

SRM 状态、类型、等级等建议纳入平台字典：

- `srm_supplier_status`
- `srm_admission_status`
- `srm_inquiry_status`
- `srm_quotation_status`
- `srm_po_status`
- `srm_delivery_status`
- `srm_receipt_status`
- `srm_reconciliation_status`
- `srm_invoice_status`
- `srm_qualification_type`
- `srm_supplier_level`

## 校验规则

保存 SRM 单据时必须校验：

- 供应商属于当前 `tenant_id`。
- 物料属于当前 `tenant_id`。
- 单位属于当前 `tenant_id` 或平台通用单位。
- 仓库、库位属于当前 `tenant_id`。
- 供应商用户绑定关系有效。

## 历史快照策略

SRM 单据必须保存关键主数据快照：

- 供应商编码和名称。
- 物料编码、名称、规格、单位。
- 工厂、仓库、库位编码。
- 税率、币种、价格和交期。

这样即使 MDM 后续修改名称或状态，历史询价、订单、送货、收货和对账仍可正确展示。
