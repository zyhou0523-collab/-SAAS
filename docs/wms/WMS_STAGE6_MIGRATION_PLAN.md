# WMS Stage 6 Migration Plan

## 1. Stage Goal

Migrate original WMS into the current Supply Chain SaaS platform as an independent WMS module without breaking the sealed platform/SRM baseline.

This plan assumes Stage 6.1 is assessment only. Formal code migration should start from Stage 6.2.

Recommended next branch:

```text
codex/wms-stage6.2-module-skeleton-and-contract
```

## 2. Migration Principles

- Do not copy original WMS wholesale into the platform.
- Do not migrate original WMS `sys_*` system management.
- Do not duplicate MDM master data.
- All WMS operational data must be tenant-scoped.
- All formal APIs must be under `/api/wms/**`.
- SRM and WMS integration must use event/API boundaries, not direct ownership sharing.
- Mobile should remain an independent H5/PDA app.
- PC should align with platform route/menu/module conventions.

## 3. Recommended Phases

### Stage 6.2: Module Skeleton and Contract

Objectives:

- Create/complete `backend/module-wms` package skeleton.
- Define WMS API contract under `/api/wms/**`.
- Define WMS permission/menu/module seed plan.
- Define tenant-scoped WMS schema draft.
- Confirm PC and mobile frontend migration mode.

Deliverables:

- WMS API contract document.
- WMS database design document.
- WMS menu/permission design document.
- Empty/skeleton controllers and DTOs if coding begins.

Acceptance:

- No business data mutation yet.
- Existing SRM/platform tests or smoke checks remain unaffected.

### Stage 6.3: Tenant-Scoped WMS Schema and Read APIs

Objectives:

- Add tenant-scoped WMS operational tables.
- Implement read-only APIs for dashboard/workbench, inbound list/detail, outbound list/detail, inventory list, SN list.
- Map MDM references.

Suggested API batch:

- `GET /api/wms/workbench/summary`
- `GET /api/wms/inbound-orders`
- `GET /api/wms/inbound-orders/{id}`
- `GET /api/wms/outbound-orders`
- `GET /api/wms/outbound-orders/{id}`
- `GET /api/wms/inventory`
- `GET /api/wms/serial-numbers`

Acceptance:

- Two-tenant demo data isolation passes.
- WMS menus respect module authorization.
- No original WMS `sys_*` or `md_*` table ownership is introduced.

### Stage 6.4: Inbound Core Writes

Objectives:

- Implement inbound order creation from SRM delivery notice adapter or controlled API.
- Implement SN collection, validation, confirmation and cancellation.
- Implement receiving and receipt cancellation.
- Implement inbound SAP post/retry only as integration-log-aware stubs or controlled demo integration.

Acceptance:

- SN collection requires `lineId`.
- Tenant isolation tests cover writes.
- Inventory and SN mutation logs are written.
- SRM source document is referenced but not mutated directly.

### Stage 6.5: Outbound Core Writes

Objectives:

- Implement outbound order lifecycle.
- Implement allocation, release/cancel allocation.
- Implement picking, pick cancel.
- Implement shipment and shipment cancel.
- Implement outbound SAP post/retry integration boundaries.

Acceptance:

- Allocation locks but does not deduct stock.
- Shipment deducts stock and updates SN state.
- Reverse operations are status-safe.
- Operation and integration logs are tenant-scoped.

### Stage 6.6: PC Frontend WMS Module

Objectives:

- Expand WMS menu under platform frontend.
- Implement platform-style WMS dashboard/workbench, list/detail pages and action dialogs.
- Reuse original PC UX/function inventory as reference, not as shell replacement.

Suggested first pages:

- `/wms/workbench`
- `/wms/inbound/arrival-notices/list`
- `/wms/inbound/arrival-notices/detail/:id`
- `/wms/outbound/shipping-orders/list`
- `/wms/outbound/shipping-orders/detail/:id`
- `/wms/inventory/list`
- `/wms/inventory/serial-numbers`

Acceptance:

- Routes use `moduleCode: WMS`.
- Hidden detail/action routes match platform route conventions.
- Platform login and permissions control all WMS pages.

### Stage 6.7: Mobile H5/PDA Integration

Objectives:

- Adapt mobile auth to platform token.
- Replace APIs with `/api/wms/**`.
- Keep mock mode for preview.
- Connect read-only APIs first, then write operations.

Suggested order:

1. Login/current user/permissions.
2. Inbound and outbound list/detail.
3. Inventory and SN query.
4. SN collection and receiving.
5. Allocation, picking and shipping.
6. Cancel/reverse operations.

Acceptance:

- `VITE_USE_MOCK=false` real API mode works.
- Mobile respects tenant and role/menu permission.
- No mobile-only business status or flow is introduced.

### Stage 6.8: Reports, Logs, Import/Export and Hardening

Objectives:

- Move WMS reports into platform report approach.
- Integrate interface logs with platform integration logs.
- Decide WMS operation detail log retention.
- Add import/export only through platform file/import conventions.
- Add regression tests and deployment docs.

Acceptance:

- WMS integration logs are visible in platform log center or linked detail.
- Import/export does not bypass tenant isolation.
- End-to-end SRM delivery notice to WMS receiving flow is tested.

## 4. Next Formal Migration Task Suggestions

Create Stage 6.2 branch and implement only these controlled tasks:

1. Add WMS contract docs under `docs/wms`.
2. Create WMS permission/menu seed design.
3. Draft tenant-scoped WMS schema migration, without applying destructive changes.
4. Add `module-wms` package skeleton: controller/service/mapper/dto/vo folders.
5. Add read-only placeholder APIs returning platform `ApiResult`.
6. Add SRM-WMS event mapping document.
7. Add two-tenant WMS demo data plan.

Do not start with:

- Copying WMS original source tree into `module-wms`.
- Importing original `sql/01_schema.sql`.
- Replacing platform frontend shell.
- Enabling WMS write APIs before tenant isolation exists.
- Migrating WMS `sys_*` or local auth.

## 5. Recommended Work Breakdown for Stage 6.2

| Task | Owner role | Output |
|---|---|---|
| Freeze WMS route/API naming | Architect/Product | `/api/wms/**` contract |
| Confirm WMS menu and permissions | Product/Platform | menu seed and permission list |
| Define tenant-scoped WMS schema | Architect/Backend | migration SQL draft |
| Define MDM mapping | Architect/MDM | field mapping |
| Define SRM-WMS boundary | SRM/WMS owners | event/API mapping |
| Build backend skeleton | Backend | non-invasive `module-wms` structure |
| Decide PC frontend approach | Frontend/Product | rewrite vs micro-app decision |
| Adapt mobile plan | Mobile/Frontend | auth/API migration checklist |

## 6. Stage 6.2 Exit Criteria

Stage 6.2 can be considered complete when:

- WMS schema, API, menu and permission contracts are reviewed.
- `module-wms` skeleton compiles with current backend.
- No existing platform/SRM behavior regresses.
- Formal Stage 6.3 read-only migration scope is approved.

## 7. Recommendation

Proceed to WMS formal migration, but start with Stage 6.2 skeleton and contract work only. Do not jump directly to full PC/mobile/backend migration.
