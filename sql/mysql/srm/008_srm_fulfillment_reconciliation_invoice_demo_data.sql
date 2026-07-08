-- SRM fulfillment, reconciliation, and invoice demo data.
-- Fulfillment source is generic. WMS is one optional source, not the only source.

SET NAMES utf8mb4;

INSERT INTO srm_fulfillment_result
(tenant_id, fulfillment_result_id, fulfillment_result_no, fulfillment_source, source_system, source_business_no, delivery_notice_id, delivery_notice_no, purchase_order_id, purchase_order_no, supplier_id, supplier_code, supplier_name, fulfillment_status, total_delivered_qty, total_confirmed_qty, total_exception_qty, exception_reason, fulfillment_time, operator, create_by, update_by, remark)
VALUES
('T10001', 1410001, 'FR-A-202607-001', 'MANUAL', 'MANUAL', 'MANUAL-A-001', 1110001, 'ASN-A-202607-001', 610003, 'PO-A-202607-003', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 'PARTIAL_FULFILLED', 24, 24, 0, NULL, '2026-07-17 10:30:00', 'alpha_buyer', 'alpha_buyer', 'alpha_buyer', 'Manual fulfillment confirmation'),
('T10001', 1410002, 'FR-A-202607-002', 'ERP', 'ERP_GATEWAY', 'ERP-A-002', 1110002, 'ASN-A-202607-002', 610003, 'PO-A-202607-003', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 'CONFIRMED', 24, 24, 0, NULL, '2026-07-18 10:30:00', 'ERP', 'alpha_buyer', 'alpha_buyer', 'ERP callback fulfillment'),
('T10001', 1410003, 'FR-A-202607-003', 'WMS', 'WMS_GATEWAY', 'WMS-A-003', 1110003, 'ASN-A-202607-003', 610003, 'PO-A-202607-003', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 'EXCEPTION', 12, 10, 2, 'Quantity difference pending review', '2026-07-19 10:30:00', 'WMS_GATEWAY', 'alpha_buyer', 'alpha_buyer', 'WMS as one possible source'),
('T10002', 1420001, 'FR-B-202607-001', 'SUPPLIER', 'SUPPLIER_PORTAL', 'SUP-B-001', 1120001, 'ASN-B-202607-001', 620002, 'PO-B-202607-002', '121001', 'SUP-CATL-001', 'CATL South Supplier', 'CONFIRMED', 24, 24, 0, NULL, '2026-07-17 10:30:00', 'beta_supplier', 'beta_supplier', 'beta_supplier', 'Supplier portal fulfillment feedback'),
('T10002', 1420002, 'FR-B-202607-002', 'MES', 'MES_GATEWAY', 'MES-B-002', 1120002, 'ASN-B-202607-002', 620002, 'PO-B-202607-002', '121001', 'SUP-CATL-001', 'CATL South Supplier', 'PARTIAL_FULFILLED', 12, 12, 0, NULL, '2026-07-18 10:30:00', 'MES_GATEWAY', 'beta_buyer', 'beta_buyer', 'MES callback fulfillment'),
('T10002', 1420003, 'FR-B-202607-003', 'THIRD_PARTY', 'THIRD_PARTY_GATEWAY', 'TP-B-003', 1120002, 'ASN-B-202607-002', 620002, 'PO-B-202607-002', '121001', 'SUP-CATL-001', 'CATL South Supplier', 'EXCEPTION', 12, 9, 3, 'External quantity mismatch', '2026-07-20 10:30:00', 'THIRD_PARTY_GATEWAY', 'beta_buyer', 'beta_buyer', 'Third-party callback fulfillment')
ON DUPLICATE KEY UPDATE update_time = CURRENT_TIMESTAMP;

INSERT IGNORE INTO srm_fulfillment_result_line
(tenant_id, fulfillment_result_line_id, fulfillment_result_id, delivery_notice_id, delivery_notice_no, delivery_notice_line_id, purchase_order_id, purchase_order_no, purchase_order_line_id, line_no, material_id, material_code, material_name, unit_code, order_qty, delivery_qty, fulfilled_qty, confirmed_qty, exception_qty, exception_reason, unit_price, tax_rate, untaxed_amount, tax_amount, tax_included_amount, currency, create_by, update_by, remark)
VALUES
('T10001', 1510001, 1410001, 1110001, 'ASN-A-202607-001', 1210001, 610003, 'PO-A-202607-003', 710005, 10, '113001', 'GT3-10KD1R11004', 'Inverter', 'PCS', 106, 24, 24, 24, 0, NULL, 989, 0.13, 23736, 3085.68, 26821.68, 'CNY', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 1510002, 1410002, 1110002, 'ASN-A-202607-002', 1210002, 610003, 'PO-A-202607-003', 710005, 10, '113001', 'GT3-10KD1R11004', 'Inverter', 'PCS', 106, 24, 24, 24, 0, NULL, 989, 0.13, 23736, 3085.68, 26821.68, 'CNY', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 1510003, 1410003, 1110003, 'ASN-A-202607-003', 1210003, 610003, 'PO-A-202607-003', 710006, 20, '113002', 'SP-BMS-001', 'BMS Controller', 'PCS', 63, 12, 12, 10, 2, 'Quantity difference pending review', 426, 0.13, 4260, 553.80, 4813.80, 'CNY', 'alpha_buyer', 'alpha_buyer', ''),
('T10002', 1520001, 1420001, 1120001, 'ASN-B-202607-001', 1220001, 620002, 'PO-B-202607-002', 720003, 10, '123001', 'GT3-10KD1R11004', 'Inverter', 'PCS', 104, 24, 24, 24, 0, NULL, 986, 0.13, 23664, 3076.32, 26740.32, 'CNY', 'beta_supplier', 'beta_supplier', ''),
('T10002', 1520002, 1420002, 1120002, 'ASN-B-202607-002', 1220002, 620002, 'PO-B-202607-002', 720004, 20, '123002', 'SP-CABLE-001', 'Cable', 'PCS', 62, 12, 12, 12, 0, NULL, 424, 0.13, 5088, 661.44, 5749.44, 'CNY', 'beta_buyer', 'beta_buyer', ''),
('T10002', 1520003, 1420003, 1120002, 'ASN-B-202607-002', 1220002, 620002, 'PO-B-202607-002', 720004, 20, '123002', 'SP-CABLE-001', 'Cable', 'PCS', 62, 12, 12, 9, 3, 'External quantity mismatch', 424, 0.13, 3816, 496.08, 4312.08, 'CNY', 'beta_buyer', 'beta_buyer', '');

INSERT INTO srm_reconciliation
(tenant_id, reconciliation_id, reconciliation_no, supplier_id, supplier_code, supplier_name, purchase_order_nos, delivery_notice_nos, reconciliation_status, invoice_status, total_confirmed_qty, total_untaxed_amount, total_tax_amount, total_tax_included_amount, currency, supplier_confirm_by, supplier_confirm_time, erp_reconciliation_no, sap_reconciliation_no, create_by, update_by, remark)
VALUES
('T10001', 1610001, 'REC-A-202607-001', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 'PO-A-202607-003', 'ASN-A-202607-001', 'PENDING_SUPPLIER_CONFIRM', 'NOT_INVOICED', 24, 23736, 3085.68, 26821.68, 'CNY', NULL, NULL, NULL, NULL, 'alpha_buyer', 'alpha_buyer', 'Generated from fulfillment result'),
('T10001', 1610002, 'REC-A-202607-002', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 'PO-A-202607-003', 'ASN-A-202607-002', 'CONFIRMED', 'NOT_INVOICED', 24, 23736, 3085.68, 26821.68, 'CNY', 'alpha_supplier', '2026-07-23 10:00:00', NULL, NULL, 'alpha_buyer', 'alpha_supplier', 'Supplier confirmed'),
('T10001', 1610003, 'REC-A-202607-003', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 'PO-A-202607-003', 'ASN-A-202607-003', 'REJECTED', 'NOT_INVOICED', 10, 4260, 553.80, 4813.80, 'CNY', NULL, NULL, NULL, NULL, 'alpha_buyer', 'alpha_supplier', 'Supplier rejected due to exception'),
('T10002', 1620001, 'REC-B-202607-001', '121001', 'SUP-CATL-001', 'CATL South Supplier', 'PO-B-202607-002', 'ASN-B-202607-001', 'CONFIRMED', 'NOT_INVOICED', 24, 23664, 3076.32, 26740.32, 'CNY', 'beta_supplier', '2026-07-23 11:00:00', NULL, NULL, 'beta_buyer', 'beta_supplier', 'Supplier confirmed'),
('T10002', 1620002, 'REC-B-202607-002', '121001', 'SUP-CATL-001', 'CATL South Supplier', 'PO-B-202607-002', 'ASN-B-202607-002', 'INVOICED', 'REGISTERED', 12, 5088, 661.44, 5749.44, 'CNY', 'beta_supplier', '2026-07-24 11:00:00', 'ERP-REC-B-002', NULL, 'beta_buyer', 'beta_buyer', 'Invoice registered'),
('T10002', 1620003, 'REC-B-202607-003', '121001', 'SUP-CATL-001', 'CATL South Supplier', 'PO-B-202607-002', 'ASN-B-202607-002', 'CLOSED', 'VERIFIED', 9, 3816, 496.08, 4312.08, 'CNY', 'beta_supplier', '2026-07-25 11:00:00', 'ERP-REC-B-003', 'SAP-REC-B-003', 'beta_buyer', 'beta_buyer', 'Closed after invoice verification')
ON DUPLICATE KEY UPDATE update_time = CURRENT_TIMESTAMP;

INSERT IGNORE INTO srm_reconciliation_line
(tenant_id, reconciliation_line_id, reconciliation_id, fulfillment_result_id, fulfillment_result_line_id, delivery_notice_id, delivery_notice_no, delivery_notice_line_id, purchase_order_id, purchase_order_no, purchase_order_line_id, line_no, material_id, material_code, material_name, unit_code, order_qty, delivered_qty, confirmed_qty, unit_price, tax_rate, untaxed_amount, tax_amount, tax_included_amount, currency, create_by, update_by, remark)
VALUES
('T10001', 1710001, 1610001, 1410001, 1510001, 1110001, 'ASN-A-202607-001', 1210001, 610003, 'PO-A-202607-003', 710005, 10, '113001', 'GT3-10KD1R11004', 'Inverter', 'PCS', 106, 24, 24, 989, 0.13, 23736, 3085.68, 26821.68, 'CNY', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 1710002, 1610002, 1410002, 1510002, 1110002, 'ASN-A-202607-002', 1210002, 610003, 'PO-A-202607-003', 710005, 10, '113001', 'GT3-10KD1R11004', 'Inverter', 'PCS', 106, 24, 24, 989, 0.13, 23736, 3085.68, 26821.68, 'CNY', 'alpha_buyer', 'alpha_supplier', ''),
('T10001', 1710003, 1610003, 1410003, 1510003, 1110003, 'ASN-A-202607-003', 1210003, 610003, 'PO-A-202607-003', 710006, 20, '113002', 'SP-BMS-001', 'BMS Controller', 'PCS', 63, 12, 10, 426, 0.13, 4260, 553.80, 4813.80, 'CNY', 'alpha_buyer', 'alpha_supplier', ''),
('T10002', 1720001, 1620001, 1420001, 1520001, 1120001, 'ASN-B-202607-001', 1220001, 620002, 'PO-B-202607-002', 720003, 10, '123001', 'GT3-10KD1R11004', 'Inverter', 'PCS', 104, 24, 24, 986, 0.13, 23664, 3076.32, 26740.32, 'CNY', 'beta_buyer', 'beta_supplier', ''),
('T10002', 1720002, 1620002, 1420002, 1520002, 1120002, 'ASN-B-202607-002', 1220002, 620002, 'PO-B-202607-002', 720004, 20, '123002', 'SP-CABLE-001', 'Cable', 'PCS', 62, 12, 12, 424, 0.13, 5088, 661.44, 5749.44, 'CNY', 'beta_buyer', 'beta_buyer', ''),
('T10002', 1720003, 1620003, 1420003, 1520003, 1120002, 'ASN-B-202607-002', 1220002, 620002, 'PO-B-202607-002', 720004, 20, '123002', 'SP-CABLE-001', 'Cable', 'PCS', 62, 12, 9, 424, 0.13, 3816, 496.08, 4312.08, 'CNY', 'beta_buyer', 'beta_buyer', '');

INSERT INTO srm_invoice
(tenant_id, invoice_id, invoice_no, reconciliation_id, reconciliation_no, supplier_id, supplier_code, supplier_name, invoice_amount, invoice_date, invoice_status, attachment_file_id, erp_invoice_no, sap_accounting_document_no, register_by, register_time, create_by, update_by, remark)
VALUES
('T10001', 1810001, 'INV-A-202607-001', 1610002, 'REC-A-202607-002', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 26821.68, '2026-07-24', 'REGISTERED', 'FILE-A-INV-001', NULL, NULL, 'alpha_buyer', '2026-07-24 14:00:00', 'alpha_buyer', 'alpha_buyer', 'Invoice registered from confirmed reconciliation'),
('T10002', 1820001, 'INV-B-202607-001', 1620001, 'REC-B-202607-001', '121001', 'SUP-CATL-001', 'CATL South Supplier', 26740.32, '2026-07-24', 'VERIFIED', 'FILE-B-INV-001', 'ERP-INV-B-001', 'SAP-ACC-B-001', 'beta_buyer', '2026-07-24 14:00:00', 'beta_buyer', 'beta_buyer', 'Verified invoice'),
('T10002', 1820002, 'INV-B-202607-002', 1620002, 'REC-B-202607-002', '121001', 'SUP-CATL-001', 'CATL South Supplier', 5749.44, '2026-07-25', 'REGISTERED', 'FILE-B-INV-002', NULL, NULL, 'beta_buyer', '2026-07-25 14:00:00', 'beta_buyer', 'beta_buyer', 'Invoice registered'),
('T10002', 1820003, 'INV-B-202607-003', 1620003, 'REC-B-202607-003', '121001', 'SUP-CATL-001', 'CATL South Supplier', 4312.08, '2026-07-26', 'VERIFIED', 'FILE-B-INV-003', 'ERP-INV-B-003', 'SAP-ACC-B-003', 'beta_buyer', '2026-07-26 14:00:00', 'beta_buyer', 'beta_buyer', 'Verified invoice'),
('T10001', 1810002, 'INV-A-202607-002', 1610003, 'REC-A-202607-003', '111001', 'SUP-CATL-001', 'CATL Battery Supplier', 4813.80, '2026-07-26', 'REJECTED', 'FILE-A-INV-002', NULL, NULL, 'alpha_buyer', '2026-07-26 14:00:00', 'alpha_buyer', 'alpha_buyer', 'Rejected because reconciliation is disputed')
ON DUPLICATE KEY UPDATE update_time = CURRENT_TIMESTAMP;
