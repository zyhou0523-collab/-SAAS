# WMS Stage 6.4 API Test Report

## Module Tests

Command:

```bash
mvn -pl module-wms -am test
```

Result:

- Tests run: 14
- Failures: 0
- Errors: 0
- Skipped: 0

## Test Coverage

| Test class | Coverage |
| --- | --- |
| `WmsReadModelServiceImplTest` | tenant filtering, warehouse/material filters, detail references, 8 read resources, tenant-scoped detail |
| `WmsMdmReferenceFacadeImplTest` | MDM option filters and Stage 6.4 reference types |
| `WmsModuleGuardServiceImplTest` | WMS module authorization guard |
| `SrmWmsAdapterContractServiceTest` | SRM inbound draft preview and WMS receipt result preview contract |

## Manual Smoke Targets For Preview Runtime

After packaging `platform-bootstrap`, use preview profile to smoke:

- `GET /api/wms/warehouses`
- `GET /api/wms/warehouses/{id}`
- `GET /api/wms/inventories?warehouseCode=WH-A-RAW&materialCode=RM-STEEL-01`
- `GET /api/wms/reference/options/material?keyword=steel`
- `GET /api/wms/reference/status/sns`
- `GET /api/wms/module-license/current`
- `POST /api/wms/srm-adapter/inbound-drafts/preview`
- `GET /api/srm/dashboard/summary`

## Notes

The first sandboxed Maven run was blocked by remote dependency access. The same command was rerun with approved network access and passed.
