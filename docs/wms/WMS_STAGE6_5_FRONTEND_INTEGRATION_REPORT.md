# WMS Stage 6.5 Frontend Integration Report

## Files Updated

- `frontend/src/api/wms/contracts.js`
- `frontend/src/views/wms/pages.js`

## API Client Additions

Base data:

- `createWmsWarehouse`
- `updateWmsWarehouse`
- `enableWmsWarehouse`
- `disableWmsWarehouse`
- `createWmsArea`
- `updateWmsArea`
- `enableWmsArea`
- `disableWmsArea`
- `createWmsLocation`
- `updateWmsLocation`
- `enableWmsLocation`
- `disableWmsLocation`

Inbound draft:

- `createWmsInboundDraft`
- `updateWmsInboundDraft`
- `submitWmsInboundDraft`
- `cancelWmsInboundDraft`
- `closeWmsInboundContract`
- `previewCreateInboundDraftFromSrm`

## Page Alignment

WMS pages now show Stage 6.5 scope:

- MySQL persistence read model path.
- Base-data minimal commands.
- Inbound draft commands.
- SRM preview-create inbound draft.
- Inventory action remains disabled with later-stage note.

## Frontend Check

Both files passed:

- `node --check frontend/src/api/wms/contracts.js`
- `node --check frontend/src/views/wms/pages.js`
