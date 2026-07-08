-- SRM purchase order and supplier confirmation demo data.
-- Demonstrates independent SRM purchase orders without WMS document coupling.

SET NAMES utf8mb4;

INSERT INTO srm_purchase_order
(tenant_id, purchase_order_id, po_no, source_type, source_inquiry_id, source_quotation_id, source_price_compare_id, supplier_id, po_status, confirm_status, integration_status, order_date, required_delivery_date, currency, target_plant_id, target_warehouse_id, receive_address, owner, total_untaxed_amount, total_tax_amount, total_tax_included_amount, create_by, update_by, remark)
VALUES
('T10001', 610001, 'PO-A-202607-001', 'MANUAL', NULL, NULL, NULL, '111001', 'DRAFT', 'PENDING', 'NO_NEED', '2026-07-08', '2026-08-12', 'CNY', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 131560.00, 17102.80, 148662.80, 'alpha_buyer', 'alpha_buyer', '手工创建采购订单'),
('T10001', 610002, 'PO-A-202607-002', 'PRICE_COMPARE', 210002, 310002, 1, '111001', 'PENDING_CONFIRM', 'PENDING', 'PENDING_SYNC', '2026-07-09', '2026-08-13', 'CNY', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 139060.00, 18077.80, 157137.80, 'alpha_buyer', 'alpha_buyer', '由价格对比结果生成'),
('T10001', 610003, 'PO-A-202607-003', 'PRICE_COMPARE', 210002, 310002, 1, '111001', 'CONFIRMED', 'ACCEPTED', 'SYNCED', '2026-07-10', '2026-08-14', 'CNY', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 131672.00, 17117.36, 148789.36, 'alpha_buyer', 'alpha_supplier', '供应商已接受'),
('T10002', 620001, 'PO-B-202607-001', 'MANUAL', NULL, NULL, NULL, '121001', 'PENDING_CONFIRM', 'PENDING', 'PENDING_SYNC', '2026-07-08', '2026-08-12', 'CNY', '124001', '125001', '深圳制造工厂综合收货区', 'beta_buyer', 151900.00, 19747.00, 171647.00, 'beta_buyer', 'beta_buyer', '手工创建采购订单'),
('T10002', 620002, 'PO-B-202607-002', 'PRICE_COMPARE', 220002, 320002, 3, '121001', 'PARTIAL_CONFIRMED', 'PARTIAL_ACCEPTED', 'PENDING_SYNC', '2026-07-09', '2026-08-13', 'CNY', '124001', '125001', '深圳制造工厂综合收货区', 'beta_buyer', 160120.00, 20815.60, 180935.60, 'beta_buyer', 'beta_supplier', '供应商部分接受')
ON DUPLICATE KEY UPDATE update_time = CURRENT_TIMESTAMP;

INSERT IGNORE INTO srm_purchase_order_line
(tenant_id, purchase_order_line_id, purchase_order_id, line_no, material_id, material_code, material_name, material_spec, unit_id, unit_code, order_qty, confirmed_qty, planned_delivery_qty, completed_delivery_qty, unit_price, tax_rate, untaxed_amount, tax_amount, tax_included_amount, currency, delivery_date, target_plant_id, target_warehouse_id, receive_address, create_by, update_by, remark)
VALUES
('T10001', 710001, 610001, 10, '113001', 'GT3-10KD1R11004', 'GT3 inverter', '标准量产规格', '110001', 'PCS', 102, 0, 0, 0, 983.000000, 0.1300, 100266.00, 13034.58, 113300.58, 'CNY', '2026-08-12', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 710002, 610001, 20, '113002', 'SP-BMS-001', 'BMS controller', '配套组件规格', '110001', 'PCS', 61, 0, 0, 0, 422.000000, 0.1300, 25742.00, 3346.46, 29088.46, 'CNY', '2026-08-17', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 710003, 610002, 10, '113001', 'GT3-10KD1R11004', 'GT3 inverter', '标准量产规格', '110001', 'PCS', 104, 0, 0, 0, 986.000000, 0.1300, 102544.00, 13330.72, 115874.72, 'CNY', '2026-08-13', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 710004, 610002, 20, '113002', 'SP-BMS-001', 'BMS controller', '配套组件规格', '110001', 'PCS', 62, 0, 0, 0, 424.000000, 0.1300, 26288.00, 3417.44, 29705.44, 'CNY', '2026-08-18', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 'alpha_buyer', ''),
('T10002', 720001, 620001, 10, '123001', 'GT3-10KD1R11004', 'GT3 inverter', '标准量产规格', '120001', 'PCS', 102, 0, 0, 0, 983.000000, 0.1300, 100266.00, 13034.58, 113300.58, 'CNY', '2026-08-12', '124001', '125001', '深圳制造工厂综合收货区', 'beta_buyer', 'beta_buyer', ''),
('T10002', 720002, 620001, 20, '123002', 'SP-CABLE-001', 'High voltage cable', '配套组件规格', '120001', 'PCS', 61, 0, 0, 0, 422.000000, 0.1300, 25742.00, 3346.46, 29088.46, 'CNY', '2026-08-17', '124001', '125001', '深圳制造工厂综合收货区', 'beta_buyer', 'beta_buyer', '');

INSERT IGNORE INTO srm_purchase_order_line
(tenant_id, purchase_order_line_id, purchase_order_id, line_no, material_id, material_code, material_name, material_spec, unit_id, unit_code, order_qty, confirmed_qty, planned_delivery_qty, completed_delivery_qty, unit_price, tax_rate, untaxed_amount, tax_amount, tax_included_amount, currency, delivery_date, target_plant_id, target_warehouse_id, receive_address, create_by, update_by, remark)
VALUES
('T10001', 710005, 610003, 10, '113001', 'GT3-10KD1R11004', 'GT3 inverter', '标准量产规格', '110001', 'PCS', 106, 106, 0, 0, 989.000000, 0.1300, 104834.00, 13628.42, 118462.42, 'CNY', '2026-08-14', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 'alpha_supplier', ''),
('T10001', 710006, 610003, 20, '113002', 'SP-BMS-001', 'BMS controller', '配套组件规格', '110001', 'PCS', 63, 63, 0, 0, 426.000000, 0.1300, 26838.00, 3488.94, 30326.94, 'CNY', '2026-08-19', '114001', '115001', '杭州制造工厂一号收货门', 'alpha_buyer', 'alpha_supplier', ''),
('T10002', 720003, 620002, 10, '123001', 'GT3-10KD1R11004', 'GT3 inverter', '标准量产规格', '120001', 'PCS', 104, 72.8, 0, 0, 986.000000, 0.1300, 102544.00, 13330.72, 115874.72, 'CNY', '2026-08-13', '124001', '125001', '深圳制造工厂综合收货区', 'beta_buyer', 'beta_supplier', ''),
('T10002', 720004, 620002, 20, '123002', 'SP-CABLE-001', 'High voltage cable', '配套组件规格', '120001', 'PCS', 62, 43.4, 0, 0, 424.000000, 0.1300, 26288.00, 3417.44, 29705.44, 'CNY', '2026-08-18', '124001', '125001', '深圳制造工厂综合收货区', 'beta_buyer', 'beta_supplier', '');

INSERT IGNORE INTO srm_order_confirm
(tenant_id, confirm_id, purchase_order_id, supplier_id, confirm_status, confirmed_qty, expected_delivery_date, confirm_remark, confirm_by, confirm_time, create_by, update_by, remark)
VALUES
('T10001', 810002, 610002, '111001', 'PENDING', 0, '2026-08-13', '等待供应商确认', 'alpha_supplier', NULL, 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 810003, 610003, '111001', 'ACCEPTED', 169, '2026-08-14', '供应商接受全部订单行', 'alpha_supplier', '2026-07-10 15:20:00', 'alpha_buyer', 'alpha_supplier', ''),
('T10002', 820001, 620001, '121001', 'PENDING', 0, '2026-08-12', '等待供应商确认', 'beta_supplier', NULL, 'beta_buyer', 'beta_buyer', ''),
('T10002', 820002, 620002, '121001', 'PARTIAL_ACCEPTED', 117, '2026-08-13', '供应商部分接受', 'beta_supplier', '2026-07-09 15:20:00', 'beta_buyer', 'beta_supplier', '');

INSERT IGNORE INTO srm_order_change_record
(tenant_id, change_record_id, purchase_order_id, change_type, before_value, after_value, operator, operate_time, create_by, update_by, remark)
VALUES
('T10001', 910001, 610002, 'PUBLISH', 'DRAFT', 'PENDING_CONFIRM', 'alpha_buyer', '2026-07-09 10:00:00', 'alpha_buyer', 'alpha_buyer', '发布采购订单'),
('T10001', 910002, 610003, 'CONFIRM', 'PENDING_CONFIRM', 'CONFIRMED', 'alpha_supplier', '2026-07-10 15:20:00', 'alpha_supplier', 'alpha_supplier', '供应商确认采购订单'),
('T10002', 920001, 620001, 'PUBLISH', 'DRAFT', 'PENDING_CONFIRM', 'beta_buyer', '2026-07-08 10:00:00', 'beta_buyer', 'beta_buyer', '发布采购订单'),
('T10002', 920002, 620002, 'CONFIRM', 'PENDING_CONFIRM', 'PARTIAL_CONFIRMED', 'beta_supplier', '2026-07-09 15:20:00', 'beta_supplier', 'beta_supplier', '供应商部分确认采购订单');

INSERT IGNORE INTO srm_purchase_order_event
(tenant_id, event_id, purchase_order_id, event_type, event_status, integration_status, target_system, event_payload_summary, emit_by, emit_time, create_by, update_by, remark)
VALUES
('T10001', 1010001, 610002, 'PurchaseOrderPublished', 'PENDING_SYNC', 'PENDING_SYNC', 'INTEGRATION_CENTER', '通用采购订单发布事件，不绑定 WMS 单据。', 'alpha_buyer', '2026-07-09 10:01:00', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 1010002, 610003, 'PurchaseOrderConfirmed', 'SYNCED', 'SYNCED', 'ERP_GATEWAY', '通用采购订单确认事件，可由集成中心转发。', 'alpha_supplier', '2026-07-10 15:22:00', 'alpha_supplier', 'alpha_supplier', ''),
('T10002', 1020001, 620001, 'PurchaseOrderPublished', 'PENDING_SYNC', 'PENDING_SYNC', 'INTEGRATION_CENTER', '通用采购订单发布事件，不绑定 WMS 单据。', 'beta_buyer', '2026-07-08 10:01:00', 'beta_buyer', 'beta_buyer', ''),
('T10002', 1020002, 620002, 'PurchaseOrderConfirmed', 'PENDING_SYNC', 'PENDING_SYNC', 'INTEGRATION_CENTER', '通用采购订单确认事件，可由集成中心转发。', 'beta_supplier', '2026-07-09 15:22:00', 'beta_supplier', 'beta_supplier', '');
