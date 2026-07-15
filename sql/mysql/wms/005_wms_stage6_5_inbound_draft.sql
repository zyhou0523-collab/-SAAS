-- WMS Stage 6.5 inbound draft and base-data command indexes.
-- Additive only. This script does not create inventory balance mutations or inventory ledger posting logic.

SET NAMES utf8mb4;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_warehouse' AND index_name = 'idx_wms_warehouse_stage65_write'
);
SET @sql := IF(@idx_exists = 0,
  'CREATE INDEX idx_wms_warehouse_stage65_write ON wms_warehouse (tenant_id, warehouse_code, status, del_flag)',
  'SELECT ''idx_wms_warehouse_stage65_write exists'''
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_area' AND index_name = 'idx_wms_area_stage65_write'
);
SET @sql := IF(@idx_exists = 0,
  'CREATE INDEX idx_wms_area_stage65_write ON wms_area (tenant_id, warehouse_code, area_code, status, del_flag)',
  'SELECT ''idx_wms_area_stage65_write exists'''
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_location' AND index_name = 'idx_wms_location_stage65_write'
);
SET @sql := IF(@idx_exists = 0,
  'CREATE INDEX idx_wms_location_stage65_write ON wms_location (tenant_id, warehouse_code, area_code, location_code, status, del_flag)',
  'SELECT ''idx_wms_location_stage65_write exists'''
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_inbound_order' AND index_name = 'idx_wms_inbound_stage65_source_idem'
);
SET @sql := IF(@idx_exists = 0,
  'CREATE INDEX idx_wms_inbound_stage65_source_idem ON wms_inbound_order (tenant_id, source_module, source_business_no, inbound_status, del_flag)',
  'SELECT ''idx_wms_inbound_stage65_source_idem exists'''
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @idx_exists := (
  SELECT COUNT(1) FROM information_schema.statistics
  WHERE table_schema = DATABASE() AND table_name = 'wms_inbound_order_line' AND index_name = 'idx_wms_inbound_line_stage65_header'
);
SET @sql := IF(@idx_exists = 0,
  'CREATE INDEX idx_wms_inbound_line_stage65_header ON wms_inbound_order_line (tenant_id, inbound_order_id, line_status, del_flag)',
  'SELECT ''idx_wms_inbound_line_stage65_header exists'''
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
