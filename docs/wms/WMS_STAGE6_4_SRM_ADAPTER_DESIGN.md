# WMS Stage 6.4 SRM Adapter Design

## Design Goal

Stage 6.4 defines an SRM-WMS adapter contract for future delivery-notice integration without changing SRM sealed business code and without creating WMS inventory mutations.

## Added Contracts

Package: `com.supplychain.saas.module.wms.integration.srm`

- `SrmToWmsAdapter`
- `WmsToSrmAdapter`
- `SrmDeliveryNoticeToWmsInboundDraftDTO`
- `WmsReceiptResultToSrmDTO`
- `WmsInboundReferenceVO`
- `WmsReceiptReferenceVO`
- `SrmWmsAdapterContractService`

## Preview Endpoints

- `POST /api/wms/srm-adapter/inbound-drafts/preview`
- `POST /api/wms/srm-adapter/receipt-results/preview`

The endpoints are guarded by the WMS module authorization gate through `WmsBaseController`.

## Adapter Boundaries

- No direct SRM mapper dependency.
- No SRM controller changes.
- No SRM table writes.
- No WMS inbound order insert.
- No receipt posting.
- No inventory transaction write.

## Future Integration Flow

1. SRM delivery notice becomes an adapter request.
2. WMS validates tenant, warehouse, supplier and materials through platform references.
3. WMS creates an inbound draft only after Stage 6.5 write-safety rules are approved.
4. WMS receipt result is returned to SRM through an integration event/API after inventory posting rules exist.
