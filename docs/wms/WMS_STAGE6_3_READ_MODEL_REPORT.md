# WMS Stage 6.3 Read Model Report

## Branch and Baseline

- Branch: `codex/wms-stage6.3-read-model-and-mdm-integration`
- Based on: `codex/wms-stage6.2-module-skeleton-and-contract`
- Stage 6.2 commit: `14e9e51c3018f717dce828ed3fd91cd8ff1ace42`

## Scope

Stage 6.3 adds read-model contracts only. It does not implement inventory posting, receipt confirmation, pick confirmation, shipment confirmation or mobile transaction writes.

## Backend Read Models

Implemented read models:

- `warehouses`
- `areas`
- `locations`
- `inventories`
- `inventory-transactions`
- `sns`
- `inbound-orders`
- `outbound-orders`

Main files:

- `WmsReadModelService`
- `WmsReadModelServiceImpl`
- `WmsReadModelRowVO`
- `WmsReadModelDetailVO`
- `WmsPageQuery`
- `WmsResourceContractController`

## Query Contract

List APIs support:

- `keyword`
- `status`
- `warehouseCode`
- `materialCode`
- `dateFrom`
- `dateTo`
- `pageNum`
- `pageSize`

All service filtering is tenant-aware through `tenantId`.

## API Contract

- `GET /api/wms/{resource}`
- `GET /api/wms/{resource}/{id}`
- `GET /api/wms/reference/status/{resource}`
- `GET /api/wms/reference/options/{referenceType}`

## Validation

- `mvn -pl module-wms -am test`: passed, 9 tests.
- Runtime smoke for `T10001 /api/wms/warehouses`: passed.
- Runtime smoke for `T10002 /api/wms/warehouses`: returned 403 as expected.
- Runtime smoke for inventory query filters: passed.

