# WMS SaaS Adaptation Gap Analysis

Sources:

- Current SaaS platform: `backend/pom.xml`, `backend/sql/mysql/001_schema.sql`, `backend/sql/platform-mdm-schema.sql`, `frontend/src/config/menu.js`, `backend/platform-bootstrap/**`, `backend/module-srm/**`
- WMS source: `.codex/wms-pc-v2.3-shallow/**`, `.codex/wms-mobile-v2.1-shallow/**`

## 1. Overall Gap Conclusion

Original WMS is a working standalone WMS prototype/application. Current SaaS is a multi-tenant modular platform. The migration gap is not mainly Java version or Spring Boot version; those are aligned. The real gap is platformization:

- tenant isolation
- module authorization
- platform user/role/menu/permission integration
- MDM reuse
- database schema normalization
- API namespace standardization
- frontend shell and route integration
- platform logging and integration logs

## 2. Tenant Isolation

Current platform evidence:

- `TenantContextFilter` resolves tenant context from token or headers.
- SRM controllers accept `X-Tenant-Id` and mapper SQL filters by `tenant_id`.
- SRM and platform SQL define tenant-leading indexes and tenant-scoped data.

Original WMS evidence:

- Code search did not find `tenant_id`, `TenantContext`, `TenantScoped` or `X-Tenant` in WMS PC/mobile source.
- WMS tables in `sql/01_schema.sql` are tenant-unaware.

Gap:

- WMS data is currently global.
- WMS document numbers, SNs, inventory, logs and master data are not tenant-scoped.
- Frontend can access all returned WMS data if backend is directly reused.

Required adaptation:

- Add `tenant_id` to every WMS operational table.
- All list/detail/write queries must resolve tenant from platform context.
- Unique constraints must become tenant-scoped.
- Demo data must include at least two tenants.
- Import/export must never accept frontend-supplied tenant authority.

## 3. SaaS Module Authorization

Current platform evidence:

- `platform_tenant_module` and menu `moduleCode` exist.
- Current frontend already declares WMS menu placeholders with `moduleCode: 'WMS'`, `module: 'module-wms'`, `permissions: ['wms:view']`.
- SRM has `SrmModuleLicenseController` and `SrmModuleLicenseService`.

Original WMS evidence:

- WMS has local login/menu and local system management.
- No WMS SaaS module license endpoint exists.

Gap:

- Original WMS does not check whether a tenant has WMS enabled.
- WMS feature-level permissions are not connected to platform package/module config.

Required adaptation:

- Add WMS module license service modeled after SRM.
- Register WMS menus in platform menu seed.
- Add tenant menu/module data for demo tenants.
- Define WMS permissions: `wms:view`, `wms:inbound:view`, `wms:inbound:operate`, `wms:inventory:view`, `wms:inventory:operate`, `wms:outbound:view`, `wms:outbound:operate`, `wms:integration:view`, `wms:report:view`.

## 4. User / Role / Menu / Permission Integration

Current platform evidence:

- Platform modules include `platform-auth` and `platform-permission`.
- SQL includes platform user, role, menu and relation tables.
- Frontend menu has `requiredRoles` and `permissions`.

Original WMS evidence:

- WMS schema contains `sys_user`, `sys_role`, `sys_menu`, `sys_user_role`, `sys_role_menu`, `sys_role_warehouse`, `sys_user_warehouse`, owner scope tables.
- WMS backend exposes `/api/system/**`, `/api/auth/login`, `/api/menus`.

Gap:

- Duplicate identity and permission systems.
- WMS local role/warehouse/owner scope cannot be trusted as SaaS platform authority.

Required adaptation:

- Do not migrate WMS `sys_*` tables as active system tables.
- Convert WMS menus to platform menu seed entries.
- Map WMS warehouse/owner data scope to platform data-scope rules.
- Replace mobile/PC auth store with platform token and current user context.

## 5. MDM Master Data Reuse

Current platform evidence:

- `platform-mdm` and SQL define supplier, customer, material, unit, plant/warehouse/area/location and rules.
- SRM supplier profile joins `mdm_supplier`.

Original WMS evidence:

- WMS defines `md_product`, `md_customer`, `md_supplier`, `wms_warehouse`, `wms_area`, `wms_location`.

Gap:

- WMS duplicates master data already owned by MDM.
- Field names and IDs differ.

Required adaptation:

- Map `md_product` to `mdm_material`.
- Map `md_customer` to `mdm_customer`.
- Map `md_supplier` to `mdm_supplier`.
- Map `wms_warehouse`, `wms_area`, `wms_location` to MDM warehouse/area/location.
- Keep only operational WMS attributes in WMS extension tables if MDM lacks fields.
- Use `mdm_legacy_wms_mapping` or a new mapping if legacy IDs must be retained.

## 6. SRM and WMS Business Boundary

Current SRM evidence:

- SRM owns purchase order, delivery notice, delivery integration log, fulfillment result, reconciliation and invoice.
- Current docs already contain SRM-WMS integration reserve.

Original WMS evidence:

- WMS inbound supports arrival notices, source order numbers and SAP post.
- WMS interface logs track external calls.

Gap:

- Direct table-level coupling would violate module independence.
- SRM delivery notice and WMS inbound order need explicit contract mapping.

Required adaptation:

- SRM emits delivery notice submitted event.
- WMS consumes event and creates inbound order with source reference.
- WMS returns fulfillment/receiving result by event/API.
- SRM remains owner of purchase/supplier/reconciliation data.
- WMS remains owner of warehouse execution and inventory.

## 7. PC Migration Mode

Original PC frontend is Vue/Element Plus, while current platform frontend is native JS modules. This is a major integration gap.

Recommended approach:

- Stage 1: Use original PC route/function inventory to design SaaS menu and API contracts.
- Stage 2: Implement critical WMS PC pages in current platform style for dashboard/list/detail operations.
- Stage 3: Only consider micro-app reuse for temporary preview if schedule requires.

Do not replace the existing platform shell with original WMS `MainLayout.vue`.

## 8. Mobile Migration Mode

Original mobile app is a clean independent Vue/Vant H5 app with service abstraction. This is suitable for reuse after API/auth adaptation.

Required adaptation:

- Replace `/api/auth/**` with platform login/current-user.
- Add platform token and tenant headers in `mobile/src/api/request.ts`.
- Replace original APIs with `/api/wms/**`.
- Keep mock mode for preview.
- Align mobile menu keys with platform permissions.

Recommended mode:

- Maintain as independent H5/PDA build and deploy beside platform frontend.

## 9. Database Structure Gap

Main gaps:

- No `tenant_id`
- Duplicated `sys_*` and `md_*`
- Mixed prefix naming: `wms_*` plus `outbound_shipment_*`
- Raw SQL assumes original table names and IDs
- No clear platform audit/log conventions

Required adaptation:

- Design new tenant-scoped WMS schema.
- Do not import original schema directly.
- Normalize shipment child table names.
- Create indexes with tenant leading.
- Add migration scripts and rollback strategy.

## 10. API Path Gap

Original:

- `/api/inbound-orders`
- `/api/outbound-orders`
- `/api/inventory`
- `/api/dashboard`
- `/api/workbench`
- `/api/interface-logs`
- `/api/system`

Target:

- `/api/wms/inbound-orders`
- `/api/wms/outbound-orders`
- `/api/wms/inventory`
- `/api/wms/dashboard`
- `/api/wms/workbench`
- `/api/wms/integration-logs`
- no WMS-owned `/api/system`

Required adaptation:

- Define canonical new APIs.
- Keep compatibility aliases only temporarily if needed.
- Update PC/mobile service layers.

## 11. Frontend Route Gap

Original WMS PC routes are not under `/wms`. Current platform WMS placeholders are under `/wms`.

Required adaptation:

- Convert PC routes to `/wms/**`.
- Add hidden detail/create/edit routes similar to SRM route pattern.
- Remove WMS `/login` and `/system/*`.
- Use platform `moduleCode`, `permissions`, `requiredRoles`.

## 12. Logs and Interface Logs

Current platform:

- Platform SQL includes operation and integration logs.
- SRM has delivery integration log for delivery notice event/retry.

Original WMS:

- `wms_interface_log`
- `wms_operation_log`
- `WmsRepository.interfaceLog()`
- `WmsRepository.operationLog()`

Gap:

- Logs are not tenant-scoped and not integrated with platform log center.

Required adaptation:

- Add `tenant_id` to any retained WMS detail logs.
- Write high-level integration events to platform integration log.
- Keep WMS detail logs only for operational trace if needed.
- Standardize retry and correlation IDs.

## 13. Reuse Matrix

| Content | Direct reuse | Adapt | Rebuild |
|---|---:|---:|---:|
| Domain statuses and flows | yes | yes | no |
| WMS PC Vue pages | no | limited | recommended for platform UI |
| WMS mobile Vue/Vant app | yes | yes | no |
| Backend controllers | no | limited | recommended |
| Backend services | limited | yes | partial |
| `WmsRepository` raw SQL | no | reference only | recommended |
| WMS SQL schema | no | yes | tenant-scoped rebuild |
| WMS `sys_*` tables | no | no | replace with platform |
| WMS `md_*` tables | no | map to MDM | replace with MDM |
| WMS operational tables | no | yes | partial |
| API contract | no | yes | canonical `/api/wms/**` |
