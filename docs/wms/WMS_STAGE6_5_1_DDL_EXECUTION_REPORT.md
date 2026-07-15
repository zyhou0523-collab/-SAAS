# WMS Stage 6.5.1 DDL Execution Report

## Execution Status

WMS DDL execution was not performed because local MySQL authentication failed
again in the Stage 6.5.1 re-run on 2026-07-15.

No production database was contacted. No DDL was run against an unknown or unconfirmed database.

## Intended Local Database

The current application dev profile defaults to `supply_chain_saas`. Historical real-backend documentation also references `supply_chain_saas_dev`.

For Stage 6.5.1, the recommended integration database is:

- `supply_chain_saas_dev`

This keeps WMS DDL verification separate from any shared local demo database.

## Scripts To Execute After Credential Repair

Execute in order after confirming `SELECT DATABASE();` returns the intended local development schema:

1. `sql/mysql/wms/001_wms_stage6_2_schema.sql`
2. `sql/mysql/wms/002_wms_stage6_2_menu_permission_seed.sql`
3. `sql/mysql/wms/003_wms_stage6_3_read_model_seed.sql`
4. `sql/mysql/wms/004_wms_stage6_4_persistence_indexes.sql`
5. `sql/mysql/wms/005_wms_stage6_5_inbound_draft.sql`
6. `sql/mysql/wms/validation/stage6_5_mysql_validation.sql`

Flyway-ready scripts prepared:

- `sql/mysql/wms/flyway-ready/V202607151900__wms_stage6_4_persistence_read_model.sql`
- `sql/mysql/wms/flyway-ready/V202607152100__wms_stage6_5_inbound_draft.sql`

## Idempotency Notes

- Stage 6.2 table script uses `CREATE TABLE IF NOT EXISTS`.
- Stage 6.2/6.3 seed scripts use idempotent insert/update patterns where currently available.
- Stage 6.4 and 6.5 index scripts check `information_schema.statistics` before creating indexes.
- Real idempotency execution was not verified because the database login was not available.

## Not Verified Due To Credential Blocker

- WMS core table creation.
- `tenant_id` column coverage in the actual schema.
- WMS read-model indexes.
- WMS Stage 6.5 base-data/inbound-draft indexes.
- Menu permission seed data.
- Tenant demo data boundary.
- T10001/T10002 authorization seed rows in the actual MySQL schema.
- Formal absence of inventory balance and inventory ledger rows in MySQL.

## Verification Queries

Use `sql/mysql/wms/validation/stage6_5_mysql_validation.sql` after DDL execution to verify:

- current database name
- required WMS tables
- `tenant_id` columns
- Stage 6.4 and Stage 6.5 indexes
- tenant-scoped WMS warehouse data
- inbound source idempotency grouping
