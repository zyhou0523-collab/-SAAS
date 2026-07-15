# WMS Stage 6.2 Known Issues

## Current Limitations

- WMS APIs return reserved contract data, not persisted business data.
- SQL scripts are delivered as WMS-specific scripts and are not yet added to the platform Flyway migration chain.
- Frontend WMS pages are skeleton pages and do not fetch live WMS data yet.
- Mobile WMS remains contract-only; old mobile app code is not merged.
- Permission seed reserves granular WMS permission codes, while the preview frontend continues to use `wms:view` to avoid breaking current demo roles.

## Integration Risks

- The exact MDM ownership boundary for warehouse, area and location operational attributes still needs confirmation.
- SRM to WMS delivery notice conversion needs idempotency and retry rules before implementation.
- Inventory transaction posting must be implemented with strong consistency rules and cannot be treated as a simple CRUD migration.
- Old WMS data import needs tenant mapping and duplicate-key strategy before any production migration.

## Next Checks

- Execute DDL in a clean MySQL schema.
- Start platform bootstrap and call WMS APIs through the running application.
- Verify module authorization with at least one WMS-enabled and one WMS-disabled tenant.

