-- SRM inquiry, quotation, and price comparison demo data.
-- Assumes mdm_material, mdm_unit, mdm_plant, mdm_warehouse, and srm_supplier_profile are initialized first.

SET NAMES utf8mb4;

INSERT INTO srm_inquiry
(tenant_id, inquiry_id, inquiry_no, inquiry_title, inquiry_status, quote_deadline, currency, target_plant_id, target_plant_code, target_warehouse_id, target_warehouse_code, po_generation_status, create_by, update_by, remark)
VALUES
('T10001', 210001, 'RFQ-A-202607-001', 'Alpha 储能核心物料季度询价', 'QUOTING', '2026-07-22', 'CNY', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', 'NONE', 'alpha_buyer', 'alpha_buyer', 'Preview sourcing demo'),
('T10001', 210002, 'RFQ-A-202607-002', 'Alpha 新项目样件寻源询价', 'PRICED', '2026-07-25', 'CNY', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', 'READY', 'alpha_buyer', 'alpha_manager', '可生成采购订单价格来源'),
('T10002', 220001, 'RFQ-B-202607-001', 'Beta 线束与连接器询价', 'QUOTING', '2026-07-22', 'CNY', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', 'NONE', 'beta_buyer', 'beta_buyer', 'Preview sourcing demo'),
('T10002', 220002, 'RFQ-B-202607-002', 'Beta 区域仓配服务询价', 'PRICED', '2026-07-25', 'CNY', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', 'READY', 'beta_buyer', 'beta_manager', '可生成采购订单价格来源')
ON DUPLICATE KEY UPDATE update_time = CURRENT_TIMESTAMP;

INSERT IGNORE INTO srm_inquiry_line
(tenant_id, inquiry_line_id, inquiry_id, line_no, material_id, material_code, material_name, unit_id, unit_code, inquiry_qty, demand_date, target_plant_id, target_plant_code, target_warehouse_id, target_warehouse_code, target_price, create_by, update_by, remark)
VALUES
('T10001', 410001, 210001, 10, '113001', 'GT3-10KD1R11004', 'GT3 inverter', '110001', 'PCS', 120, '2026-08-15', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', 980.000000, 'alpha_buyer', 'alpha_buyer', 'MDM material reference'),
('T10001', 410002, 210001, 20, '113002', 'SP-BMS-001', 'BMS controller', '110001', 'PCS', 80, '2026-08-25', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', 420.000000, 'alpha_buyer', 'alpha_buyer', 'MDM material reference'),
('T10001', 410003, 210002, 10, '113001', 'GT3-10KD1R11004', 'GT3 inverter', '110001', 'PCS', 90, '2026-08-18', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', 960.000000, 'alpha_buyer', 'alpha_manager', ''),
('T10001', 410004, 210002, 20, '113002', 'SP-BMS-001', 'BMS controller', '110001', 'PCS', 60, '2026-08-28', '114001', 'PLANT-HZ', '115001', 'WH-HZ-CENTRAL', 410.000000, 'alpha_buyer', 'alpha_manager', ''),
('T10002', 420001, 220001, 10, '123001', 'GT3-10KD1R11004', 'GT3 inverter', '120001', 'PCS', 130, '2026-08-15', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', 990.000000, 'beta_buyer', 'beta_buyer', ''),
('T10002', 420002, 220001, 20, '123002', 'SP-CABLE-001', 'High voltage cable', '120001', 'PCS', 100, '2026-08-25', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', 390.000000, 'beta_buyer', 'beta_buyer', ''),
('T10002', 420003, 220002, 10, '123001', 'GT3-10KD1R11004', 'GT3 inverter', '120001', 'PCS', 110, '2026-08-18', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', 975.000000, 'beta_buyer', 'beta_manager', ''),
('T10002', 420004, 220002, 20, '123002', 'SP-CABLE-001', 'High voltage cable', '120001', 'PCS', 75, '2026-08-28', '124001', 'PLANT-SZ', '125001', 'WH-HZ-CENTRAL', 385.000000, 'beta_buyer', 'beta_manager', '');

INSERT IGNORE INTO srm_inquiry_supplier
(tenant_id, inquiry_id, supplier_id, invitation_status, quote_status, invite_time, quote_deadline, create_by, update_by, remark)
VALUES
('T10001', 210001, '111001', 'INVITED', 'QUOTED', '2026-07-07 10:30:00', '2026-07-22', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 210001, '111002', 'INVITED', 'WAITING_QUOTE', '2026-07-07 10:30:00', '2026-07-22', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 210001, '111004', 'INVITED', 'QUOTED', '2026-07-07 10:30:00', '2026-07-22', 'alpha_buyer', 'alpha_buyer', ''),
('T10001', 210002, '111001', 'INVITED', 'ACCEPTED', '2026-07-07 10:30:00', '2026-07-25', 'alpha_buyer', 'alpha_manager', ''),
('T10001', 210002, '111002', 'INVITED', 'NOT_ACCEPTED', '2026-07-07 10:30:00', '2026-07-25', 'alpha_buyer', 'alpha_manager', ''),
('T10001', 210002, '111004', 'INVITED', 'NOT_ACCEPTED', '2026-07-07 10:30:00', '2026-07-25', 'alpha_buyer', 'alpha_manager', ''),
('T10002', 220001, '121001', 'INVITED', 'QUOTED', '2026-07-07 10:30:00', '2026-07-22', 'beta_buyer', 'beta_buyer', ''),
('T10002', 220001, '121002', 'INVITED', 'WAITING_QUOTE', '2026-07-07 10:30:00', '2026-07-22', 'beta_buyer', 'beta_buyer', ''),
('T10002', 220001, '121003', 'INVITED', 'QUOTED', '2026-07-07 10:30:00', '2026-07-22', 'beta_buyer', 'beta_buyer', ''),
('T10002', 220002, '121001', 'INVITED', 'ACCEPTED', '2026-07-07 10:30:00', '2026-07-25', 'beta_buyer', 'beta_manager', ''),
('T10002', 220002, '121002', 'INVITED', 'NOT_ACCEPTED', '2026-07-07 10:30:00', '2026-07-25', 'beta_buyer', 'beta_manager', ''),
('T10002', 220002, '121003', 'INVITED', 'NOT_ACCEPTED', '2026-07-07 10:30:00', '2026-07-25', 'beta_buyer', 'beta_manager', '');

INSERT IGNORE INTO srm_quotation
(tenant_id, quotation_id, quotation_no, inquiry_id, inquiry_no, supplier_id, quotation_status, currency, total_untaxed_amount, total_tax_amount, total_tax_included_amount, submit_time, accepted_flag, create_by, update_by, remark)
VALUES
('T10001', 310001, 'QT-A-202607-001-01', 210001, 'RFQ-A-202607-001', '111001', 'SUBMITTED', 'CNY', 150000.00, 19500.00, 169500.00, '2026-07-08 14:30:00', 0, 'alpha_supplier', 'alpha_supplier', ''),
('T10001', 310002, 'QT-A-202607-002-01', 210002, 'RFQ-A-202607-002', '111001', 'ACCEPTED', 'CNY', 112000.00, 14560.00, 126560.00, '2026-07-08 14:30:00', 1, 'alpha_supplier', 'alpha_manager', ''),
('T10002', 320001, 'QT-B-202607-001-01', 220001, 'RFQ-B-202607-001', '121001', 'SUBMITTED', 'CNY', 172000.00, 22360.00, 194360.00, '2026-07-08 14:30:00', 0, 'beta_supplier', 'beta_supplier', ''),
('T10002', 320002, 'QT-B-202607-002-01', 220002, 'RFQ-B-202607-002', '121001', 'ACCEPTED', 'CNY', 130000.00, 16900.00, 146900.00, '2026-07-08 14:30:00', 1, 'beta_supplier', 'beta_manager', '');

INSERT IGNORE INTO srm_quotation_line
(tenant_id, quotation_line_id, quotation_id, inquiry_id, inquiry_line_id, material_id, material_code, material_name, quote_qty, unit_code, unit_price, tax_rate, untaxed_amount, tax_amount, tax_included_amount, delivery_date, currency, create_by, update_by, remark)
VALUES
('T10001', 510001, 310001, 210001, 410001, '113001', 'GT3-10KD1R11004', 'GT3 inverter', 120, 'PCS', 930.000000, 0.1300, 111600.00, 14508.00, 126108.00, '2026-08-12', 'CNY', 'alpha_supplier', 'alpha_supplier', ''),
('T10001', 510002, 310001, 210001, 410002, '113002', 'SP-BMS-001', 'BMS controller', 80, 'PCS', 480.000000, 0.1300, 38400.00, 4992.00, 43392.00, '2026-08-20', 'CNY', 'alpha_supplier', 'alpha_supplier', ''),
('T10001', 510003, 310002, 210002, 410003, '113001', 'GT3-10KD1R11004', 'GT3 inverter', 90, 'PCS', 900.000000, 0.1300, 81000.00, 10530.00, 91530.00, '2026-08-18', 'CNY', 'alpha_supplier', 'alpha_manager', ''),
('T10001', 510004, 310002, 210002, 410004, '113002', 'SP-BMS-001', 'BMS controller', 60, 'PCS', 516.666667, 0.1300, 31000.00, 4030.00, 35030.00, '2026-08-28', 'CNY', 'alpha_supplier', 'alpha_manager', ''),
('T10002', 520001, 320001, 220001, 420001, '123001', 'GT3-10KD1R11004', 'GT3 inverter', 130, 'PCS', 980.000000, 0.1300, 127400.00, 16562.00, 143962.00, '2026-08-12', 'CNY', 'beta_supplier', 'beta_supplier', ''),
('T10002', 520002, 320001, 220001, 420002, '123002', 'SP-CABLE-001', 'High voltage cable', 100, 'PCS', 446.000000, 0.1300, 44600.00, 5798.00, 50398.00, '2026-08-20', 'CNY', 'beta_supplier', 'beta_supplier', ''),
('T10002', 520003, 320002, 220002, 420003, '123001', 'GT3-10KD1R11004', 'GT3 inverter', 110, 'PCS', 930.000000, 0.1300, 102300.00, 13299.00, 115599.00, '2026-08-18', 'CNY', 'beta_supplier', 'beta_manager', ''),
('T10002', 520004, 320002, 220002, 420004, '123002', 'SP-CABLE-001', 'High voltage cable', 75, 'PCS', 369.333333, 0.1300, 27700.00, 3601.00, 31301.00, '2026-08-28', 'CNY', 'beta_supplier', 'beta_manager', '');

INSERT IGNORE INTO srm_price_compare
(tenant_id, inquiry_id, inquiry_line_id, recommended_supplier_id, recommended_quotation_id, recommended_quotation_line_id, recommended_price, recommended_tax_included_price, currency, recommend_by, recommend_time, recommend_remark, compare_status, po_source_flag, create_by, update_by, remark)
VALUES
('T10001', 210002, 410003, '111001', 310002, 510003, 900.000000, 91530.00, 'CNY', 'alpha_manager', '2026-07-09 16:00:00', '推荐最低有效报价', 'RECOMMENDED', 0, 'alpha_manager', 'alpha_manager', '采购订单价格来源预留'),
('T10001', 210002, 410004, '111001', 310002, 510004, 516.666667, 35030.00, 'CNY', 'alpha_manager', '2026-07-09 16:00:00', '推荐最低有效报价', 'RECOMMENDED', 0, 'alpha_manager', 'alpha_manager', '采购订单价格来源预留'),
('T10002', 220002, 420003, '121001', 320002, 520003, 930.000000, 115599.00, 'CNY', 'beta_manager', '2026-07-09 16:00:00', '推荐最低有效报价', 'RECOMMENDED', 0, 'beta_manager', 'beta_manager', '采购订单价格来源预留'),
('T10002', 220002, 420004, '121001', 320002, 520004, 369.333333, 31301.00, 'CNY', 'beta_manager', '2026-07-09 16:00:00', '推荐最低有效报价', 'RECOMMENDED', 0, 'beta_manager', 'beta_manager', '采购订单价格来源预留');
