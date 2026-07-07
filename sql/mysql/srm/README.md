# SRM MySQL Baseline

This directory contains SRM V1 dashboard baseline SQL for Real Backend Mode.

## Files

- `001_srm_schema.sql`: SRM module config, dashboard config, and dashboard demo metric tables.
- `002_srm_init_data.sql`: tenant-level SRM module and dashboard widget config.
- `003_srm_demo_data.sql`: Alpha and Beta tenant dashboard demo data.
- `migration/V202607071700__srm_dashboard_baseline.sql`: migration entry for the dashboard schema baseline.

## Execution Order

```sql
SOURCE sql/mysql/srm/001_srm_schema.sql;
SOURCE sql/mysql/srm/002_srm_init_data.sql;
SOURCE sql/mysql/srm/003_srm_demo_data.sql;
```

## Current Scope

This phase only creates SRM dashboard baseline tables. Supplier, inquiry, quotation, purchase order, delivery, receipt, reconciliation, and invoice business tables remain reserved for later SRM phases.
