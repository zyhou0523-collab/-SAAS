-- SRM delivery notice / ASN demo data.
-- Demonstrates delivery collaboration as an SRM-owned object, independent from receiving, put-away, and inventory execution.

SET NAMES utf8mb4;

INSERT INTO srm_delivery_notice
(tenant_id, delivery_notice_id, delivery_notice_no, supplier_id, supplier_code, supplier_name, purchase_order_id, purchase_order_no, factory_id, factory_code, receiving_location_id, receiving_location_code, expected_arrival_date, contact_name, contact_phone, vehicle_no, logistics_no, attachment_file_id, delivery_status, integration_status, external_system_code, external_business_id, source_module, source_order_id, source_order_no, create_by, update_by, remark)
VALUES
('T10001', 1110001, 'ASN-A-202607-001', '111001', 'SUP-CATL-001', 'CATL 电芯供应商', 610003, 'PO-A-202607-003', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', '2026-08-15', '王交付', '13810001001', '浙A60001', 'LOG-A-202607-001', NULL, 'DRAFT', 'NO_NEED', 'INTEGRATION_CENTER', NULL, 'SRM_PURCHASE_ORDER', 610003, 'PO-A-202607-003', 'alpha_supplier', 'alpha_supplier', '同一采购订单拆分多次交付演示'),
('T10001', 1110002, 'ASN-A-202607-002', '111001', 'SUP-CATL-001', 'CATL 电芯供应商', 610003, 'PO-A-202607-003', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', '2026-08-18', '王交付', '13810001001', '浙A60002', 'LOG-A-202607-002', NULL, 'SUBMITTED', 'PENDING_SYNC', 'INTEGRATION_CENTER', NULL, 'SRM_PURCHASE_ORDER', 610003, 'PO-A-202607-003', 'alpha_supplier', 'alpha_supplier', '同一采购订单拆分多次交付演示'),
('T10001', 1110003, 'ASN-A-202607-003', '111001', 'SUP-CATL-001', 'CATL 电芯供应商', 610003, 'PO-A-202607-003', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', '2026-08-20', '王交付', '13810001001', '浙A60003', 'LOG-A-202607-003', NULL, 'EXTERNAL_RECEIVE_FAILED', 'SYNC_FAILED', 'ERP_GATEWAY', NULL, 'SRM_PURCHASE_ORDER', 610003, 'PO-A-202607-003', 'alpha_supplier', 'alpha_supplier', '标准事件失败场景'),
('T10002', 1120001, 'ASN-B-202607-001', '121001', 'SUP-CATL-001', 'CATL 华南供应商', 620002, 'PO-B-202607-002', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', '2026-08-16', '陈交付', '13810002001', '粤B60001', 'LOG-B-202607-001', NULL, 'PENDING_EXTERNAL_RECEIVE', 'PENDING_SYNC', 'INTEGRATION_CENTER', NULL, 'SRM_PURCHASE_ORDER', 620002, 'PO-B-202607-002', 'beta_supplier', 'beta_supplier', 'Beta 租户送货通知演示'),
('T10002', 1120002, 'ASN-B-202607-002', '121001', 'SUP-CATL-001', 'CATL 华南供应商', 620002, 'PO-B-202607-002', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', '2026-08-18', '陈交付', '13810002001', '粤B60002', 'LOG-B-202607-002', NULL, 'SENT_EXTERNAL', 'RETRY_SUCCESS', 'ERP_GATEWAY', 'EXT-ASN-B-202607-002', 'SRM_PURCHASE_ORDER', 620002, 'PO-B-202607-002', 'beta_supplier', 'beta_supplier', '标准事件失败后重试成功演示')
ON DUPLICATE KEY UPDATE update_time = CURRENT_TIMESTAMP;

INSERT IGNORE INTO srm_delivery_notice_line
(tenant_id, delivery_notice_line_id, delivery_notice_id, purchase_order_line_id, line_no, material_id, material_code, material_name, specification, unit_id, unit_code, order_qty, confirmed_qty, available_delivery_qty, current_delivery_qty, completed_qty, batch_no, manage_sn_flag, create_by, update_by, remark)
VALUES
('T10001', 1210001, 1110001, 710005, 10, '113001', 'GT3-10KD1R11004', '三相并网逆变器', '标准量产规格', '110001', 'PCS', 106, 106, 106, 24, 0, 'BATCH-A-001-1', 1, 'alpha_supplier', 'alpha_supplier', ''),
('T10001', 1210002, 1110002, 710005, 10, '113001', 'GT3-10KD1R11004', '三相并网逆变器', '标准量产规格', '110001', 'PCS', 106, 106, 82, 24, 0, 'BATCH-A-002-1', 1, 'alpha_supplier', 'alpha_supplier', ''),
('T10001', 1210003, 1110003, 710006, 20, '113002', 'SP-BMS-001', 'BMS 控制板', '配套组件规格', '110001', 'PCS', 63, 63, 63, 12, 0, 'BATCH-A-003-1', 0, 'alpha_supplier', 'alpha_supplier', ''),
('T10002', 1220001, 1120001, 720003, 10, '123001', 'GT3-10KD1R11004', '三相并网逆变器', '标准量产规格', '120001', 'PCS', 104, 72.8, 72.8, 24, 0, 'BATCH-B-001-1', 1, 'beta_supplier', 'beta_supplier', ''),
('T10002', 1220002, 1120002, 720004, 20, '123002', 'SP-CABLE-001', '高压线束', '配套组件规格', '120001', 'PCS', 62, 43.4, 43.4, 12, 0, 'BATCH-B-002-1', 0, 'beta_supplier', 'beta_supplier', '');

INSERT IGNORE INTO srm_delivery_integration_log
(tenant_id, integration_log_id, business_type, business_id, business_no, target_system, event_code, event_name, integration_status, request_payload, response_payload, error_message, retry_count, integration_time, operator_id, operator_name, create_by, update_by, remark)
VALUES
('T10001', 1310001, 'SRM_DELIVERY_NOTICE', 1110002, 'ASN-A-202607-002', 'INTEGRATION_CENTER', 'DeliveryNoticeSubmitted', '送货通知已提交', 'PENDING_SYNC', JSON_OBJECT('tenant_id','T10001','delivery_notice_no','ASN-A-202607-002','purchase_order_no','PO-A-202607-003'), NULL, NULL, 0, '2026-07-18 11:00:00', NULL, 'alpha_supplier', 'alpha_supplier', 'alpha_supplier', '待集成中心处理'),
('T10001', 1310002, 'SRM_DELIVERY_NOTICE', 1110003, 'ASN-A-202607-003', 'ERP_GATEWAY', 'DeliveryNoticeSubmitted', '送货通知已提交', 'SYNC_FAILED', JSON_OBJECT('tenant_id','T10001','delivery_notice_no','ASN-A-202607-003','purchase_order_no','PO-A-202607-003'), NULL, 'Preview 模拟外部系统接收失败', 0, '2026-07-20 11:00:00', NULL, 'alpha_supplier', 'alpha_supplier', 'alpha_supplier', '失败记录'),
('T10002', 1320001, 'SRM_DELIVERY_NOTICE', 1120002, 'ASN-B-202607-002', 'ERP_GATEWAY', 'DeliveryNoticeSubmitted', '送货通知已提交', 'SYNC_FAILED', JSON_OBJECT('tenant_id','T10002','delivery_notice_no','ASN-B-202607-002','purchase_order_no','PO-B-202607-002'), NULL, 'Preview 初始化失败', 0, '2026-07-18 10:50:00', NULL, 'beta_supplier', 'beta_supplier', 'beta_supplier', '第一次失败'),
('T10002', 1320002, 'SRM_DELIVERY_NOTICE', 1120002, 'ASN-B-202607-002', 'ERP_GATEWAY', 'DeliveryNoticeSubmitted', '送货通知已提交', 'RETRY_SUCCESS', JSON_OBJECT('tenant_id','T10002','delivery_notice_no','ASN-B-202607-002','purchase_order_no','PO-B-202607-002'), JSON_OBJECT('accepted', true), NULL, 1, '2026-07-18 11:05:00', NULL, 'beta_supplier', 'beta_supplier', 'beta_supplier', '重试成功');
