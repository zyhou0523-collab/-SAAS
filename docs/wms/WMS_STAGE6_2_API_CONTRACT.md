# WMS Stage 6.2 API Contract

## Common Contract

- Base path: `/api/wms`
- Response wrapper: `ApiResult<T>`
- Page wrapper: `PageResult<T>`
- Tenant header: `X-Tenant-Id`
- Super admin header: `X-Platform-Super-Admin`

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/wms/dashboard/summary` | WMS dashboard contract summary |
| `GET` | `/api/wms/module-license/current` | Current tenant WMS module grant contract |
| `GET` | `/api/wms/module-license/features` | WMS feature permission contract |
| `GET` | `/api/wms/{resource}` | Generic WMS resource list contract |
| `GET` | `/api/wms/{resource}/{id}` | Generic WMS resource detail contract |
| `POST` | `/api/wms/{resource}/{id}/{action}` | Reserved resource action contract |
| `POST` | `/api/wms/{resource}/{action}` | Reserved resource batch/action contract |
| `GET` | `/api/wms/mobile/tasks` | Reserved mobile task list contract |
| `POST` | `/api/wms/mobile/scan-receive` | Reserved mobile scan receive contract |
| `POST` | `/api/wms/mobile/scan-pick` | Reserved mobile scan pick contract |
| `POST` | `/api/wms/mobile/scan-ship` | Reserved mobile scan ship contract |

## Resource Names

Current frontend and SQL contracts reserve:

- `warehouses`
- `areas`
- `locations`
- `inbound-orders`
- `receipts`
- `outbound-orders`
- `pick-tasks`
- `shipments`
- `inventories`
- `inventory-transactions`
- `sns`
- `stocktakes`
- `transfers`

## Stage Boundary

Stage 6.2 endpoints return contract-level placeholder data and do not create, allocate, pick, receive, ship, freeze, unfreeze or post inventory.

