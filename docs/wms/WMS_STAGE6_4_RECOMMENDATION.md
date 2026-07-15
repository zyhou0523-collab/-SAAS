# WMS Stage 6.4 Recommendation

## Recommended Branch

`codex/wms-stage6.4-persistence-and-srm-adapter`

## Recommended Scope

Stage 6.4 should move from contract/demo read models toward database-backed persistence and SRM adapter design, still without implementing complex inventory mutation.

## Recommended Tasks

1. Convert WMS Stage 6.2 and 6.3 SQL scripts into ordered Flyway migrations.
2. Implement database-backed mappers for WMS warehouse, area and location read models.
3. Implement database-backed mappers for inventory, inventory transaction and SN read models.
4. Add integration tests using a real test database profile.
5. Define SRM delivery notice to WMS inbound-order adapter with idempotency keys.
6. Add interface logging for `/api/wms/**`.
7. Replace frontend static WMS sample rows with API-backed loading states.
8. Add permission tests covering tenant module grant and menu visibility.

## Not Recommended Yet

- Do not implement inventory quantity mutation until read models and persistence tests are stable.
- Do not implement full inbound/outbound workflow closure yet.
- Do not merge the old WMS mobile application wholesale.

