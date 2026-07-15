# WMS Stage 6.3 MDM Integration Design

## Principle

WMS does not copy MDM tables. WMS read models keep only reference IDs, codes and display snapshots needed by warehouse execution screens.

## Reference Facade

Stage 6.3 adds:

- `WmsMdmReferenceFacade`
- `WmsMdmReferenceFacadeImpl`
- `WmsMdmReferenceVO`

The facade is a contract adapter. It can later be wired to real MDM query services without changing WMS page/API contracts.

## Reference Types

| Reference Type | WMS Usage |
| --- | --- |
| `plant` | WMS warehouse references MDM plant |
| `storage-location` | WMS warehouse references inventory storage location |
| `warehouse` | Area and location dropdowns |
| `area` | Location dropdowns |
| `location` | Inventory and operation display |
| `material` | Inventory, inbound, outbound and SN display |
| `supplier` | Inbound source reference |
| `customer` | Outbound source reference |

## API

- `GET /api/wms/reference/options/{referenceType}?keyword=...`
- `GET /api/wms/reference/status/{resource}`

## Boundary

- MDM remains the source of truth for master data.
- WMS read models expose reference snapshots for display and query only.
- If MDM is unavailable, WMS can return an empty option list without affecting SRM.

