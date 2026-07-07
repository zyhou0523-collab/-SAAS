# SRM 询报价与 MDM 引用关系说明

## 引用原则

SRM 询报价不得重复维护以下主数据：
- 物料/产品
- 单位
- 工厂
- 仓库
- 供应商主档

## 引用关系

| SRM 字段 | 引用来源 |
| --- | --- |
| `srm_inquiry_line.material_id` | `mdm_material.material_id` |
| `srm_inquiry_line.unit_id` | `mdm_unit.unit_id` |
| `srm_inquiry.target_plant_id` | `mdm_plant.plant_id` |
| `srm_inquiry.target_warehouse_id` | `mdm_warehouse.warehouse_id` |
| `srm_inquiry_supplier.supplier_id` | `srm_supplier_profile.supplier_id`，其主档来源为 `mdm_supplier` |
| `srm_quotation.supplier_id` | `srm_supplier_profile.supplier_id` |

## Preview Mode

Preview Mode 从 `frontend/src/mock/foundation-data.js` 读取 MDM 数据，从 `frontend/src/mock/srm/supplier-data.js` 读取供应商扩展和绑定关系。

## Real Backend Mode

真实后端必须通过 SQL join 或领域服务校验引用合法性：
- 当前租户下物料存在且启用。
- 当前租户下工厂、仓库存在且启用。
- 参与询价供应商必须已准入。
- 供应商用户必须绑定对应 `supplier_id`。
