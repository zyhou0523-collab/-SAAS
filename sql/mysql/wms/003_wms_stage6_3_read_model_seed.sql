-- WMS Stage 6.3 read-model recommended indexes and demo seed data.
-- Additive only. No inventory mutation procedure or SRM/MDM table change is included.

SET NAMES utf8mb4;

-- Recommended read indexes for Flyway conversion after DBA review:
-- idx_wms_warehouse_mdm_ref: wms_warehouse (tenant_id, mdm_warehouse_id)
-- idx_wms_inventory_query: wms_inventory (tenant_id, warehouse_code, material_code, inventory_status)
-- idx_wms_inventory_transaction_time: wms_inventory_transaction (tenant_id, operate_time)
-- idx_wms_sn_query: wms_sn (tenant_id, material_code, warehouse_code, sn_status)
-- idx_wms_inbound_query: wms_inbound_order (tenant_id, warehouse_code, supplier_code, inbound_status, expected_arrival_time)
-- idx_wms_outbound_query: wms_outbound_order (tenant_id, warehouse_code, customer_code, outbound_status, plan_ship_time)

INSERT INTO wms_warehouse
  (tenant_id, mdm_warehouse_id, warehouse_code, warehouse_name, warehouse_type, status, create_by, remark)
VALUES
  ('T10001', 'WH-A-RAW', 'WH-A-RAW', 'Raw Material Warehouse', 'RAW', 'ENABLED', 'stage6.3', 'MDM warehouse reference demo'),
  ('T10001', 'WH-A-FG', 'WH-A-FG', 'Finished Goods Warehouse', 'FG', 'ENABLED', 'stage6.3', 'MDM warehouse reference demo')
ON DUPLICATE KEY UPDATE warehouse_name = VALUES(warehouse_name), status = VALUES(status), remark = VALUES(remark);

INSERT INTO wms_area
  (tenant_id, warehouse_code, area_code, area_name, area_type, status, create_by, remark)
VALUES
  ('T10001', 'WH-A-RAW', 'RCV', 'Receiving Area', 'RECEIVING', 'ENABLED', 'stage6.3', 'Read-model demo'),
  ('T10001', 'WH-A-FG', 'FG-A', 'Finished Goods Area', 'STORAGE', 'ENABLED', 'stage6.3', 'Read-model demo')
ON DUPLICATE KEY UPDATE area_name = VALUES(area_name), status = VALUES(status), remark = VALUES(remark);

INSERT INTO wms_location
  (tenant_id, warehouse_code, area_code, location_code, location_name, location_type, frozen_flag, status, create_by, remark)
VALUES
  ('T10001', 'WH-A-RAW', 'RCV', 'RCV-01', 'Receiving Dock 01', 'DOCK', 0, 'ENABLED', 'stage6.3', 'Read-model demo'),
  ('T10001', 'WH-A-FG', 'FG-A', 'FG-01', 'Finished Goods Location 01', 'STORAGE', 0, 'ENABLED', 'stage6.3', 'Read-model demo')
ON DUPLICATE KEY UPDATE location_name = VALUES(location_name), status = VALUES(status), remark = VALUES(remark);

INSERT INTO wms_inventory
  (tenant_id, warehouse_code, location_code, material_id, material_code, batch_no, inventory_status, total_qty, available_qty, allocated_qty, frozen_qty, create_by, remark)
VALUES
  ('T10001', 'WH-A-RAW', 'RCV-01', 'MAT-A-1001', 'RM-STEEL-01', 'BATCH-202607', 'QUALIFIED', 1200, 1100, 100, 0, 'stage6.3', 'Read-model demo only')
ON DUPLICATE KEY UPDATE total_qty = VALUES(total_qty), available_qty = VALUES(available_qty), allocated_qty = VALUES(allocated_qty), frozen_qty = VALUES(frozen_qty), remark = VALUES(remark);

INSERT INTO wms_inventory_transaction
  (tenant_id, transaction_no, transaction_type, business_type, business_id, business_no, material_code, warehouse_code, location_code, qty, before_qty, after_qty, operator, operate_time, create_by, remark)
VALUES
  ('T10001', 'TXN-A-001', 'IN', 'SRM_RECEIPT', 'DN-A-001', 'DN-A-001', 'RM-STEEL-01', 'WH-A-RAW', 'RCV-01', 100, 1100, 1200, 'stage6.3', '2026-07-15 09:00:00', 'stage6.3', 'Read-only ledger demo')
ON DUPLICATE KEY UPDATE qty = VALUES(qty), before_qty = VALUES(before_qty), after_qty = VALUES(after_qty), remark = VALUES(remark);

INSERT INTO wms_sn
  (tenant_id, sn_code, material_code, warehouse_code, location_code, inbound_order_no, sn_status, create_by, remark)
VALUES
  ('T10001', 'SN-A-0001', 'FG-PUMP-01', 'WH-A-FG', 'FG-01', 'INB-A-001', 'IN_STOCK', 'stage6.3', 'SN read-model demo')
ON DUPLICATE KEY UPDATE sn_status = VALUES(sn_status), warehouse_code = VALUES(warehouse_code), location_code = VALUES(location_code), remark = VALUES(remark);

INSERT INTO wms_inbound_order
  (tenant_id, inbound_order_no, source_module, source_system, source_business_id, source_business_no, supplier_id, supplier_code, warehouse_code, inbound_type, inbound_status, expected_arrival_time, create_by, remark)
VALUES
  ('T10001', 'INB-A-001', 'SRM', 'SAAS-SRM', 'DN-A-001', 'DN-A-001', 'SUP-A-001', 'SUP-ALPHA', 'WH-A-RAW', 'PURCHASE_RECEIVE', 'CREATED', '2026-07-15 10:00:00', 'stage6.3', 'SRM source reference demo only')
ON DUPLICATE KEY UPDATE inbound_status = VALUES(inbound_status), expected_arrival_time = VALUES(expected_arrival_time), remark = VALUES(remark);

INSERT INTO wms_outbound_order
  (tenant_id, outbound_order_no, source_module, source_system, source_business_id, source_business_no, customer_id, customer_code, warehouse_code, outbound_type, outbound_status, plan_ship_time, create_by, remark)
VALUES
  ('T10001', 'OUT-A-001', 'OMS', 'SAAS-OMS', 'SO-A-001', 'SO-A-001', 'CUS-A-001', 'CUS-BETA', 'WH-A-FG', 'SALES_SHIP', 'CREATED', '2026-07-16 14:00:00', 'stage6.3', 'Customer source reference demo only')
ON DUPLICATE KEY UPDATE outbound_status = VALUES(outbound_status), plan_ship_time = VALUES(plan_ship_time), remark = VALUES(remark);
