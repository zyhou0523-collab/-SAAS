# SRM MySQL Baseline

This directory contains SRM V1 baseline SQL for Real Backend Mode.

## Files

- `001_srm_schema.sql`: SRM module config, dashboard config, dashboard metric, supplier profile, qualification, contact, user binding, and admission record tables.
- `002_srm_init_data.sql`: tenant-level SRM module and dashboard widget config.
- `003_srm_demo_data.sql`: Alpha and Beta tenant dashboard demo data.
- `004_srm_supplier_demo_data.sql`: Alpha and Beta tenant supplier management demo data.
- `migration/V202607071700__srm_dashboard_baseline.sql`: migration entry for the dashboard schema baseline.
- `migration/V202607071830__srm_supplier_management_baseline.sql`: migration entry for supplier management baseline.

## Execution Order

```sql
SOURCE sql/mysql/srm/001_srm_schema.sql;
SOURCE sql/mysql/srm/002_srm_init_data.sql;
SOURCE sql/mysql/srm/003_srm_demo_data.sql;
SOURCE sql/mysql/srm/004_srm_supplier_demo_data.sql;
```

## Current Scope

This phase creates the SRM dashboard baseline and supplier management baseline. Supplier master data remains in `mdm_supplier`; SRM stores only business extension, admission, qualification, contact, and supplier-user binding data. Inquiry, quotation, purchase order, delivery, receipt, reconciliation, and invoice business tables remain reserved for later SRM phases.
