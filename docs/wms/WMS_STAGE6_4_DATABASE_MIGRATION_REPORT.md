# WMS Stage 6.4 Database Migration Report

## Scripts Added

- `sql/mysql/wms/004_wms_stage6_4_persistence_indexes.sql`
- `sql/mysql/wms/flyway-ready/V202607151900__wms_stage6_4_persistence_read_model.sql`

## Migration Nature

Both scripts are additive and index-only. They do not create inventory mutation procedures, do not update SRM tables, and do not copy MDM master data.

## Index Coverage

| Table | New index |
| --- | --- |
| `wms_warehouse` | `idx_wms_warehouse_read_model` |
| `wms_area` | `idx_wms_area_read_model` |
| `wms_location` | `idx_wms_location_read_model` |
| `wms_inventory` | `idx_wms_inventory_stage64_query` |
| `wms_inventory_transaction` | `idx_wms_inventory_txn_stage64_query` |
| `wms_sn` | `idx_wms_sn_stage64_query` |
| `wms_inbound_order` | `idx_wms_inbound_stage64_query` |
| `wms_outbound_order` | `idx_wms_outbound_stage64_query` |

## Repeatability

The scripts use `information_schema.statistics` checks before each `CREATE INDEX`, so they can be rerun during DBA review without failing on duplicate index names.

## Flyway Readiness

The Flyway-ready script follows the existing date-versioned migration style used in the repository. It should be reviewed by DBA before being copied into the formal platform migration chain.

## Remaining Database Work

- Execute DDL in an integration database.
- Add explain-plan evidence for the 8 read-model APIs.
- Decide whether line-table aggregations should be summarized or split into dedicated line APIs in Stage 6.5.
