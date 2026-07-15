# WMS Stage 6.5 Test Report

## Unit Tests

Command:

```bash
mvn -pl module-wms -am test
```

Result:

- Tests run: 21
- Failures: 0
- Errors: 0
- Skipped: 0

## Build

Command:

```bash
mvn -pl platform-bootstrap -am package -DskipTests
```

Result: build success.

## Preview Smoke

Passed:

- `POST /api/wms/warehouses`
- `PUT /api/wms/warehouses/{id}`
- `POST /api/wms/areas`
- `POST /api/wms/locations`
- `POST /api/wms/locations/{id}/disable`
- `POST /api/wms/locations/{id}/enable`
- `POST /api/wms/inbound-orders/drafts`
- `POST /api/wms/inbound-orders/{id}/submit`
- `POST /api/wms/inbound-orders/{id}/cancel`
- `POST /api/wms/inbound-orders/{id}/close-contract`
- `POST /api/wms/adapters/srm/delivery-notices/preview-create-inbound-draft`
- `POST /api/wms/srm-adapter/inbound-drafts/preview`
- `GET /api/wms/inventories`
- `GET /api/wms/module-license/current`
- `GET /api/srm/dashboard/summary`

Tenant `T10002` WMS write smoke returned `code=403`.

## Real Profile Smoke

Dev profile started, but WMS read/write calls returned HTTP 500 when Hikari initialized MySQL. This matches local MySQL credential rejection and is documented as an environment blocker.

## SQL Checks

`005_wms_stage6_5_inbound_draft.sql` and Flyway-ready script are idempotent index scripts using `information_schema.statistics` checks.
