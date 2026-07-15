-- WMS Stage 6.5 MySQL validation queries.
-- Run only against a local development or integration schema after confirming SELECT DATABASE().

SELECT DATABASE() AS current_database;

SELECT table_name
FROM information_schema.tables
WHERE table_schema = DATABASE()
  AND table_name IN (
    'wms_warehouse',
    'wms_area',
    'wms_location',
    'wms_inventory',
    'wms_inventory_transaction',
    'wms_sn',
    'wms_inbound_order',
    'wms_inbound_order_line',
    'wms_outbound_order',
    'wms_outbound_order_line'
  )
ORDER BY table_name;

SELECT table_name, column_name
FROM information_schema.columns
WHERE table_schema = DATABASE()
  AND table_name LIKE 'wms_%'
  AND column_name = 'tenant_id'
ORDER BY table_name;

SELECT table_name, index_name
FROM information_schema.statistics
WHERE table_schema = DATABASE()
  AND table_name LIKE 'wms_%'
  AND index_name IN (
    'idx_wms_warehouse_read_model',
    'idx_wms_area_read_model',
    'idx_wms_location_read_model',
    'idx_wms_inventory_stage64_query',
    'idx_wms_inventory_txn_stage64_query',
    'idx_wms_sn_stage64_query',
    'idx_wms_inbound_stage64_query',
    'idx_wms_outbound_stage64_query',
    'idx_wms_warehouse_stage65_write',
    'idx_wms_area_stage65_write',
    'idx_wms_location_stage65_write',
    'idx_wms_inbound_stage65_source_idem',
    'idx_wms_inbound_line_stage65_header'
  )
ORDER BY table_name, index_name;

SELECT tenant_id, COUNT(1) AS warehouse_count
FROM wms_warehouse
WHERE del_flag = '0'
GROUP BY tenant_id
ORDER BY tenant_id;

SELECT tenant_id, source_module, source_business_no, inbound_status, COUNT(1) AS active_count
FROM wms_inbound_order
WHERE del_flag = '0'
GROUP BY tenant_id, source_module, source_business_no, inbound_status
ORDER BY tenant_id, source_module, source_business_no;
