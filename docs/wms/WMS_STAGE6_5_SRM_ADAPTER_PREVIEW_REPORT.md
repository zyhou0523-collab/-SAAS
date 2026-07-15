# WMS Stage 6.5 SRM Adapter Preview Report

## Implemented Scope

Stage 6.5 connects the SRM adapter preview to the WMS inbound draft service.

## APIs

- `POST /api/wms/adapters/srm/delivery-notices/preview-create-inbound-draft`
- Existing compatibility endpoint: `POST /api/wms/srm-adapter/inbound-drafts/preview`

## Behavior

- Converts SRM delivery notice DTO to a WMS inbound draft request.
- Creates or returns a WMS inbound draft.
- Preserves source fields: `sourceModule=SRM`, `sourceBusinessId`, `sourceBusinessNo`.
- Does not write SRM tables.
- Does not call SRM controllers.
- Does not mutate inventory balance.

## Smoke Result

Preview smoke passed:

- `/api/wms/adapters/srm/delivery-notices/preview-create-inbound-draft` returned a `DRAFT` WMS inbound draft.
- `/api/wms/srm-adapter/inbound-drafts/preview` returned a WMS inbound reference with `inboundStatus=DRAFT`.
- SRM dashboard smoke remained `code=0`.
