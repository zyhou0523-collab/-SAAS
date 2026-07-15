# WMS Stage 6 Remaining Todo

## P0 Must Do Before Any Stage 6.6 Work

1. Fix local MySQL login for either `root` or a dedicated development user.
2. Create or confirm the non-production schema `supply_chain_saas_dev`.
3. Create a local development account such as `supply_dev`.
4. Set local shell-only environment variables:
   - `PLATFORM_DB_URL`
   - `PLATFORM_DB_USER`
   - `PLATFORM_DB_PASSWORD`
5. Do not commit any real password or local configuration file.
6. Execute WMS SQL scripts `001` through `005` in order.
7. Execute `sql/mysql/wms/validation/stage6_5_mysql_validation.sql`.
8. Verify dev profile uses MySQL persistence repositories and mappers.
9. Verify preview profile still uses memory fallback.
10. Verify WMS tables, indexes, `tenant_id` columns, and menu permission seed data.
11. Verify T10001 and T10002 WMS authorization differences.
12. Verify WMS API smoke and SRM dashboard smoke.
13. Confirm no inventory balance mutation and no formal inventory ledger rows are generated.

## P1 Next Stage After P0 Gates Pass

1. Stage 6.6 receipt record and inbound confirmation contracts.
2. Receipt draft flow.
3. Receipt record APIs.
4. Receipt confirmation contracts.
5. Partial receipt and full receipt state preparation.
6. SN collection contracts.
7. Inventory mutation guardrails.

## P2 Later WMS Core Engine

1. Stage 6.7 inventory transaction engine V1.
2. Inventory increase after inbound confirmation.
3. Formal inventory ledger generation.
4. Formal SN inbound binding.
5. Idempotency controls and transaction rollback.

## P3 Outbound Flow

1. Stage 6.8 outbound main flow.
2. Inventory allocation.
3. Picking.
4. Shipment.
5. Inventory deduction.
6. SN outbound.

## P4 Later Expansion

1. Stage 6.9 SRM-WMS linkage hardening.
2. Stage 6.10 mobile WMS migration.
3. Stage 6.11 import/export, logs, and demo data.
4. Stage 6.12 WMS V1.0 acceptance and release sealing.
