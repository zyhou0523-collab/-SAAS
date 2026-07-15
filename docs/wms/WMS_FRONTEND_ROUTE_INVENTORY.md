# WMS Frontend Route Inventory

Sources:

- WMS PC: `.codex/wms-pc-v2.3-shallow/frontend/src/router/index.ts`
- WMS mobile: `.codex/wms-mobile-v2.1-shallow/mobile/src/router/index.ts`
- Current SaaS platform: `frontend/src/config/menu.js`, `frontend/src/config/routes.js`

## 1. Current SaaS Platform WMS Menu Baseline

The current SaaS platform already has WMS menu placeholders in `frontend/src/config/menu.js`:

| Platform route | Module | Permission | Current status |
|---|---|---|---|
| `/wms/workbench` | `module-wms` | `wms:view` | Placeholder |
| `/wms/inventory` | `module-wms` | `wms:view` | Placeholder |
| `/wms/movements` | `module-wms` | `wms:view` | Placeholder |
| `/wms/integration/srm-delivery` | `module-wms` | `wms:view` | Placeholder |

These placeholders are useful, but they cover only a small subset of original WMS PC routes.

## 2. WMS PC Routes

| Original route | Component | Function | SaaS route recommendation |
|---|---|---|---|
| `/login` | `views/login/Login.vue` | Login | Remove; use platform login |
| `/dashboard` | `views/dashboard/index.vue` | WMS dashboard | `/wms/dashboard` |
| `/dashboard/workbench` | `views/workbench/index.vue` | WMS workbench | `/wms/workbench` |
| `/masterdata/products` | `views/masterdata/ProductPage.vue` | Product master | `/mdm/materials` or MDM option dialog |
| `/masterdata/customers` | `views/masterdata/CustomerPage.vue` | Customer master | `/mdm/customers` |
| `/warehouse/warehouses` | `views/warehouse/WarehousePage.vue` | Warehouse master | `/mdm/warehouses` or `/wms/settings/warehouses` if extension needed |
| `/warehouse/locations` | `views/warehouse/LocationPage.vue` | Location master | `/mdm/locations` |
| `/inventory/list` | `views/inventory/InventoryPage.vue` | Inventory query | `/wms/inventory/list` |
| `/inventory/sn` | `views/inventory/SnPage.vue` | SN query | `/wms/inventory/serial-numbers` |
| `/inventory/count` | `views/inventory/InventoryCountPage.vue` | Inventory count | `/wms/inventory/count-orders` |
| `/inventory/move` | `views/inventory/InventoryMovePage.vue` | Inventory move | `/wms/inventory/move-orders` |
| `/inbound/arrival-notices` | `views/inbound/InboundOrderPage.vue` | Inbound arrival notices | `/wms/inbound/arrival-notices/list` |
| `/inbound/arrival-notices/:id` | `views/inbound/InboundOrderDetail.vue` | Inbound detail | `/wms/inbound/arrival-notices/detail/:id` |
| `/inbound/sn-bindings` | `views/inbound/SnBindingPage.vue` | SN binding | `/wms/inbound/sn-bindings/list` |
| `/outbound/shipping-orders` | `views/outbound/OutboundOrderPage.vue` | Shipping orders | `/wms/outbound/shipping-orders/list` |
| `/outbound/code-print` | `views/outbound/CodePrintPage.vue` | Code print | Later phase, `/wms/tools/code-print` |
| `/reports/inout-stock` | `views/reports/InoutStockReport.vue` | In/out stock report | Later report phase |
| `/reports/inbound-daily` | `views/reports/InboundDailyReport.vue` | Inbound daily report | Later report phase |
| `/reports/outbound-daily` | `views/reports/OutboundDailyReport.vue` | Outbound daily report | Later report phase |
| `/reports/standard-aging` | `views/reports/StandardAgingReport.vue` | Standard aging | Later report phase |
| `/reports/segment-aging` | `views/reports/SegmentAgingReport.vue` | Segment aging | Later report phase |
| `/reports/outbound-sn` | `views/reports/OutboundSnReport.vue` | Outbound SN report | Later report phase |
| `/reports/inbound-sn` | `views/reports/InboundSnReport.vue` | Inbound SN report | Later report phase |
| `/interface/logs` | `views/interfacecenter/InterfaceLogPage.vue` | Interface logs | `/wms/integration/logs` or platform `/integration/logs` filtered by WMS |
| `/system/users` and other `/system/*` | `views/system/SystemAdminPage.vue` | System management | Do not migrate; use platform settings |

Original PC router also contains redirects for legacy routes such as `/inbound/orders`, `/inbound/production`, `/outbound/orders`, `/outbound/sales`, `/outbound/transfers`, `/outbound/picking`, `/outbound/review`, `/outbound/shipping`. These should not become primary SaaS routes; keep compatibility only if needed during cutover.

## 3. WMS Mobile Routes

| Mobile route | Component | Function | SaaS mobile recommendation |
|---|---|---|---|
| `/login` | `views/login/index.vue` | Mobile login | Use platform login/token |
| `/home` | `views/home/index.vue` | Mobile home | Keep as mobile app home |
| `/inbound` | `views/inbound/index.vue` | Inbound list | Keep |
| `/inbound/:id` | `views/inbound/detail.vue` | Inbound detail | Keep |
| `/inbound/:orderId/sn-collect/:lineId` | `views/inbound/SnCollectPage.vue` | SN collection | Keep |
| `/inbound/:orderId/receive` | `views/inbound/ReceivePage.vue` | Receive by order | Keep |
| `/inbound/:orderId/receive/:lineId` | `views/inbound/ReceivePage.vue` | Receive by line | Keep |
| `/outbound` | `views/outbound/index.vue` | Outbound list | Keep |
| `/outbound/:id` | `views/outbound/detail.vue` | Outbound detail | Keep |
| `/outbound/:orderId/allocation` | `views/outbound/AllocationPage.vue` | Allocation | Keep |
| `/outbound/:orderId/pick` | `views/outbound/PickPage.vue` | Picking | Keep |
| `/outbound/:orderId/pick/:lineId` | `views/outbound/PickPage.vue` | Line picking | Keep |
| `/outbound/:orderId/ship` | `views/outbound/ShipPage.vue` | Shipment | Keep |
| `/outbound/:orderId/ship/:lineId` | `views/outbound/ShipPage.vue` | Line shipment | Keep |
| `/inventory` | `views/inventory/index.vue` | Inventory query | Keep |
| `/inventory/cycle-count` | `views/inventory/CycleCountPage.vue` | Cycle count | Later phase |
| `/inventory/move` | `views/inventory/MovePage.vue` | Move | Later phase |
| `/profile` | `views/profile/index.vue` | Profile | Adapt to platform user context |

## 4. Recommended SaaS PC Menu Expansion

Suggested WMS menu under current SaaS menu model:

| Group | Route | Permission |
|---|---|---|
| WMS workbench | `/wms/dashboard`, `/wms/workbench` | `wms:view` |
| Inbound | `/wms/inbound/arrival-notices/list`, detail/create/edit hidden routes, `/wms/inbound/sn-bindings/list` | `wms:inbound:view` |
| Inventory | `/wms/inventory/list`, `/wms/inventory/serial-numbers`, `/wms/inventory/transactions` | `wms:inventory:view` |
| Inventory operations | `/wms/inventory/count-orders`, `/wms/inventory/move-orders` | `wms:inventory:operate` |
| Outbound | `/wms/outbound/shipping-orders/list`, detail hidden routes | `wms:outbound:view` |
| Integration | `/wms/integration/logs`, `/wms/integration/srm-delivery` | `wms:integration:view` |
| Reports | `/wms/reports/*` | `wms:report:view` |
| Settings | only WMS-specific settings not covered by MDM/platform | `wms:settings:view` |

## 5. Frontend Migration Options

Option A: Rewrite WMS PC screens into the current native platform frontend.

- Pros: best consistency with current platform shell and route/menu model.
- Cons: largest page rewrite effort.
- Recommended for dashboard, workbench, list/detail shells and early formal SaaS release.

Option B: Embed original Vue WMS PC as a micro-app/sub-app.

- Pros: faster UI reuse.
- Cons: current frontend is not Vue-based, auth/menu/module wiring and style consistency are harder.
- Recommended only as temporary preview or if schedule is more important than UI consistency.

Option C: Keep WMS PC as separate application behind platform SSO.

- Pros: least migration effort.
- Cons: weak SaaS integration, duplicated shell and permissions.
- Not recommended for formal module integration.

Mobile recommendation:

- Keep as separate mobile H5/PDA app.
- Share platform token and tenant context.
- Replace API base paths and permission checks.
- Do not force mobile routes into PC shell.
