# SRM MySQL Baseline

This directory contains SRM V1 baseline SQL for Real Backend Mode.

## Files

- `001_srm_schema.sql`: SRM module config, dashboard config, dashboard metric, supplier profile, qualification, contact, user binding, and admission record tables.
- `002_srm_init_data.sql`: tenant-level SRM module and dashboard widget config.
- `003_srm_demo_data.sql`: Alpha and Beta tenant dashboard demo data.
- `004_srm_supplier_demo_data.sql`: Alpha and Beta tenant supplier management demo data.
- `005_srm_sourcing_demo_data.sql`: representative inquiry, quotation, and price comparison demo data.
- `migration/V202607071700__srm_dashboard_baseline.sql`: migration entry for the dashboard schema baseline.
- `migration/V202607071830__srm_supplier_management_baseline.sql`: migration entry for supplier management baseline.
- `migration/V202607072030__srm_sourcing_quotation_baseline.sql`: migration entry for sourcing, quotation, and price comparison baseline.

## Execution Order

```sql
SOURCE sql/mysql/srm/001_srm_schema.sql;
SOURCE sql/mysql/srm/002_srm_init_data.sql;
SOURCE sql/mysql/srm/003_srm_demo_data.sql;
SOURCE sql/mysql/srm/004_srm_supplier_demo_data.sql;
SOURCE sql/mysql/srm/005_srm_sourcing_demo_data.sql;
```

## Current Scope

This phase creates the SRM dashboard baseline, supplier management baseline, and sourcing/quotation/price-comparison baseline. Supplier master data remains in `mdm_supplier`; material, unit, plant, and warehouse data remain in MDM. Purchase order, delivery, receipt, reconciliation, and invoice business tables remain reserved for later SRM phases.
