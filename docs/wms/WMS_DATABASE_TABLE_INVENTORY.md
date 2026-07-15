# WMS Database Table Inventory

Source branch: `release/wms-pc-v2.3`  
Evidence: `.codex/wms-pc-v2.3-shallow/sql/01_schema.sql`, `.codex/wms-pc-v2.3-shallow/database/schema.sql`  
Current platform comparison: `backend/sql/mysql/001_schema.sql`, `backend/sql/platform-mdm-schema.sql`, `sql/mysql/srm/001_srm_schema.sql`

## 1. Key Finding

Original WMS schema is standalone and contains:

- `sys_*` tables for local system management
- `md_*` tables for local master data
- `wms_*` tables for warehouse execution
- `outbound_shipment_*` tables without `wms_` prefix

No `tenant_id` field was found in original WMS schema or WMS backend source during code search. Current SaaS platform and SRM use `tenant_id` heavily in tables, demo data and mapper SQL.

## 2. Original WMS System Tables

These should not be migrated as WMS-owned tables because the platform already owns user, role, menu, tenant, permission and logs.

| Table | Purpose in original WMS | SaaS migration judgment |
|---|---|---|
| `sys_dept` | Department | Replace with platform organization |
| `sys_post` | Post/job | Replace with platform or defer |
| `sys_role` | Role | Replace with platform role |
| `sys_user` | User | Replace with platform user |
| `sys_menu` | Menu | Replace with platform menu |
| `sys_user_role` | User-role relation | Replace with platform user-role |
| `sys_role_menu` | Role-menu relation | Replace with platform role-menu |
| `sys_dict_type` | Dictionary type | Replace with platform dictionary |
| `sys_dict_data` | Dictionary data | Replace with platform dictionary |
| `sys_config` | System config | Replace with platform config |
| `sys_notice` | Notice | Replace with platform message/notice |
| `sys_login_log` | Login log | Replace with platform login log |
| `sys_field_config` | Field configuration | Re-evaluate later |
| `sys_data_scope` | Data scope | Replace with platform data scope |
| `sys_role_warehouse` | Role warehouse scope | Adapt to platform role data scope |
| `sys_role_owner` | Role owner scope | Adapt to platform role data scope |
| `sys_user_warehouse` | User warehouse scope | Adapt to platform data scope |
| `sys_user_owner` | User owner scope | Adapt to platform data scope |

## 3. Original WMS Master Data Tables

| Table | Purpose in original WMS | Current SaaS equivalent | Migration judgment |
|---|---|---|---|
| `md_product` | Product/material master | `mdm_material` | Map and reuse MDM |
| `md_customer` | Customer master | `mdm_customer` | Map and reuse MDM |
| `md_supplier` | Supplier master | `mdm_supplier` | Map and reuse MDM |
| `wms_warehouse` | Warehouse master | `mdm_warehouse` | Prefer MDM; keep WMS extension only if operational fields are missing |
| `wms_area` | Warehouse area | `mdm_warehouse_area` or `mdm_zone` | Normalize naming and reuse MDM |
| `wms_location` | Warehouse location | `mdm_warehouse_location` or `mdm_location` | Normalize naming and reuse MDM |

## 4. Original WMS Business Tables

These are the main candidates for `module-wms` migration, after tenant and schema adaptation.

| Table | Purpose | Migration action |
|---|---|---|
| `wms_inventory` | Stock balance by warehouse/location/product/batch/status | Keep as WMS core table; add `tenant_id`, MDM references and indexes |
| `wms_serial_number` | SN trace and status | Keep as WMS core table; add `tenant_id`, MDM references, unique `(tenant_id, sn_code)` |
| `wms_package_binding` | SN, box and pallet binding | Keep; add tenant and line references |
| `wms_inbound_order` | Inbound/arrival notice header | Keep; add tenant, source module/system fields, SRM delivery reference |
| `wms_inbound_order_detail` | Inbound line details | Keep; add tenant and MDM material references |
| `wms_inbound_receipt` | Inbound receipt header | Keep; add tenant |
| `wms_inbound_receipt_line` | Inbound receipt lines | Keep; add tenant |
| `wms_inbound_receipt_sn` | Inbound receipt SN records | Keep; add tenant |
| `wms_outbound_order` | Outbound/shipping order header | Keep; add tenant and source fields |
| `wms_outbound_order_detail` | Outbound line details | Keep; add tenant |
| `wms_inventory_allocation` | Allocation records | Keep; add tenant and strict stock/SN references |
| `wms_picking_task` | Picking task | Keep; add tenant |
| `wms_picking_record` | Picking records | Keep; add tenant |
| `wms_outbound_review_record` | Outbound review record | Re-evaluate; PC/mobile scope says review is not an active independent flow |
| `wms_shipment_record` | Shipment records | Keep; add tenant |
| `outbound_shipment_line` | Shipment lines | Rename or normalize to `wms_outbound_shipment_line` |
| `outbound_shipment_sn` | Shipment SN records | Rename or normalize to `wms_outbound_shipment_sn` |
| `wms_inventory_transaction` | Inventory ledger | Keep; add tenant and source references |
| `wms_inventory_count_order` | Count order header | Keep for later phase |
| `wms_inventory_count_line` | Count lines | Keep for later phase |
| `wms_inventory_count_adjustment` | Count adjustment | Keep for later phase |
| `wms_inventory_move_order` | Move order header | Keep for later phase |
| `wms_inventory_move_line` | Move lines | Keep for later phase |
| `wms_outbound_exception` | Outbound exception | Re-evaluate; no independent exception center in mobile scope |
| `wms_outbound_status_history` | Outbound status history | Keep or fold into WMS operation log |
| `wms_interface_log` | WMS interface log | Adapt to platform integration log |
| `wms_mock_config` | Mock configuration | Do not migrate to production; preview-only if needed |
| `wms_operation_log` | WMS operation log | Adapt to platform operation log or retain as WMS detail log with tenant |

## 5. Required SaaS Schema Adaptation

Mandatory fields for migrated `wms_*` business tables:

- `tenant_id VARCHAR(64) NOT NULL`
- Create/update fields aligned with platform/SRM convention
- Logical deletion flag if table is mutable and list queries need soft delete
- Source references such as `source_module`, `source_system`, `source_business_id`, `source_business_no` where cross-module links exist
- MDM references for material, customer, supplier, warehouse, area and location

Mandatory indexes:

- Every business list table needs tenant-leading indexes.
- Business document number uniqueness should be tenant-scoped, for example `(tenant_id, order_no, del_flag)`.
- Detail and child tables should index `(tenant_id, header_id)`.
- Inventory/SN should have strict tenant-leading uniqueness and trace indexes.

## 6. MDM Mapping Draft

| Original WMS field/table | Platform target | Notes |
|---|---|---|
| `md_product` | `mdm_material` | Preserve product/material code, name, spec, unit, SN-managed flag |
| `md_customer` | `mdm_customer` | Preserve customer code/name and VMI ownership attributes if used |
| `md_supplier` | `mdm_supplier` | SRM already joins supplier profile to `mdm_supplier` |
| `wms_warehouse` | `mdm_warehouse` | WMS operational attributes can be extension fields if not in MDM |
| `wms_area` | `mdm_warehouse_area` | Naming must be normalized with current platform |
| `wms_location` | `mdm_warehouse_location` | Preserve capacity/frozen/status if present |

## 7. Database Migration Recommendation

Do not import original SQL directly.

Recommended sequence:

1. Create a new SaaS WMS migration SQL under a future migration directory.
2. Define only tenant-scoped WMS operational tables first.
3. Map master data to MDM, do not recreate `md_*`.
4. Do not recreate WMS `sys_*`.
5. Add compatibility mapping table only if legacy IDs must be retained.
6. Seed demo data for at least two tenants to verify isolation.
