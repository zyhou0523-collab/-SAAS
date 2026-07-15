# WMS Stage 6.3 Frontend API Alignment

## API Client

Updated `frontend/src/api/wms/contracts.js`:

- `getWmsDashboardSummary`
- `getWmsModuleLicense`
- `listWmsResource`
- `getWmsResourceDetail`
- `listWmsReferenceOptions`
- `listWmsStatusOptions`
- `wmsReadModelResources`

## Page Alignment

Updated `frontend/src/views/wms/pages.js`:

- Stage label changed to `WMS Stage 6.3`
- List fields aligned to read model display:
  - code/no
  - name/object
  - warehouse
  - material
  - quantity
  - status
  - contract API
- Detail page now documents MDM references:
  - plant
  - storage-location
  - material
  - supplier
  - customer

## Routes Covered

- `/wms/warehouses/list`
- `/wms/warehouses/detail/:id`
- `/wms/areas/list`
- `/wms/locations/list`
- `/wms/inventories/list`
- `/wms/inventory-transactions/list`
- `/wms/sns/list`
- `/wms/inbound-orders/list`
- `/wms/outbound-orders/list`

## Validation

- `node --check frontend/src/api/wms/contracts.js`: passed
- `node --check frontend/src/views/wms/pages.js`: passed

