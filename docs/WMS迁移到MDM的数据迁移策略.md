# WMS 迁移到 MDM 的数据迁移策略

## 1. 迁移目标

将现有 WMS 独立版中的产品、客户、供应商、仓库、库区、库位、单位、SN 规则、批次规则、条码规则迁移到 SaaS 平台 MDM，确保 WMS 历史单据和库存数据可通过 MDM ID 继续关联。

## 2. 迁移步骤

1. 冻结 WMS 独立版数据结构和业务数据。
2. 为目标租户创建 MDM 基础数据空间。
3. 初始化 `mdm_unit`。
4. 迁移 `md_supplier` 到 `mdm_supplier`。
5. 迁移 `md_customer` 到 `mdm_customer`。
6. 迁移 `md_product` 到 `mdm_material`。
7. 迁移 `wms_warehouse` 到 `mdm_warehouse`。
8. 迁移 `wms_area` 到 `mdm_warehouse_area`。
9. 迁移 `wms_location` 到 `mdm_warehouse_location`。
10. 从 `wms_serial_number`、`wms_package_binding`、库存批次字段抽取 SN、条码、批次规则。
11. 写入 `mdm_legacy_wms_mapping`。
12. 回填 WMS 单据表、库存表中的 MDM 引用 ID。
13. 执行校验和回归测试。

## 3. 可直接迁移字段

- 产品编码、产品名称、规格型号、单位、SN 管理标识、电池标识。
- 客户编码、客户名称、客户类型、国家区域、联系人、电话、地址。
- 供应商编码、供应商名称、供应商类型、联系人、电话、VMI 标识。
- 仓库编码、仓库名称、仓库类型、区域、国家、城市、货主类型、货主编码。
- 库区编码、库区名称、库区类型、质量状态限制。
- 库位编码、库位名称、货架、层、列、容量、冻结标识。

## 4. 需要清洗或标准化字段

| 字段 | 清洗规则 |
| --- | --- |
| `customer_type` | 标准化为 DIRECT、CHANNEL、OWNER、SUPPLIER、VMI 等 |
| `supplier_type` | 标准化供应商分类 |
| `category` | 映射为 `material_type` |
| `spec_model` | 视质量拆分为 `specification` 和 `model`，否则整体保留 |
| `unit` | 统一大小写，补齐 `mdm_unit` |
| `country_region`、`region`、`city` | 标准化行政区划 |
| `status` | 映射 ACTIVE/DISABLED 到平台字典 |
| `quality_status_limit` | 映射到质量状态字典 |

## 5. 需要保留兼容字段

- `legacy_wms_product_id`
- `legacy_wms_product_code`
- `product_code`
- `product_name`
- `legacy_wms_customer_id`
- `legacy_wms_customer_code`
- `legacy_wms_supplier_id`
- `legacy_wms_supplier_code`
- `legacy_wms_warehouse_id`
- `legacy_wms_warehouse_code`
- `legacy_wms_area_id`
- `legacy_wms_location_id`
- `sap_plant`
- `sap_storage_location`
- `owner_code`
- `owner_name`

## 6. 建议废弃或下沉字段

| 字段或对象 | 处理建议 |
| --- | --- |
| WMS 自建用户、角色、菜单、部门、岗位 | 迁入平台 IAM/权限中心，WMS 不继续维护 |
| `wms_mock_config` | 生产不迁移，保留测试 fixture |
| SN 实例状态 | 不迁 MDM，保留 WMS 交易模型 |
| 托盘/箱/SN 绑定关系 | 不迁 MDM，保留 WMS 作业结果 |
| 库存余额 | 不迁 MDM，保留 WMS 强一致交易表 |

## 7. 迁移后单据关联策略

WMS 单据迁移后应补充 MDM 主键字段：

- 入库表头：`supplier_id`、`customer_id`、`warehouse_id`。
- 入库明细：`material_id`、`unit_id`、`plant_id`、`sn_rule_id`、`batch_rule_id`。
- 出库表头：`customer_id`、`warehouse_id`、`target_warehouse_id`。
- 出库明细：`material_id`、`unit_id`。
- 库存：`material_id`、`warehouse_id`、`area_id`、`location_id`。

历史原 ID 不立即删除，通过 `mdm_legacy_wms_mapping` 查回。

## 8. 数据校验规则

- 同一租户内供应商编码不能重复。
- 同一租户内客户编码不能重复。
- 同一租户内物料编码不能重复。
- 同一租户同一仓库下库区编码不能重复。
- 同一租户同一仓库下库位编码不能重复。
- 不同租户之间允许相同物料编码、供应商编码、仓库编码。
- WMS 所有 `product_id` 必须能映射到 MDM `material_id`。
- WMS 所有 `warehouse_id` 必须能映射到 MDM `warehouse_id`。
- WMS 所有库存的 `location_id` 必须属于同一仓库。
- SN 管理物料的入库/出库 SN 数量必须与收货/发货数量一致。

