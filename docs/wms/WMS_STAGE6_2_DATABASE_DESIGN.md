# WMS Stage 6.2 Database Design

## Script Files

- `sql/mysql/wms/001_wms_stage6_2_schema.sql`
- `sql/mysql/wms/002_wms_stage6_2_menu_permission_seed.sql`

## Design Rules

- All WMS business tables use the `wms_` prefix.
- All WMS business tables include `tenant_id`.
- Tables include audit fields such as `created_by`, `created_time`, `updated_by`, `updated_time`.
- Tables include `del_flag` for soft-delete compatibility.
- Tenant and business-key indexes are reserved for later query optimization.

## Table Inventory

| Table | Purpose |
| --- | --- |
| `wms_warehouse` | WMS warehouse extension and MDM warehouse mapping |
| `wms_area` | WMS area extension and MDM area mapping |
| `wms_location` | WMS location extension and MDM location mapping |
| `wms_inbound_order` | Inbound order header, including SRM source reference |
| `wms_inbound_order_line` | Inbound order line |
| `wms_receipt` | Receipt header |
| `wms_receipt_line` | Receipt line |
| `wms_outbound_order` | Outbound order header |
| `wms_outbound_order_line` | Outbound order line |
| `wms_allocation` | Allocation reservation |
| `wms_pick_task` | Pick task header |
| `wms_pick_task_line` | Pick task line |
| `wms_shipment` | Shipment header |
| `wms_shipment_line` | Shipment line |
| `wms_inventory` | Inventory balance |
| `wms_inventory_transaction` | Inventory ledger |
| `wms_sn` | Serial number lifecycle |
| `wms_stocktake` | Stocktake header |
| `wms_stocktake_line` | Stocktake line |
| `wms_transfer` | Transfer header |
| `wms_transfer_line` | Transfer line |

## Notes for Stage 6.3

- Confirm whether MDM warehouse/area/location tables should be the source of truth or whether WMS extension tables own operational attributes.
- Add foreign keys only after data migration order is finalized.
- Add Flyway migration naming after the platform migration sequence is confirmed.

