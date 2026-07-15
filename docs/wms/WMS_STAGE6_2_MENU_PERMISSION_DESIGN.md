# WMS Stage 6.2 Menu Permission Design

## Frontend Menu

The frontend WMS menu is defined in `frontend/src/config/menu.js` with:

- `moduleCode: WMS`
- `module: module-wms`
- `requiredRoles: TENANT_ADMIN, WAREHOUSE`
- frontend permission gate: `wms:view`

## Menu Entries

| Menu | Route |
| --- | --- |
| WMS Dashboard | `/wms/dashboard` |
| Warehouses | `/wms/warehouses/list` |
| Areas | `/wms/areas/list` |
| Locations | `/wms/locations/list` |
| Inbound Orders | `/wms/inbound-orders/list` |
| Receipts | `/wms/receipts/list` |
| Outbound Orders | `/wms/outbound-orders/list` |
| Pick Tasks | `/wms/pick-tasks/list` |
| Shipments | `/wms/shipments/list` |
| Inventory Balance | `/wms/inventories/list` |
| Inventory Transactions | `/wms/inventory-transactions/list` |
| Serial Numbers | `/wms/sns/list` |
| Stocktakes | `/wms/stocktakes/list` |
| Transfers | `/wms/transfers/list` |
| Mobile Operations | `/wms/mobile/operations` |

## SQL Permission Seed

`sql/mysql/wms/002_wms_stage6_2_menu_permission_seed.sql` reserves granular permission codes:

- `wms:view`
- `wms:master:view`
- `wms:inbound:view`
- `wms:outbound:view`
- `wms:inventory:view`
- `wms:stocktake:view`
- `wms:transfer:view`
- `wms:mobile:view`

## Tenant Authorization

- Tenant `T10001` is seeded as WMS enabled.
- Tenant `T10002` is seeded as WMS disabled.
- This matches the guard behavior used by the Stage 6.2 backend skeleton.

