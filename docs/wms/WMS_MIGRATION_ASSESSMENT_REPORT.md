# WMS Migration Assessment Report

## 1. Assessment Scope

This report is for WMS migration assessment only. No WMS business code was migrated in this round.

Checked repositories and branches:

| Scope | Branch | Commit / Tag | Local assessment path |
|---|---|---|---|
| Current SaaS platform | `codex/wms-migration-assessment-stage6.1` from sealed `chore/workspace-cleanup-after-srm-v1.0` | `33a94f4 chore: clean workspace artifacts after SRM v1.0 release` | current workspace |
| WMS PC | `release/wms-pc-v2.3` | `3af85e1`, tag `WMS_PC_V2.3` | `.codex/wms-pc-v2.3-shallow` |
| WMS mobile | `release/wms-mobile-v2.1` | `a0fe613`, tag `Vmobile-v2.1` | `.codex/wms-mobile-v2.1-shallow` |

Evidence files inspected include:

- Current platform: `backend/pom.xml`, `frontend/src/config/menu.js`, `frontend/src/config/routes.js`, `backend/sql/mysql/001_schema.sql`, `backend/sql/platform-mdm-schema.sql`, `sql/mysql/srm/001_srm_schema.sql`, `backend/module-srm/**`, `backend/module-wms/README.md`
- WMS PC: `backend/pom.xml`, `frontend/package.json`, `frontend/src/router/index.ts`, `sql/01_schema.sql`, `docs/MODULES.md`, `docs/API_CONTRACT.md`, `docs/DATABASE_DESIGN.md`, `backend/src/main/java/com/company/wms/**`
- WMS mobile: `mobile/package.json`, `mobile/src/router/index.ts`, `mobile/src/api/**`, `docs/WMS_MOBILE_SCOPE_CALIBRATION.md`, `docs/mobile-mock-service-interface-mapping.md`

## 2. Current SaaS Platform Baseline

The current platform is a Spring Boot modular monolith with Maven modules:

- Platform modules: `platform-common`, `platform-auth`, `platform-tenant`, `platform-permission`, `platform-mdm`, `platform-file`, `platform-message`, `platform-integration`, `platform-report`, `platform-bootstrap`
- Business modules: `module-srm`, placeholder `module-wms`, placeholder `module-mes`
- Frontend: lightweight native ES modules under `frontend/src`, with menu-driven route metadata in `frontend/src/config/menu.js` and `frontend/src/config/routes.js`
- Database: platform foundation tables, MDM tables, SRM tables and migrations are already present under `backend/sql/**` and `sql/mysql/srm/**`

Important platform capabilities already present:

- Tenant context: `TenantContextFilter`, `TenantContextHolder`, `TenantContext`
- Token/header tenant resolving: `Authorization`, `X-Tenant-Id`, `X-Tenant-Code`, `X-User-Id`, `X-Username`
- Tenant-scoped domain marker: `TenantScoped`
- Module authorization: `platform_tenant_module`, `frontend/src/config/menu.js` `moduleCode`, `permissions`, `requiredRoles`
- Platform permission model: users, roles, menus, role-menu, tenant-menu
- MDM entities/tables: supplier, customer, unit, material, plant/factory, warehouse, area/zone, location, barcode/SN/batch rules, BOM/resourcing reserve
- SRM module: implemented under `backend/module-srm`, with `/api/srm/**` contract, tenant-scoped SQL, delivery notice integration logs, supplier portal, module license checks
- WMS placeholder: `backend/module-wms/README.md` explicitly says old WMS code is not directly copied into the module yet

## 3. WMS PC Baseline

WMS PC is an independent Spring Boot + Vue 3 application:

- Backend: Spring Boot 3.3.5, Java 17, `spring-boot-starter-web`, `spring-boot-starter-jdbc`, `NamedParameterJdbcTemplate`
- Backend package root: `com.company.wms`
- Persistence style: common `WmsRepository` with raw SQL strings and map-based result payloads
- API response style: local `ApiResponse`, local `PageResult`
- Frontend: Vue 3.5, Vite 5, TypeScript, Element Plus, Pinia, Vue Router
- Main frontend routes: dashboard, workbench, master data, warehouse setup, inventory, inbound, outbound, reports, interface logs, system management
- Database: standalone `sys_*`, `md_*`, `wms_*` schema in `sql/01_schema.sql` and `database/schema.sql`

The PC version is functional enough to reuse as domain reference and migration source, but it is not SaaS-ready because it has no `tenant_id` isolation, no platform module authorization, and duplicates platform/MDM/system-management capabilities.

## 4. WMS Mobile Baseline

The mobile branch contains the PC codebase plus an independent `mobile` Vue/Vant app:

- Mobile frontend: Vue 3.5, Vite 5, TypeScript, Vant 4, Pinia, Vue Router
- Mobile routes: login, home, inbound, inbound detail, inbound SN collection, inbound receive, outbound, outbound detail, outbound allocation, outbound pick, outbound ship, inventory, inventory count/move, profile
- Mobile request abstraction: `mobile/src/api/request.ts`
- Mobile service files: `auth.ts`, `inbound.ts`, `outbound.ts`, `inventory.ts`, `mock.ts`
- Mock switch exists through `VITE_USE_MOCK`; real API path normalization avoids `/api/api`

Mobile is better treated as an independent H5/PDA app that consumes platform WMS APIs, not as a page inside the existing PC shell.

## 5. Technical Difference Summary

| Area | Current SaaS | Original WMS | Migration implication |
|---|---|---|---|
| Backend architecture | Maven multi-module modular monolith | Independent single Spring Boot app | Move domain into `backend/module-wms`, not copy as independent app |
| Package namespace | `com.supplychain.saas...` | `com.company.wms...` | Rename and split by API/application/domain/infrastructure |
| Persistence | MyBatis mapper pattern in SRM/MDM | Raw JDBC repository | Rebuild mapper layer for write-heavy WMS flows |
| Tenant isolation | `tenant_id`, tenant context, tenant menu/module | No tenant field found | Mandatory schema and query retrofit |
| Auth/permission | Platform token, role, menu, moduleCode | Local `/api/auth`, `/api/menus`, `sys_*` | Remove/replace WMS local auth/system tables |
| MDM | Central `mdm_*` tables | Local `md_*` and `wms_warehouse/location` | Reuse MDM for master data; keep WMS operational tables only |
| API convention | `/api/platform/**`, `/api/srm/**` | mostly `/api/**` | Standardize to `/api/wms/**` |
| Frontend PC | Native JS route/menu system | Vue 3 + Element Plus SPA | Choose micro-app/sub-app or rewrite critical pages |
| Frontend mobile | no mobile shell in platform | Vue 3 + Vant H5 app | Keep independent app, integrate auth/API |
| Logs | platform operation/integration logs | `wms_operation_log`, `wms_interface_log` | Map or bridge into platform logs |

## 6. Reuse / Adapt / Refactor Judgment

Directly reusable:

- WMS domain vocabulary, status rules, order lifecycle logic and demo scenarios
- API contract as a source reference
- SQL table list and relationships as the starting model for `wms_*`
- Mobile service/page structure for PDA operation scenarios
- PC page information architecture as the menu/function baseline

Needs adaptation:

- All WMS business tables must add `tenant_id`, audit fields, deletion flag conventions and tenant-scoped indexes
- API paths must move from `/api/**` to `/api/wms/**`
- Auth and menu access must use platform token, role, tenant menu and module authorization
- Product/customer/supplier/warehouse/location master data must reference platform MDM
- Interface logs must write platform integration logs or maintain a WMS detail table with platform correlation
- PC frontend must be integrated by route/menu/module contract, not by replacing current shell

Recommended refactor:

- Replace raw `WmsRepository` table-string writes with MyBatis mappers/services for core write flows
- Remove duplicated WMS `sys_*` system-management module from migration scope
- Split inbound, outbound, inventory, report and integration into clear WMS service boundaries
- Introduce SRM-to-WMS delivery notice event/adapter instead of direct table coupling
- Build a WMS module license endpoint equivalent to SRM module license behavior

## 7. SRM and WMS Boundary

SRM should remain owner of supplier collaboration, purchase orders, supplier confirmation, delivery notices, fulfillment result, reconciliation and invoice.

WMS should own warehouse execution after a confirmed delivery notice or other inbound/outbound source is released:

- Receive SRM delivery notice event or pull approved delivery notice data
- Create WMS inbound/arrival notice by tenant and source reference
- Execute SN collection, receiving, stock creation and inventory movement
- Return fulfillment/receiving result to SRM through a standard callback/event
- Do not let WMS mutate SRM purchase order or supplier master data directly

Recommended integration boundary:

- SRM outbound event: `DeliveryNoticeSubmitted`
- WMS inbound adapter: create or update WMS inbound order
- WMS return event: receiving/fulfillment result
- Platform integration log tracks request/response/retry by tenant and source document

## 8. Migration Readiness Conclusion

Recommendation: enter formal WMS migration only after a short design-hardening stage.

Reason:

- The source WMS branches are accessible and contain enough PC/mobile/backend/database material for migration.
- Current SaaS platform already has module, tenant, permission, MDM and SRM structures needed for WMS integration.
- But original WMS lacks tenant isolation and duplicates platform/system/MDM capabilities, so direct migration would be risky.

Suggested next branch:

`codex/wms-stage6.2-module-skeleton-and-contract`

Suggested next focus:

1. Freeze WMS SaaS API contract under `/api/wms/**`.
2. Design tenant-scoped WMS schema migration.
3. Create `module-wms` backend skeleton with read-only list/detail APIs first.
4. Wire platform menu/module authorization for WMS.
5. Keep mobile and PC integration as separate frontend tracks.
