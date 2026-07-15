# WMS API Inventory

Source branch: `release/wms-pc-v2.3`  
Evidence: `docs/API_CONTRACT.md`, `backend/src/main/java/com/company/wms/**Controller.java`, `mobile/src/api/**`

## 1. Key Finding

Original WMS APIs are mostly under generic `/api/**` paths. Current SaaS modules use module-scoped paths such as `/api/srm/**` and `/api/platform/**`. Formal WMS migration should standardize WMS APIs under:

```text
/api/wms/**
```

Original WMS also has local auth and menu APIs. Those should be replaced by platform auth, menu and module authorization.

## 2. Auth and Menu APIs

| Original API | Controller | Migration judgment |
|---|---|---|
| `POST /api/auth/login` | `AuthController` | Replace with platform auth/login contract |
| `GET /api/auth/me` | `AuthController` | Replace with platform current-user context |
| `GET /api/menus` | `AuthController` | Replace with platform menu/module permissions |

## 3. Master Data APIs

| Original API | Method | Migration target |
|---|---|---|
| `/api/products` | GET/POST | Replace with MDM material APIs or WMS read adapter |
| `/api/products/{id}` | PUT/DELETE | Replace with MDM material APIs |
| `/api/products/options` | GET | Provide MDM material option endpoint if missing |
| `/api/products/export-template` | GET | Later MDM import/export |
| `/api/products/import` | POST | Later MDM import/export |
| `/api/products/export` | GET | Later MDM import/export |
| `/api/customers` | GET/POST | Replace with MDM customer APIs |
| `/api/customers/{id}` | PUT/DELETE | Replace with MDM customer APIs |
| `/api/customers/options` | GET | Provide MDM customer option endpoint if missing |
| `/api/customers/export-template` | GET | Later MDM import/export |
| `/api/customers/import` | POST | Later MDM import/export |
| `/api/customers/export` | GET | Later MDM import/export |
| `/api/warehouses` | GET/POST | Replace/adapt to MDM warehouse |
| `/api/warehouses/{id}` | PUT/DELETE | Replace/adapt to MDM warehouse |
| `/api/locations` | GET/POST | Replace/adapt to MDM location |
| `/api/locations/{id}` | PUT/DELETE | Replace/adapt to MDM location |

## 4. Inventory APIs

| Original API | Method | Controller | Recommended SaaS API |
|---|---|---|---|
| `/api/inventory` | GET | `QueryController` | `GET /api/wms/inventory` |
| `/api/serial-numbers` | GET | `QueryController` | `GET /api/wms/serial-numbers` |
| `/api/inventory/count-orders` | GET/POST | `InventoryOperationController` | `/api/wms/inventory/count-orders` |
| `/api/inventory/count-orders/{id}` | GET | `InventoryOperationController` | `/api/wms/inventory/count-orders/{id}` |
| `/api/inventory/count-orders/{id}/generate-lines` | POST | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/count-orders/{id}/record` | POST | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/count-orders/{id}/confirm-difference` | POST | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/count-orders/{id}/adjust` | POST | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/count-orders/{id}/cancel` | POST | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/move-orders` | GET/POST | `InventoryOperationController` | `/api/wms/inventory/move-orders` |
| `/api/inventory/move-orders/{id}` | GET | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/move-orders/{id}/confirm` | POST | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/move-orders/{id}/cancel` | POST | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/move-orders/stock-candidates` | GET | `InventoryOperationController` | same under `/api/wms` |
| `/api/inventory/transactions` | GET | `InventoryOperationController` | `GET /api/wms/inventory/transactions` |

## 5. Inbound APIs

| Original API | Method | Recommended SaaS API | Notes |
|---|---|---|---|
| `/api/inbound-orders`, `/api/inbound/arrival-notices` | GET | `GET /api/wms/inbound-orders` | list |
| `/api/inbound-orders`, `/api/inbound/production-orders` | POST | `POST /api/wms/inbound-orders` | create |
| `/api/inbound-orders/{id}`, `/api/inbound/arrival-notices/{id}` | GET | `GET /api/wms/inbound-orders/{id}` | detail |
| `/api/inbound-orders/{id}` | PUT | `PUT /api/wms/inbound-orders/{id}` | update |
| `/api/inbound-orders/{id}/receive` | POST | `POST /api/wms/inbound-orders/{id}/receive` | receive |
| `/api/inbound-orders/{id}/cancel` | POST | `POST /api/wms/inbound-orders/{id}/cancel` | cancel |
| `/api/inbound-orders/{id}/receipts/{receiptId}/cancel` | POST | `POST /api/wms/inbound-orders/{id}/receipts/{receiptId}/cancel` | cancel receipt |
| `/api/inbound-orders/{id}/bind-package` | POST | `POST /api/wms/inbound-orders/{id}/bind-package` | package binding |
| `/api/inbound-orders/{orderId}/sn-collect-context` | GET | `GET /api/wms/inbound-orders/{orderId}/sn-collect-context` | legacy context |
| `/api/inbound-orders/{orderId}/lines/{lineId}/sn-collect-context` | GET | `GET /api/wms/inbound-orders/{orderId}/lines/{lineId}/sn-collect-context` | preferred |
| `/api/inbound-orders/{orderId}/lines/{lineId}/collected-sns` | GET | same under `/api/wms` | collected SNs |
| `/api/inbound-orders/{orderId}/lines/{lineId}/validate-sn-collection` | POST | same under `/api/wms` | validation |
| `/api/inbound-orders/{orderId}/lines/{lineId}/confirm-sn-collection` | POST | same under `/api/wms` | confirm |
| `/api/inbound-orders/{orderId}/lines/{lineId}/cancel-sn-collection` | POST | same under `/api/wms` | cancel |
| `/api/inbound/production-orders/{id}/putaway` | POST | defer | no active independent putaway scope |
| `/api/inbound-orders/{id}/sap-post`, `/api/inbound-orders/{id}/post-sap` | POST | `POST /api/wms/inbound-orders/{id}/sap-post` | normalize alias |
| `/api/inbound-orders/retry-sap` | POST | `POST /api/wms/inbound-orders/retry-sap` | standardize request/response |
| `/api/inbound-orders/import-template` | GET | later | file/import phase |
| `/api/inbound-orders/import` | POST | later | file/import phase |
| `/api/inbound-orders/export` | POST | later | file/export phase |
| `/api/inbound/sn-bindings` | GET | `GET /api/wms/inbound/sn-bindings` | list |
| `/api/inbound/sn-bindings/{id}` | DELETE | same under `/api/wms` | delete |
| `/api/inbound/sn-bindings/bulk-delete` | POST | same under `/api/wms` | bulk delete |
| `/api/inbound/sn-bindings/export` | GET | later | export |

## 6. Outbound APIs

| Original API | Method | Recommended SaaS API |
|---|---|---|
| `/api/outbound-orders` | GET/POST | `/api/wms/outbound-orders` |
| `/api/outbound-orders/{id}` | GET | `/api/wms/outbound-orders/{id}` |
| `/api/outbound/shipping-orders` | GET/POST mock | Normalize to `/api/wms/outbound-orders` |
| `/api/outbound/orders/{id}` | GET | Normalize to `/api/wms/outbound-orders/{id}` |
| `/api/outbound-orders/{id}/allocate-auto` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/allocate-manual` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/release-allocation` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/allocations/cancel` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/allocation-candidates` | GET | same under `/api/wms` |
| `/api/outbound-orders/{id}/allocations` | GET | same under `/api/wms` |
| `/api/outbound-orders/{id}/pick` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/pick-scan` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/picks/{pickId}/cancel` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/picks/cancel` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/picking-tasks` | POST | same under `/api/wms` |
| `/api/outbound/picking-tasks` | GET | `/api/wms/outbound/picking-tasks` |
| `/api/outbound/picking-tasks/{id}/scan` | POST | `/api/wms/outbound/picking-tasks/{id}/scan` |
| `/api/outbound/picking-tasks/{id}/exception` | POST | defer/re-evaluate |
| `/api/outbound-orders/{id}/pick-records` | GET | same under `/api/wms` |
| `/api/outbound-orders/{id}/picking-list` | GET | same under `/api/wms` |
| `/api/outbound-orders/{id}/ship` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/shipments/{shipmentId}/cancel` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/shipments/cancel` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/shipments` | GET | same under `/api/wms` |
| `/api/outbound-orders/{id}/post-sap` | POST | same under `/api/wms` |
| `/api/outbound-orders/retry-sap` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/cancel` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/close` | POST | same under `/api/wms` |
| `/api/outbound-orders/{id}/interface-logs` | GET | maybe `/api/wms/outbound-orders/{id}/integration-logs` |
| `/api/outbound-orders/{id}/status-flow` | GET | same under `/api/wms` |

## 7. Dashboard, Workbench, Reports and Logs

| Original API | Method | Migration judgment |
|---|---|---|
| `/api/dashboard/summary` | GET | `GET /api/wms/dashboard/summary` |
| `/api/dashboard/inventory-structure` | GET | `GET /api/wms/dashboard/inventory-structure` |
| `/api/dashboard/warehouse-map` | GET | `GET /api/wms/dashboard/warehouse-map` |
| `/api/dashboard/inout-trend` | GET | `GET /api/wms/dashboard/inout-trend` |
| `/api/dashboard/warehouse-operation(s)` | GET | normalize under `/api/wms/dashboard` |
| `/api/dashboard/safety-warnings` | GET | `GET /api/wms/dashboard/safety-warnings` |
| `/api/dashboard/aging-warnings` | GET | `GET /api/wms/dashboard/aging-warnings` |
| `/api/workbench`, `/api/workbench/summary` | GET | `GET /api/wms/workbench/summary` |
| `/api/workbench/inventory-query` | GET | maybe fold into inventory query |
| `/api/workbench/todo-list` | GET | `GET /api/wms/workbench/todos` |
| `/api/workbench/pending-inbound` | GET | `GET /api/wms/workbench/pending-inbound` |
| `/api/workbench/pending-outbound` | GET | `GET /api/wms/workbench/pending-outbound` |
| `/api/reports/{reportKey}` | GET | later report phase |
| `/api/reports/{reportKey}/export` | POST | later report phase |
| `/api/interface-logs` | GET | platform integration log or WMS detail log |
| `/api/interface-logs/{id}/retry` | POST | integrate with platform retry model |

## 8. Mock / External Simulation APIs

| Original API | Migration judgment |
|---|---|
| `/api/mock/mes/sn-push` | Preview/demo only |
| `/api/mock/sap/production-orders` | Preview/demo only |
| `/api/mock/fulfillment/outbound-orders` | Preview/demo only |
| `/api/mock/trace/outbound-sn` | Preview/demo only |
| `/api/mock/sap/material-documents` | Preview/demo only |
| `/api/mock/crm/customers` | Preview/demo only |
| `/api/mock-configs` | Preview/demo only |

## 9. API Migration Rules

- All formal WMS APIs should be tenant-scoped by token/header context, not by accepting frontend-supplied `tenant_id` as authority.
- All API paths should be under `/api/wms/**`.
- Keep list/detail response pagination compatible with platform `PageResult`.
- Keep response wrapper compatible with platform `ApiResult`.
- Remove duplicated local auth/menu/system APIs.
- Keep legacy aliases only as temporary compatibility routes if mobile/PC cutover requires them.
