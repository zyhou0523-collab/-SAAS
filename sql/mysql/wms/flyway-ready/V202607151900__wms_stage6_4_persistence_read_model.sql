-- Flyway-ready WMS Stage 6.4 persistence read-model migration.
-- This mirrors sql/mysql/wms/004_wms_stage6_4_persistence_indexes.sql with idempotent MySQL checks.
-- Additive only: no stock transaction procedure, no SRM table write, no MDM table copy.

SET NAMES utf8mb4;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_warehouse' AND index_name = 'idx_wms_warehouse_read_model'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_warehouse_read_model ON wms_warehouse (tenant_id, status, warehouse_code, update_time)', 'SELECT ''idx_wms_warehouse_read_model exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_area' AND index_name = 'idx_wms_area_read_model'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_area_read_model ON wms_area (tenant_id, warehouse_id, warehouse_code, status, update_time)', 'SELECT ''idx_wms_area_read_model exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_location' AND index_name = 'idx_wms_location_read_model'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_location_read_model ON wms_location (tenant_id, warehouse_id, area_id, warehouse_code, location_code, status, update_time)', 'SELECT ''idx_wms_location_read_model exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_inventory' AND index_name = 'idx_wms_inventory_stage64_query'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_inventory_stage64_query ON wms_inventory (tenant_id, warehouse_code, location_code, material_code, inventory_status, update_time)', 'SELECT ''idx_wms_inventory_stage64_query exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_inventory_transaction' AND index_name = 'idx_wms_inventory_txn_stage64_query'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_inventory_txn_stage64_query ON wms_inventory_transaction (tenant_id, warehouse_code, location_code, material_code, operate_time)', 'SELECT ''idx_wms_inventory_txn_stage64_query exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_sn' AND index_name = 'idx_wms_sn_stage64_query'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_sn_stage64_query ON wms_sn (tenant_id, warehouse_code, location_code, material_code, sn_status, update_time)', 'SELECT ''idx_wms_sn_stage64_query exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_inbound_order' AND index_name = 'idx_wms_inbound_stage64_query'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_inbound_stage64_query ON wms_inbound_order (tenant_id, warehouse_id, warehouse_code, supplier_code, inbound_status, expected_arrival_time)', 'SELECT ''idx_wms_inbound_stage64_query exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_outbound_order' AND index_name = 'idx_wms_outbound_stage64_query'
);
SET @sql := IF(@idx_exists = 0, 'CREATE INDEX idx_wms_outbound_stage64_query ON wms_outbound_order (tenant_id, warehouse_id, warehouse_code, customer_code, outbound_status, plan_ship_time)', 'SELECT ''idx_wms_outbound_stage64_query exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
