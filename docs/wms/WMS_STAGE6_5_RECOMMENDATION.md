# WMS Stage 6.5 Recommendation

## Recommended Branch

`codex/wms-stage6.5-persistence-validation-and-inbound-draft`

## Recommended Scope

1. Execute WMS Stage 6.2 to 6.4 SQL in a real MySQL integration schema.
2. Validate `WmsPersistenceReadModelRepository` against seeded MySQL data.
3. Add integration tests for the 8 read-model APIs with real mapper execution.
4. Replace static MDM reference facade data with platform MDM read APIs or mapper-backed queries.
5. Promote SRM delivery notice to WMS inbound draft creation behind an explicit idempotency key.
6. Add WMS inbound draft tables or status fields only after write-safety review.
7. Keep receipt posting and inventory mutation out of scope until inventory transaction locking is designed.

## Entry Criteria

- Stage 6.4 branch merged or accepted as baseline.
- DBA accepts `004_wms_stage6_4_persistence_indexes.sql` or its Flyway-ready equivalent.
- Product confirms inbound draft fields required by SRM delivery notice.
- Platform owner confirms module authorization and tenant context rules for write APIs.

## Non-Scope For Stage 6.5

- Mobile WMS migration.
- Full inbound receipt posting.
- Inventory deduction.
- Outbound shipment posting.
- SRM sealed business flow refactor.
