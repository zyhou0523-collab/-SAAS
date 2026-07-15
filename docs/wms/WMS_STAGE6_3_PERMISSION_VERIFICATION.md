# WMS Stage 6.3 Permission Verification

## Authorization Model

WMS continues to use the SaaS module authorization boundary:

- Module code: `WMS`
- Frontend permission: `wms:view`
- Tenant access header: `X-Tenant-Id`
- Platform super admin header: `X-Platform-Super-Admin`

## Runtime Results

| Scenario | Result |
| --- | --- |
| Tenant `T10001` accesses `/api/wms/warehouses` | Allowed, `code=0` |
| Tenant `T10002` accesses `/api/wms/warehouses` | Rejected, `code=403` |
| Tenant `T10001` accesses MDM material options | Allowed, `code=0` |
| SRM dashboard summary after WMS changes | Passed, `code=0` |

## Multi-Tenant Isolation

- WMS read model service filters rows by `tenantId`.
- The WMS guard rejects missing tenant unless `X-Platform-Super-Admin=true`.
- WMS disabled tenant `T10002` is rejected before read-model service access.

## Menu Verification

Stage 6.2 menu seed remains the authorization source for WMS navigation. Stage 6.3 did not alter SRM authorization, and SRM authorization does not imply WMS authorization.

