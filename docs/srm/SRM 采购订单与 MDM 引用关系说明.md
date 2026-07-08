# SRM 采购订单与 MDM 引用关系说明

## 引用原则

SRM 采购订单只引用 MDM 主数据，不重复维护供应商、物料、单位、工厂和仓库。

## 引用对象

| SRM 字段 | MDM 对象 | 说明 |
| --- | --- | --- |
| `supplier_id` | `mdm_supplier` | 供应商主数据 |
| `material_id` | `mdm_material` | 物料/产品主数据 |
| `unit_id` | `mdm_unit` | 单位主数据 |
| `target_plant_id` | `mdm_plant` | 目标工厂 |
| `target_warehouse_id` | `mdm_warehouse` | 仓库/收货地点 |

## 快照字段

为保证单据可读性，订单明细允许保存编码和名称快照，例如 `material_code`、`material_name`、`unit_code`。这些字段只作为单据快照，不代表 SRM 重新维护主数据。

## 与询报价关系

采购订单可以引用：

- `source_inquiry_id`
- `source_quotation_id`
- `source_price_compare_id`

用于来源追溯，不影响采购订单独立运行。
