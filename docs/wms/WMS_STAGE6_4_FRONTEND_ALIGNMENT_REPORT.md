# WMS Stage 6.4 Frontend Alignment Report

## Files Updated

- `frontend/src/api/wms/contracts.js`
- `frontend/src/views/wms/pages.js`

## API Client Alignment

The WMS frontend contract now exposes:

- `wmsReadModelResources`
- `wmsReadModelQueryFields`
- `listWmsResource`
- `getWmsResourceDetail`
- `listWmsReferenceOptions`
- `listWmsStatusOptions`
- `previewSrmInboundDraft`
- `previewWmsReceiptResult`

## Query Parameters

The page copy and client contract align with Stage 6.4 backend filters:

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

## Business Action Boundary

Existing WMS frontend pages keep create/import/export/edit/close buttons disabled or reserved. No real inventory action button was enabled in Stage 6.4.

## Preview And Real Backend

The client still supports real and preview base URL modes through `getWmsApiMode()` and `getWmsApiBaseUrl()`. Stage 6.4 did not change the global routing model.
