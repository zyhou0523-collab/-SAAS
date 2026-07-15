# WMS Stage 6.3 API Test Report

## Unit Tests

Command:

`mvn -pl module-wms -am test`

Result:

- Tests run: 9
- Failures: 0
- Errors: 0
- Skipped: 0

Covered:

- Tenant and warehouse filtering
- Keyword, status and material filtering
- Detail response with MDM references
- Resource-specific status options
- MDM option filtering
- WMS enabled tenant access
- WMS disabled tenant denial
- Platform super admin access guard

## Runtime Smoke Tests

Preview jar startup:

- `java -jar platform-bootstrap/target/platform-bootstrap-0.1.0-SNAPSHOT.jar`
- Result: started successfully on port `8080`

Runtime checks:

| API | Result |
| --- | --- |
| `GET /api/wms/warehouses` with `X-Tenant-Id=T10001` | `code=0`, one tenant-scoped warehouse row |
| `GET /api/wms/warehouses` with `X-Tenant-Id=T10002` | `code=403`, WMS disabled tenant rejected |
| `GET /api/wms/inventories?warehouseCode=WH-A-RAW&materialCode=RM-STEEL-01` | `code=0`, filtered inventory row |
| `GET /api/wms/reference/options/material?keyword=steel` | `code=0`, MDM material option returned |
| `GET /api/wms/reference/status/sns` | `code=0`, SN status options returned |
| `GET /api/srm/dashboard/summary` with `X-Tenant-Id=T10001` | `code=0`, SRM preview summary returned |

## Notes

The previous Stage 6.2 startup blocker was caused by preview profile excluding MyBatis while SRM services required mapper beans. Stage 6.3 adds a preview-only mapper fallback configuration and does not change SRM business code.

