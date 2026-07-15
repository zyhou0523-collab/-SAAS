# WMS Stage 6.6 Updated Recommendation

## Recommendation

Do not start Stage 6.6 inventory-adjacent work until the local MySQL credential blocker is resolved and WMS SQL `001`-`005` has been executed in a non-production schema.

## Required Before Stage 6.6

1. Create or confirm `supply_chain_saas_dev`.
2. Create a local development MySQL user without committing the password.
3. Execute WMS SQL scripts `001` through `005`.
4. Execute `sql/mysql/wms/validation/stage6_5_mysql_validation.sql`.
5. Archive table/index/tenant/menu seed evidence.
6. Run dev profile smoke for WMS read, base-data write, inbound draft and SRM dashboard.

## Recommended Stage 6.6 Scope After Gate Passes

1. Receipt contract APIs without inventory posting.
2. Explicit inventory mutation guardrails and error codes.
3. MDM-backed option queries replacing static reference data.
4. MySQL-backed integration tests for WMS base data and inbound draft flows.
5. WMS command audit logging and interface log hooks.

## Still Out Of Scope

- Inventory balance increase.
- Inventory balance deduction.
- Formal inventory ledger posting.
- Full receipt close loop.
- Full outbound close loop.
- Mobile WMS migration.
- SRM sealed flow refactor.
