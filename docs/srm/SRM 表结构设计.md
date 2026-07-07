# SRM 表结构设计

制定日期：2026-07-07

## 设计原则

- SRM 表统一使用 `srm_*` 前缀。
- 所有 SRM 表必须包含 `tenant_id`。
- 稳定主数据不在 SRM 重复维护，统一引用 MDM。
- 业务单号按租户内唯一设计。
- 供应商门户数据必须支持 `supplier_id` 隔离。
- 所有关键单据保留状态、审批状态、来源系统和外部单号预留字段。
- 文件、消息、日志通过平台公共能力接入，不复制平台表。

## 公共字段

所有 SRM 表建议包含：

```sql
tenant_id VARCHAR(64) NOT NULL,
create_by VARCHAR(64) NULL,
create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
update_by VARCHAR(64) NULL,
update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
del_flag CHAR(1) NOT NULL DEFAULT '0',
remark VARCHAR(500) NULL
```

租户内唯一约束示例：

```sql
UNIQUE KEY uk_srm_xxx_no (tenant_id, document_no, del_flag)
```

## 表清单

| 表名 | 用途 | 关键字段 | MDM 引用 | WMS 预留 |
| --- | --- | --- | --- | --- |
| `srm_supplier_profile` | SRM 供应商协同扩展档案 | `supplier_profile_id`、`supplier_id`、`supplier_code`、`supplier_level`、`cooperation_status`、`portal_enabled` | `mdm_supplier.supplier_id` | 无 |
| `srm_supplier_qualification` | 供应商资质证照 | `qualification_id`、`supplier_id`、`qualification_type`、`certificate_no`、`valid_from`、`valid_to`、`file_id`、`status` | `mdm_supplier`、平台文件 | 无 |
| `srm_supplier_contact` | 供应商联系人 | `contact_id`、`supplier_id`、`contact_name`、`phone`、`email`、`default_flag` | `mdm_supplier` | 无 |
| `srm_supplier_user` | 平台用户与供应商绑定 | `id`、`supplier_id`、`user_id`、`bind_status`、`portal_role` | `mdm_supplier`、平台用户 | 无 |
| `srm_supplier_admission_record` | 供应商准入记录 | `admission_id`、`admission_no`、`supplier_id`、`admission_status`、`apply_user_id`、`approve_user_id` | `mdm_supplier`、平台用户 | 无 |
| `srm_inquiry` | 询价单头 | `inquiry_id`、`inquiry_no`、`title`、`buyer_id`、`inquiry_status`、`quote_deadline`、`currency` | 平台用户 | 无 |
| `srm_inquiry_line` | 询价明细 | `line_id`、`inquiry_id`、`material_id`、`material_code`、`quantity`、`unit_code`、`required_date` | `mdm_material`、`mdm_unit` | 无 |
| `srm_inquiry_supplier` | 询价邀请供应商 | `id`、`inquiry_id`、`supplier_id`、`invite_status`、`quote_status` | `mdm_supplier` | 无 |
| `srm_quotation` | 报价单头 | `quotation_id`、`quotation_no`、`inquiry_id`、`supplier_id`、`quote_status`、`total_amount`、`currency` | `mdm_supplier` | 无 |
| `srm_quotation_line` | 报价明细 | `line_id`、`quotation_id`、`inquiry_line_id`、`material_id`、`quote_price`、`tax_rate`、`delivery_days` | `mdm_material`、`mdm_unit` | 无 |
| `srm_price_compare` | 比价记录 | `compare_id`、`inquiry_id`、`recommended_supplier_id`、`compare_status`、`decision_reason` | `mdm_supplier` | 无 |
| `srm_purchase_order` | 采购订单头 | `po_id`、`po_no`、`supplier_id`、`buyer_id`、`po_status`、`confirm_status`、`source_system`、`external_po_no` | `mdm_supplier`、平台用户 | ERP/SAP 来源字段 |
| `srm_purchase_order_line` | 采购订单明细 | `line_id`、`po_id`、`material_id`、`material_code`、`quantity`、`confirmed_quantity`、`delivery_date` | `mdm_material`、`mdm_unit` | WMS 收货依据 |
| `srm_order_confirm` | 供应商订单确认 | `confirm_id`、`po_id`、`supplier_id`、`confirm_status`、`confirm_time`、`reject_reason` | `mdm_supplier` | 无 |
| `srm_order_change_record` | 采购订单变更记录 | `change_id`、`po_id`、`change_type`、`before_value`、`after_value`、`change_reason` | 采购订单引用 | 无 |
| `srm_delivery_notice` | 供应商送货单头 | `delivery_id`、`delivery_no`、`supplier_id`、`po_id`、`delivery_status`、`expected_arrival_time`、`wms_sync_status` | `mdm_supplier` | 同步 WMS 入库/收货 |
| `srm_delivery_notice_line` | 供应商送货单明细 | `line_id`、`delivery_id`、`po_line_id`、`material_id`、`delivery_quantity`、`batch_no`、`sn_required` | `mdm_material`、`mdm_unit` | WMS 收货明细 |
| `srm_delivery_wms_sync_log` | 送货单 WMS 同步日志 | `sync_id`、`delivery_id`、`sync_direction`、`sync_status`、`request_body`、`response_body`、`error_msg` | 送货单引用 | WMS 接口记录 |
| `srm_receipt_result` | 收货结果头 | `receipt_id`、`receipt_no`、`delivery_id`、`supplier_id`、`receipt_status`、`wms_receipt_no` | `mdm_supplier` | WMS 回传收货单 |
| `srm_receipt_result_line` | 收货结果明细 | `line_id`、`receipt_id`、`material_id`、`received_quantity`、`rejected_quantity`、`exception_reason` | `mdm_material`、`mdm_unit` | WMS 明细回传 |
| `srm_reconciliation` | 对账单头 | `reconciliation_id`、`reconciliation_no`、`supplier_id`、`period_start`、`period_end`、`total_amount`、`reconciliation_status` | `mdm_supplier` | 以收货结果为依据 |
| `srm_reconciliation_line` | 对账单明细 | `line_id`、`reconciliation_id`、`receipt_line_id`、`material_id`、`settle_quantity`、`settle_amount` | `mdm_material` | WMS 收货结果引用 |
| `srm_invoice` | 发票登记 | `invoice_id`、`invoice_no`、`reconciliation_id`、`supplier_id`、`invoice_amount`、`tax_amount`、`invoice_status`、`file_id` | `mdm_supplier`、平台文件 | 无 |

## 关键表说明

### `srm_supplier_profile`

SRM 供应商协同扩展表，不替代 `mdm_supplier`。供应商名称、编码、联系人基础信息以 MDM 为准，SRM 扩展供应商等级、协同状态、门户开通状态、默认付款条件等。

建议索引：

```sql
UNIQUE KEY uk_srm_supplier_profile (tenant_id, supplier_id, del_flag)
KEY idx_srm_supplier_profile_code (tenant_id, supplier_code)
```

### `srm_supplier_user`

用于供应商门户隔离。一个平台用户可绑定一个或多个供应商，供应商用户登录后只能访问绑定 supplier_id 范围内的数据。

建议索引：

```sql
UNIQUE KEY uk_srm_supplier_user (tenant_id, supplier_id, user_id, del_flag)
KEY idx_srm_supplier_user_user (tenant_id, user_id, bind_status)
```

### `srm_inquiry` 与 `srm_quotation`

询价单由采购员发起，邀请供应商后生成供应商报价入口。报价单由供应商提交或采购代录。报价价格、税率、交期、付款条件用于价格对比。

询价单号建议按 `RFQ{yyyyMMdd}{seq}`，报价单号建议按 `QT{yyyyMMdd}{seq}`。

### `srm_purchase_order`

采购订单可来自 ERP/SAP，也可由平台后续生成。V1.0 设计保留 `source_system`、`external_po_no`、`external_sync_status` 字段，支持后续集成。

采购订单号建议按 `PO{yyyyMMdd}{seq}` 或沿用外部订单号并建立租户内唯一约束。

### `srm_delivery_notice`

供应商送货单由供应商门户创建，引用采购订单和订单明细。提交后可同步 WMS，WMS 返回入库或收货任务编号。

送货单号建议按 `ASN{yyyyMMdd}{seq}`。

### `srm_receipt_result`

收货结果可由 WMS 回传，也可在 Preview Mode 中 mock。它是对账的核心依据，必须保留送货单、WMS 收货单、实收数量、拒收数量和异常原因。

### `srm_reconciliation` 与 `srm_invoice`

对账单以收货结果为基础生成，发票登记引用对账单。财务人员和供应商用户共同参与确认。

对账单号建议按 `REC{yyyyMMdd}{seq}`。

## 与 MDM 的引用关系

SRM 使用 MDM：

- 供应商：`mdm_supplier`
- 物料/产品：`mdm_material`
- 单位：`mdm_unit`
- 工厂：`mdm_factory` 或现有 `mdm_plant`
- 仓库：`mdm_warehouse`
- 库区/库位：`mdm_zone`、`mdm_location` 或现有仓储 MDM 命名

所有引用必须校验相同 `tenant_id`。

## 与 WMS 的预留关系

SRM 不直接操作库存。送货单同步到 WMS 后，由 WMS 生成入库或收货任务，WMS 回传收货结果。预留字段包括：

- `wms_sync_status`
- `wms_sync_time`
- `wms_receipt_no`
- `external_system`
- `external_document_no`
- `request_body`
- `response_body`

## 后续 SQL 落地建议

下一轮如进入 SRM 预览版一期，可生成：

```text
backend/sql/srm/001_schema.sql
backend/sql/srm/002_init_data.sql
backend/sql/srm/003_demo_data.sql
backend/sql/srm/migration/V20260707xxxx__srm_v1_baseline.sql
backend/sql/srm/rollback/R20260707xxxx__srm_v1_baseline_rollback.sql
```
