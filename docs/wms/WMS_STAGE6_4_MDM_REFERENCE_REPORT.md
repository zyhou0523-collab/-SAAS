# WMS Stage 6.4 MDM Reference Report

## Implemented Reference Types

`WmsMdmReferenceFacadeImpl` supports:

- `plant`
- `storage-location`
- `material`
- `supplier`
- `customer`
- `warehouse`
- `area`
- `location`

## Tenant Isolation

Reference options filter by `tenantId`, `referenceType`, and optional keyword. Stage 6.4 tests cover tenant-scoped options for Tenant A and Tenant B.

## Resource References

`referencesFor(resource, tenantId)` maps read models to the related MDM option type:

| Resource | Reference type |
| --- | --- |
| `warehouses` | `plant` |
| `areas` | `warehouse` |
| `locations` | `area` |
| `inventories` | `material` |
| `inventory-transactions` | `material` |
| `sns` | `material` |
| `inbound-orders` | `supplier` |
| `outbound-orders` | `customer` |

## Boundary

Stage 6.4 still uses a facade contract. It does not copy MDM tables into WMS and does not add WMS-owned material, supplier, customer or plant master tables.

## Stage 6.5 Recommendation

Replace the static facade data with platform MDM read APIs or MDM mapper-backed queries while preserving the same `WmsMdmReferenceVO` contract.
