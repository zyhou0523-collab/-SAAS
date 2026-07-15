# WMS Stage 6.3 Migration Recommendation

## Recommended Branch

`codex/wms-stage6.3-read-model-and-mdm-integration`

## Recommended Scope

Stage 6.3 should implement real read models and MDM integration while still avoiding full inventory mutations.

## Task List

1. Add Flyway migrations for WMS schema and menu permission seeds in the platform migration sequence.
2. Implement warehouse, area and location read APIs with tenant filtering and MDM mapping.
3. Implement inbound order and receipt read APIs using Stage 6.2 contracts.
4. Add API tests for WMS-enabled tenant, WMS-disabled tenant and platform super admin access.
5. Add frontend API calls for WMS list/detail pages.
6. Add integration logs for WMS contract APIs.
7. Define SRM delivery notice to WMS inbound order adapter design, including idempotency keys.
8. Prepare old WMS table-to-new WMS table data mapping.

## Not Recommended Yet

- Do not implement inventory posting, allocation, pick confirmation or shipment confirmation before schema and MDM read models are verified.
- Do not merge the old WMS mobile app wholesale.
- Do not write directly into SRM tables from WMS.

