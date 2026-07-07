# MySQL Baseline

This directory contains the RuoYi-compatible MySQL baseline requested before SRM development.

## Files

- `001_schema.sql`: `sys_*` platform tables and tenant-scoped `mdm_*` tables.
- `002_init_data.sql`: platform packages, menus, dictionaries, and platform config.
- `003_demo_data.sql`: two demo tenants, users, roles, code rules, and MDM demo data.
- `migration/V202607071400__ruoyi_compatible_baseline_marker.sql`: migration marker for this stage.
- `rollback/R202607071400__drop_ruoyi_compatible_baseline.sql`: development/test rollback script.

## Execution Order

```sql
SOURCE backend/sql/mysql/001_schema.sql;
SOURCE backend/sql/mysql/002_init_data.sql;
SOURCE backend/sql/mysql/003_demo_data.sql;
```

## Current Runtime Note

The current Spring Boot skeleton still keeps the existing `platform_*` SQL baseline under `backend/sql/migration` and the mock-memory preview under `frontend/scripts/preview-api.mjs`.

Do not switch Docker initialization to this `sys_*` baseline until the backend mappers and services are aligned to the selected table naming convention and verified against MySQL.
