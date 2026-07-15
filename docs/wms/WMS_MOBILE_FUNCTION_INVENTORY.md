# WMS Mobile Function Inventory

Source branch: `release/wms-mobile-v2.1`  
Source commit/tag: `a0fe613`, `Vmobile-v2.1`  
Evidence: `mobile/package.json`, `mobile/src/router/index.ts`, `mobile/src/api/**`, `docs/WMS_MOBILE_SCOPE_CALIBRATION.md`, `docs/mobile-mock-service-interface-mapping.md`

## 1. Mobile Application Structure

| Layer | Evidence | Finding |
|---|---|---|
| Framework | `mobile/package.json` | Vue 3, Vite, TypeScript, Vant, Pinia, Vue Router |
| Entry | `mobile/src/main.ts`, `mobile/src/App.vue` | Independent H5/PDA app |
| Router | `mobile/src/router/index.ts` | Static mobile route tree with auth and menu guard |
| Request layer | `mobile/src/api/request.ts` | Central request wrapper with mock/real switch |
| Mock layer | `mobile/src/api/mock.ts` | Covers auth, inbound, outbound, inventory scenarios |

## 2. Route Inventory

| Mobile route | Component | Menu key | Function |
|---|---|---|---|
| `/login` | `views/login/index.vue` | public | Login |
| `/home` | `views/home/index.vue` | `home` | Mobile home/work summary |
| `/inbound` | `views/inbound/index.vue` | `inbound` | Inbound order list |
| `/inbound/:id` | `views/inbound/detail.vue` | `inbound` | Inbound order detail |
| `/inbound/:orderId/sn-collect/:lineId` | `views/inbound/SnCollectPage.vue` | `inbound` | Inbound SN collection |
| `/inbound/:orderId/receive` | `views/inbound/ReceivePage.vue` | `inbound` | Inbound receive by order |
| `/inbound/:orderId/receive/:lineId` | `views/inbound/ReceivePage.vue` | `inbound` | Inbound receive by line |
| `/outbound` | `views/outbound/index.vue` | `outbound` | Outbound order list |
| `/outbound/:id` | `views/outbound/detail.vue` | `outbound` | Outbound order detail |
| `/outbound/:orderId/allocation` | `views/outbound/AllocationPage.vue` | `outbound` | Outbound allocation |
| `/outbound/:orderId/pick` | `views/outbound/PickPage.vue` | `outbound` | Outbound picking |
| `/outbound/:orderId/pick/:lineId` | `views/outbound/PickPage.vue` | `outbound` | Outbound picking by line |
| `/outbound/:orderId/ship` | `views/outbound/ShipPage.vue` | `outbound` | Outbound shipment |
| `/outbound/:orderId/ship/:lineId` | `views/outbound/ShipPage.vue` | `outbound` | Outbound shipment by line |
| `/inventory` | `views/inventory/index.vue` | `inventory` | Inventory query |
| `/inventory/cycle-count` | `views/inventory/CycleCountPage.vue` | `inventory` | Cycle count entry |
| `/inventory/move` | `views/inventory/MovePage.vue` | `inventory` | Inventory move entry |
| `/profile` | `views/profile/index.vue` | `profile` | Profile and user context |

## 3. Mobile API Service Inventory

| Service file | Methods / capability | Current API basis | Migration judgment |
|---|---|---|---|
| `mobile/src/api/auth.ts` | login, current user | `/api/auth/login`, `/api/auth/me` | Replace with platform `/api/platform/auth/login` or final platform auth contract |
| `mobile/src/api/inbound.ts` | inbound list/detail, SN collection, receive, cancel, SAP post/retry | original `/api/inbound-orders/**` | Adapt to `/api/wms/inbound-orders/**` |
| `mobile/src/api/outbound.ts` | outbound list/detail, allocation, pick, ship, cancel, SAP post/retry | original `/api/outbound-orders/**` | Adapt to `/api/wms/outbound-orders/**` |
| `mobile/src/api/inventory.ts` | workbench summary, inventory list, SN list | `/api/workbench/summary`, `/api/inventory`, `/api/serial-numbers` | Adapt to `/api/wms/workbench/summary`, `/api/wms/inventory`, `/api/wms/serial-numbers` |
| `mobile/src/api/mock.ts` | mock data and behavior | local mock | Retain only for preview/demo mode |
| `mobile/src/api/request.ts` | base URL, mock switch, response adaptation | `VITE_USE_MOCK`, `VITE_API_BASE_URL` | Reuse with platform token and tenant headers |

## 4. Mobile Functional Scope

Inbound:

- Inbound order list
- Inbound detail
- SN collection by order and line
- Collected SN query
- SN validation
- SN collection confirmation
- SN collection cancellation
- Receive
- Cancel receipt
- Cancel inbound order
- Inbound SAP post/retry

Outbound:

- Outbound order list
- Outbound detail
- Allocation view
- Auto allocation
- Manual allocation
- Cancel/release allocation
- Pick
- Cancel pick
- Ship
- Cancel shipment
- Outbound SAP post/retry

Inventory:

- Inventory query
- SN query service exists
- Cycle count and move pages exist, but should be later-phase unless PC/API parity is reconfirmed

Home/profile:

- Home uses inbound/outbound aggregation and may later switch to WMS workbench summary.
- Profile depends on mobile user store and menu permission.

## 5. Explicit Non-Scope Items

The mobile scope calibration document says mobile must not introduce business flows not available on PC. Therefore the following should not be added during SaaS migration unless PC/WMS backend is formally extended first:

- Independent putaway flow
- Independent outbound review center
- Independent exception handling center
- New inbound/outbound statuses
- Approval, quality inspection, wave, loading, sign-off flows
- Order-level SN collection bypassing `lineId`
- Inventory deduction during allocation
- Mobile-only SAP or trace statuses

## 6. Mobile Migration Recommendation

Recommended approach:

- Keep mobile as a separate H5/PDA application build, not as part of the current PC shell.
- Reuse page and service structure after replacing auth, tenant headers and API prefixes.
- First connect read-only list/detail APIs.
- Then connect SN collection, receiving, allocation, picking and shipping in controlled batches.
- Retain `VITE_USE_MOCK` for preview mode, but make production mode default to platform APIs.

High-risk mobile points:

- Login return shape and permission/menu fields differ from platform.
- Demo flags such as forced SAP/trace failure must be removed from production payloads.
- Batch cancellation return structures need to be standardized before formal cutover.
- Mobile inventory fields are fewer than PC inventory fields and need owner/quality/frozen dimensions for SaaS.
