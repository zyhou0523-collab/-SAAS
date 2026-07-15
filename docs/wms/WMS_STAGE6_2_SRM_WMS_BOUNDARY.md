# WMS Stage 6.2 SRM-WMS Boundary

## Principle

SRM remains the sealed supplier collaboration module. WMS Stage 6.2 does not modify SRM order, delivery, fulfillment, reconciliation or invoice workflows.

## Reserved Integration Direction

| SRM Object | WMS Object | Direction | Stage 6.2 Status |
| --- | --- | --- | --- |
| Delivery notice | Inbound order | SRM to WMS | Field and table reference reserved |
| Delivery notice line | Inbound order line | SRM to WMS | Field and table reference reserved |
| Receipt result | Fulfillment result | WMS to SRM | Reserved for later adapter |
| Receipt exception | Fulfillment exception | WMS to SRM | Reserved for later adapter |
| Shipment confirmation | Delivery integration record | WMS to SRM | Reserved for later adapter |

## Database Boundary

WMS inbound tables reserve source references:

- `source_module`
- `source_order_id`
- `source_order_no`
- `source_line_id`

## API Boundary

No SRM controller is changed in this stage. Future integration should use a dedicated adapter or event bridge instead of direct cross-module writes from WMS into SRM tables.

