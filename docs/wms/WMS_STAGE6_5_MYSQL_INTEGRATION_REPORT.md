# WMS Stage 6.5 MySQL Integration Report

## Baseline

- Branch: `codex/wms-stage6.5-persistence-validation-and-inbound-draft`
- Base commit: `58fab672530d0fef295f1f5bbaf689c4a59d5992`
- Local profiles inspected: `application-dev.yml`, `application-test.yml`, `application-prod.yml`

## Database Configuration Found

- Dev URL default: `jdbc:mysql://localhost:3306/supply_chain_saas`
- Test URL default: `jdbc:mysql://localhost:3306/supply_chain_saas_test`
- Dev/Test user default: `root`
- Dev/Test password default: `change-me-local`
- Historical docs also mention `supply_chain_saas_dev`, but current `application-dev.yml` defaults to `supply_chain_saas`.

## Actual MySQL Result

MySQL service status:

- `MYSQL80`: Running
- `Redis`: Running

Connection checks:

- `mysqladmin ping -h 127.0.0.1 -P 3306 -u root`: failed with access denied.
- `mysqladmin ping -h 127.0.0.1 -P 3306 -u root -pchange-me-local`: failed with access denied.
- `mysql -h 127.0.0.1 -P 3306 -u root -pchange-me-local ...`: failed with `ERROR 1045 (28000)`.

Because the local MySQL credential was not available, Stage 6.5 did not execute DDL against MySQL. No production database was contacted.

## Scripts Prepared For Execution

1. `sql/mysql/wms/001_wms_stage6_2_schema.sql`
2. `sql/mysql/wms/002_wms_stage6_2_menu_permission_seed.sql`
3. `sql/mysql/wms/003_wms_stage6_3_read_model_seed.sql`
4. `sql/mysql/wms/004_wms_stage6_4_persistence_indexes.sql`
5. `sql/mysql/wms/005_wms_stage6_5_inbound_draft.sql`
6. `sql/mysql/wms/flyway-ready/V202607151900__wms_stage6_4_persistence_read_model.sql`
7. `sql/mysql/wms/flyway-ready/V202607152100__wms_stage6_5_inbound_draft.sql`
8. `sql/mysql/wms/validation/stage6_5_mysql_validation.sql`

## Reproducible Next Steps

1. Confirm the intended local database name before DDL: `SELECT DATABASE();`
2. Create or select a non-production schema such as `supply_chain_saas` or `supply_chain_saas_dev`.
3. Provide a valid local MySQL user/password through `PLATFORM_DB_URL`, `PLATFORM_DB_USER`, `PLATFORM_DB_PASSWORD`.
4. Execute scripts `001` to `005` in order.
5. Re-run `stage6_5_mysql_validation.sql` and archive the table/index result.
