# WMS Stage 6.4 Persistence Read Model Report

## Branch And Baseline

- Current branch: `codex/wms-stage6.4-persistence-and-srm-adapter`
- Baseline branch: `codex/wms-stage6.3-read-model-and-mdm-integration`
- Baseline commit checked during precheck: `48ef31e9cf06afac2ba9dc923b649fa1657215c4`

## Implemented Scope

Stage 6.4 moves WMS read APIs from a service-embedded demo list to a repository boundary:

- `WmsReadModelServiceImpl`
- `WmsReadModelRepository`
- `WmsPreviewReadModelRepository`
- `WmsPersistenceReadModelRepository`
- `WmsPersistenceReadModelMapper`
- `WmsPersistenceReadModelSqlProvider`

The service still returns `WmsReadModelRowVO` and `WmsReadModelDetailVO`; entity objects are not exposed from the API layer.

## Persistence Resources

The persistence repository maps these resources to tenant-scoped WMS tables:

| API resource | Primary table | Supporting table joins |
| --- | --- | --- |
| `warehouses` | `wms_warehouse` | none |
| `areas` | `wms_area` | `wms_warehouse` |
| `locations` | `wms_location` | `wms_warehouse`, `wms_area` |
| `inventories` | `wms_inventory` | `wms_warehouse`, `wms_location`, `wms_area` |
| `inventory-transactions` | `wms_inventory_transaction` | `wms_warehouse`, `wms_location`, `wms_area` |
| `sns` | `wms_sn` | `wms_warehouse`, `wms_location`, `wms_area` |
| `inbound-orders` | `wms_inbound_order` | `wms_warehouse`, `wms_inbound_order_line` |
| `outbound-orders` | `wms_outbound_order` | `wms_warehouse`, `wms_outbound_order_line` |

## Query Contract

`WmsPageQuery` now supports:

- `tenantId`
- `keyword`
- `status`
- `warehouseId`
- `warehouseCode`
- `areaId`
- `locationId`
- `materialCode`
- `supplierCode`
- `customerCode`
- `dateFrom`
- `dateTo`
- `pageNum`
- `pageSize`

All persistence queries include `del_flag = '0'`; tenant-scoped list queries include `tenant_id = #{query.tenantId}` when a tenant is supplied. Detail queries resolve by `tenant_id + id/code`.

## Preview Versus Real Mode

- `preview` profile uses `WmsPreviewReadModelRepository` and returns deterministic memory data.
- `dev`, `test`, and `prod` profiles use `WmsPersistenceReadModelRepository` and MyBatis SQL provider queries.
- Detail response attributes include `repositoryMode` so smoke tests and callers can distinguish `PREVIEW_MEMORY_FALLBACK` from `MYSQL_PERSISTENCE_READ_MODEL`.

## Explicit Non-Scope

- No stock increase, deduction, lock or freeze transaction logic was added.
- No receipt posting or shipment deduction was added.
- No full inbound or outbound state machine was added.
- No SRM business code was changed.
