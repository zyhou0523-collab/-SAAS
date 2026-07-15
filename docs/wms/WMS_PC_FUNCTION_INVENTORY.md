# WMS PC Function Inventory

Source branch: `release/wms-pc-v2.3`  
Source commit/tag: `3af85e1`, `WMS_PC_V2.3`  
Evidence: `docs/MODULES.md`, `docs/API_CONTRACT.md`, `frontend/src/router/index.ts`, `backend/src/main/java/com/company/wms/**`

## 1. PC Application Structure

| Layer | Evidence | Finding |
|---|---|---|
| Frontend framework | `frontend/package.json` | Vue 3, Vite, TypeScript, Element Plus, Pinia, Vue Router |
| Main layout | `frontend/src/layout/MainLayout.vue` | Independent WMS application shell |
| Router | `frontend/src/router/index.ts` | Static Vue Router tree with auth guard |
| Backend | `backend/pom.xml` | Spring Boot 3.3.5, Java 17, JDBC |
| Data access | `backend/src/main/java/com/company/wms/common/WmsRepository.java` | Raw SQL and map-based repository |

## 2. Function Inventory

| Function domain | PC route | Main frontend files | Main backend files | Migration judgment |
|---|---|---|---|---|
| Login/auth | `/login` | `views/login/Login.vue`, `stores/auth.ts` | `auth/AuthController.java` | Replace with platform auth |
| Dashboard | `/dashboard` | `views/dashboard/index.vue` | `dashboard/DashboardController.java` | Adapt as WMS dashboard |
| Workbench | `/dashboard/workbench` | `views/workbench/index.vue` | `workbench/WorkbenchController.java` | Adapt as WMS workbench |
| Product master data | `/masterdata/products` | `views/masterdata/ProductPage.vue` | `masterdata/MasterDataController.java` | Reuse MDM material/product instead |
| Customer master data | `/masterdata/customers` | `views/masterdata/CustomerPage.vue` | `masterdata/MasterDataController.java` | Reuse MDM customer instead |
| Warehouse management | `/warehouse/warehouses` | `views/warehouse/WarehousePage.vue` | `warehouse/WarehouseController.java` | Reuse MDM warehouse, keep WMS-specific attributes if needed |
| Location management | `/warehouse/locations` | `views/warehouse/LocationPage.vue` | `warehouse/WarehouseController.java` | Reuse MDM area/location |
| Inventory query | `/inventory/list` | `views/inventory/InventoryPage.vue` | `query/QueryController.java` | Adapt into tenant-scoped WMS inventory |
| SN query | `/inventory/sn` | `views/inventory/SnPage.vue` | `query/QueryController.java` | Adapt into tenant-scoped WMS SN trace |
| Inventory count | `/inventory/count` | `views/inventory/InventoryCountPage.vue` | `inventory/InventoryOperationController.java`, `InventoryOperationService.java` | Adapt after core inventory baseline |
| Inventory move | `/inventory/move` | `views/inventory/InventoryMovePage.vue` | `inventory/InventoryOperationController.java`, `InventoryOperationService.java` | Adapt after core inventory baseline |
| Inbound arrival notice list | `/inbound/arrival-notices` | `views/inbound/InboundOrderPage.vue` | `inbound/InboundController.java`, `InboundService.java` | Core migration scope |
| Inbound arrival notice detail | `/inbound/arrival-notices/:id` | `views/inbound/InboundOrderDetail.vue` | `inbound/InboundController.java`, `InboundService.java` | Core migration scope |
| Inbound SN binding list | `/inbound/sn-bindings` | `views/inbound/SnBindingPage.vue` | `query/QueryController.java`, `inbound/InboundController.java` | Core migration scope |
| Inbound SN collection dialog | component action | `views/inbound/components/SnCollectDialog.vue` | `InboundController.java` | Core migration scope; preserve line-level SN rules |
| Inbound receiving dialog | component action | `views/inbound/components/ReceiveConfirmDialog.vue` | `InboundController.java` | Core migration scope |
| Outbound shipping orders | `/outbound/shipping-orders` | `views/outbound/OutboundOrderPage.vue` | `outbound/ShippingOrderController.java`, `ShippingOrderService.java` | Core migration scope |
| Outbound allocation/pick/ship actions | within shipping order page | `views/outbound/OutboundOrderPage.vue` | `ShippingOrderController.java`, `OutboundController.java` | Adapt with strict status validation |
| Code print | `/outbound/code-print` | `views/outbound/CodePrintPage.vue` | no dedicated controller found | Re-evaluate; likely later phase |
| Reports | `/reports/*` | `views/reports/*.vue` | `report/ReportController.java` | Rebuild later through platform report |
| Interface logs | `/interface/logs` | `views/interfacecenter/InterfaceLogPage.vue` | `query/QueryController.java`, `WmsRepository.interfaceLog()` | Adapt to platform integration log |
| System users/roles/menus/etc. | `/system/*` | `views/system/SystemAdminPage.vue`, `views/system/UserPage.vue` | `system/SystemManagementController.java` | Do not migrate as WMS-owned capability |

## 3. Inbound Capabilities

Evidence: `InboundController.java`, `InboundService.java`, `InboundOrderPage.vue`, `InboundOrderDetail.vue`, `SnCollectDialog.vue`, `ReceiveConfirmDialog.vue`.

Implemented capabilities:

- Arrival notice / inbound order list and detail
- Create and update inbound order
- Receive inbound order
- Cancel inbound order
- Cancel receipt
- Bind package
- SN collection context by order and line
- Collected SN list
- Validate SN collection
- Confirm SN collection
- Cancel SN collection
- Putaway endpoint exists in backend, but current PC documentation says no active independent putaway menu
- SAP post and retry
- Import template, import, export
- SN binding export, delete and bulk delete

Migration notes:

- Preserve line-level SN collection. Do not allow order-level SN collection without `lineId`.
- Treat putaway carefully. Current PC scope says receiving selects target location and no separate active putaway menu.
- Inbound source from SRM should be integrated through delivery notice event/adaptor.

## 4. Outbound Capabilities

Evidence: `ShippingOrderController.java`, `OutboundController.java`, `OutboundService.java`, `ShippingOrderService.java`, `OutboundOrderPage.vue`.

Implemented capabilities:

- Shipping order list and detail
- Create outbound order
- Auto allocation
- Manual allocation
- Release/cancel allocation
- Allocation candidates and allocations
- Pick and pick-scan
- Cancel single/batch picking
- Create picking tasks
- Pick records and picking list
- Ship
- Cancel single/batch shipment
- SAP post and retry
- Cancel and close outbound order
- Interface logs and status flow
- Legacy/outbound compatibility endpoints also exist

Migration notes:

- Inventory deduction should happen at shipment confirmation, not allocation.
- Demo-only failure flags should not be exposed in production SaaS APIs.
- Status and button permission matrix should be retained as business rules but reimplemented under platform permission model.

## 5. Inventory Capabilities

Evidence: `InventoryOperationController.java`, `InventoryOperationService.java`, `QueryController.java`, `InventoryPage.vue`, `SnPage.vue`, `InventoryCountPage.vue`, `InventoryMovePage.vue`.

Implemented capabilities:

- Inventory list query
- Serial number query
- Count order list/detail/create
- Generate count lines
- Record count result
- Confirm count difference
- Adjust count
- Cancel count
- Move order list/detail/create
- Confirm move
- Cancel move
- Stock candidates
- Inventory transactions

Migration notes:

- Inventory query and SN query can be early read-only APIs.
- Count/move are write-heavy and should be migrated after tenant-safe inventory base tables are validated.

## 6. Master Data and System Capabilities

Master data in original WMS:

- Products
- Customers
- Suppliers in SQL schema
- Warehouses
- Areas
- Locations

System capabilities in original WMS:

- Users
- Roles
- Menus
- Departments
- Posts
- Dictionaries
- Config
- Notices
- Operation/login/interface logs
- Field config
- Data scope
- Role/user warehouse and owner scope

Migration judgment:

- Product/customer/supplier/warehouse/area/location should map to platform MDM, not remain WMS-owned master data.
- System capabilities should be replaced by platform auth/permission/menu/module and not migrated into `module-wms`.
