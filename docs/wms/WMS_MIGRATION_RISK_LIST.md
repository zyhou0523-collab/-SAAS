# WMS Migration Risk List

## 1. Risk Summary

| ID | Risk | Severity | Evidence | Mitigation |
|---|---|---|---|---|
| R-01 | WMS has no tenant isolation | Critical | no `tenant_id` found in WMS source/schema | Add tenant fields/indexes and tenant context before any formal data migration |
| R-02 | Original WMS duplicates platform auth/system tables | Critical | WMS `sys_*` tables and `/api/system/**` | Do not migrate WMS system module; map to platform users/roles/menus |
| R-03 | WMS duplicates MDM master data | High | WMS `md_product`, `md_customer`, `md_supplier`, warehouse/location tables | Reuse platform MDM and create mapping plan |
| R-04 | Direct SQL repository bypasses platform conventions | High | `WmsRepository` uses raw table names and SQL strings | Rebuild mappers/services for core WMS flows |
| R-05 | API paths conflict with platform conventions | High | original `/api/**` paths are not module-scoped | Standardize to `/api/wms/**` |
| R-06 | PC frontend framework mismatch | High | WMS PC uses Vue/Element Plus; platform frontend is native JS modules | Rewrite core pages or use temporary micro-app only by decision |
| R-07 | Mobile auth/permission mismatch | High | mobile relies on WMS auth/user/menu shape | Adapt request/user store to platform token and permissions |
| R-08 | SRM-WMS boundary may become table-coupled | High | SRM delivery notice and WMS inbound overlap by business meaning | Use event/API adapter with source references |
| R-09 | Inventory/SN writes are high-impact | High | inbound receive, outbound ship, allocation, SN collection mutate stock/SN | Migrate read-only first, then write flows with tests |
| R-10 | Demo-only failure flags leak into production | Medium | mobile docs mention `forceSapFail`, `forceTraceFail` | Strip demo flags from formal API DTOs |
| R-11 | Putaway/review/exception flows are ambiguous | Medium | backend endpoints/tables exist; docs say some are not active scope | Freeze functional scope before implementation |
| R-12 | Shipment child tables use inconsistent prefix | Medium | `outbound_shipment_line`, `outbound_shipment_sn` | Normalize table names in SaaS schema |
| R-13 | Logs are duplicated and tenant-unaware | Medium | WMS `wms_interface_log`, `wms_operation_log` | Integrate with platform logs and tenant IDs |
| R-14 | Import/export behavior uses CSV payload objects | Medium | `docs/API_CONTRACT.md` import/export note | Reassess under platform file/import framework |
| R-15 | Encoding/mojibake in source docs/comments | Low | multiple checked source docs/routes show mojibake in terminal output | Use code paths and route identifiers as primary evidence; fix text labels during UI rebuild |

## 2. Tenant and Data Security Risks

Risk:

- If original WMS APIs are mounted directly, one tenant could query another tenant's inventory, SNs, orders or logs.

Controls required before formal migration:

- Tenant-scoped schema.
- Tenant-resolved service layer.
- Mapper SQL with `tenant_id` in every query.
- Automated two-tenant isolation test.
- Frontend tenant fields read-only or invisible.

## 3. Permission and Authorization Risks

Risk:

- Original WMS local roles and menus may conflict with platform roles and module authorization.

Controls:

- Use platform role/menu/module only.
- Define WMS permission codes before coding.
- Add module license check equivalent to SRM.
- Test WMS menu visibility for `SUPER_ADMIN`, `TENANT_ADMIN`, `WAREHOUSE`, `BUYER`, `SUPPLIER`.

## 4. MDM and Master Data Risks

Risk:

- Duplicating WMS product/customer/warehouse tables will split master data ownership.

Controls:

- MDM mapping must be approved before schema migration.
- No production WMS master-data writes until MDM ownership is clear.
- Use MDM IDs/codes in WMS operational tables.

## 5. Business Flow Risks

Inbound risks:

- SN collection must remain line-level.
- Receiving non-SN and SN-managed materials have different validation.
- SRM delivery notices must not be overwritten by WMS.

Outbound risks:

- Allocation should lock stock but not deduct.
- Shipment should deduct stock and update SN status.
- Cancel/reverse operations must check current status and related records.

Controls:

- Write state transition tests for each core flow.
- Keep status dictionary controlled by backend, not frontend.
- Log every stock/SN mutation.

## 6. Frontend Risks

PC:

- Direct Vue app embedding may cause duplicated navigation, auth, style and state.
- Full rewrite takes longer but aligns with platform.

Mobile:

- Mobile is more reusable, but request/auth/menu shape must be changed.
- Mock mode may hide real API mismatch.

Controls:

- Decide PC migration mode before coding.
- Keep mobile mock and real mode tests separate.
- Use route and API inventories as acceptance baseline.

## 7. Integration Risks

Risk:

- SRM delivery notice, WMS inbound order, ERP/SAP post and platform integration logs may each hold partial truth.

Controls:

- Define source document fields and correlation ID.
- Define retry ownership.
- Keep SRM and WMS events idempotent.
- Use platform integration log for cross-module/external interactions.

## 8. Go / No-Go Recommendation

Formal migration is recommended only after these preconditions are met:

- WMS SaaS schema design is reviewed.
- `/api/wms/**` contract is frozen for first batch.
- SRM-WMS delivery boundary is approved.
- PC migration mode is decided.
- Mobile auth/API adaptation design is approved.

Current recommendation: proceed to Stage 6.2 design and skeleton work, not direct full migration.
