# SRM MySQL Baseline

This directory contains SRM V1 baseline SQL for Real Backend Mode.

## Files

- `001_srm_schema.sql`: SRM module config, dashboard config, supplier management, sourcing/quotation, purchase order, supplier confirmation, delivery notice, fulfillment, reconciliation, invoice, and generic event/log tables.
- `002_srm_init_data.sql`: tenant-level SRM module and dashboard widget config.
- `003_srm_demo_data.sql`: Alpha and Beta tenant dashboard demo data.
- `004_srm_supplier_demo_data.sql`: Alpha and Beta tenant supplier management demo data.
- `005_srm_sourcing_demo_data.sql`: representative inquiry, quotation, and price comparison demo data.
- `006_srm_purchase_order_demo_data.sql`: representative independent SRM purchase order and supplier confirmation demo data.
- `007_srm_delivery_notice_demo_data.sql`: representative independent SRM delivery notice / ASN and generic integration event demo data.
- `008_srm_fulfillment_reconciliation_invoice_demo_data.sql`: representative fulfillment result, reconciliation, and invoice demo data.
- `migration/V202607071700__srm_dashboard_baseline.sql`: migration entry for the dashboard schema baseline.
- `migration/V202607071830__srm_supplier_management_baseline.sql`: migration entry for supplier management baseline.
- `migration/V202607072030__srm_sourcing_quotation_baseline.sql`: migration entry for sourcing, quotation, and price comparison baseline.
- `migration/V202607080930__srm_purchase_order_confirmation_baseline.sql`: migration entry for independent purchase order and supplier confirmation baseline.
- `migration/V202607081130__srm_delivery_notice_baseline.sql`: migration entry for independent delivery notice / ASN and generic integration event baseline.
- `migration/V202607081430__srm_fulfillment_reconciliation_invoice_baseline.sql`: migration entry for fulfillment, reconciliation, and invoice baseline.

## Execution Order

```sql
SOURCE sql/mysql/srm/001_srm_schema.sql;
SOURCE sql/mysql/srm/002_srm_init_data.sql;
SOURCE sql/mysql/srm/003_srm_demo_data.sql;
SOURCE sql/mysql/srm/004_srm_supplier_demo_data.sql;
SOURCE sql/mysql/srm/005_srm_sourcing_demo_data.sql;
SOURCE sql/mysql/srm/006_srm_purchase_order_demo_data.sql;
SOURCE sql/mysql/srm/007_srm_delivery_notice_demo_data.sql;
SOURCE sql/mysql/srm/008_srm_fulfillment_reconciliation_invoice_demo_data.sql;
```

## Current Scope

This phase creates the SRM dashboard baseline, supplier management baseline, sourcing/quotation/price-comparison baseline, independent purchase order confirmation baseline, independent delivery notice / ASN baseline, and fulfillment/reconciliation/invoice baseline.

Supplier master data remains in `mdm_supplier`; material, unit, plant, warehouse, and receiving-location references remain in MDM. SRM must not duplicate these master data domains.

Purchase orders are SRM-owned business objects. The SQL intentionally avoids mandatory WMS fields such as `wms_order_id` or `wms_inbound_order_no`. External interaction is recorded through generic events and can later be consumed by the integration center, ERP, WMS, MES, or other modules according to customer authorization.

Delivery notices are also SRM-owned collaboration objects. `srm_delivery_notice` and `srm_delivery_notice_line` describe supplier delivery plans and ASN lines only; they do not create receiving, put-away, or inventory execution records. `srm_delivery_integration_log` records generic `DeliveryNoticeSubmitted` events that can later be routed by integration center rules.

Fulfillment results are generic SRM settlement inputs. `srm_fulfillment_result.fulfillment_source` supports `MANUAL`, `SUPPLIER`, `ERP`, `WMS`, `MES`, and `THIRD_PARTY`; WMS is only one possible source. Reconciliation must be generated from confirmed fulfillment results through `srm_reconciliation` and `srm_reconciliation_line`. Invoice registration is stored in `srm_invoice` and links back to reconciliation, with file center and ERP/SAP fields reserved.

## Rollback Guidance

For the fulfillment/reconciliation/invoice baseline, back up data first, then roll back in this order:

```sql
DROP TABLE IF EXISTS srm_invoice;
DROP TABLE IF EXISTS srm_reconciliation_line;
DROP TABLE IF EXISTS srm_reconciliation;
DROP TABLE IF EXISTS srm_fulfillment_result_line;
DROP TABLE IF EXISTS srm_fulfillment_result;
```
