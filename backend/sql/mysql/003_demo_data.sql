-- Demo data for the RuoYi-compatible MySQL baseline.
-- Password markers are demo-only and must be replaced by a real password encoder before production use.

INSERT IGNORE INTO sys_tenant
(tenant_id, tenant_code, tenant_name, contact_name, contact_phone, status, package_id, expire_time, create_by, remark)
VALUES
('TENANT_ALPHA', 'ALPHA', '阿尔法制造有限公司', '张三', '13800000001', '0', 2, '2027-12-31 23:59:59', 'system', '测试租户A'),
('TENANT_BETA', 'BETA', '贝塔电子有限公司', '李四', '13800000002', '0', 1, '2027-12-31 23:59:59', 'system', '测试租户B');

INSERT IGNORE INTO sys_tenant_module
(tenant_id, module_code, module_name, enabled, expire_time, create_by)
VALUES
('TENANT_ALPHA', 'SRM', '供应商协同 SRM', '1', '2027-12-31 23:59:59', 'system'),
('TENANT_ALPHA', 'WMS', '仓储管理 WMS', '1', '2027-12-31 23:59:59', 'system'),
('TENANT_ALPHA', 'MES', '生产管理 MES', '1', '2027-12-31 23:59:59', 'system'),
('TENANT_ALPHA', 'MDM', '主数据中心', '1', '2027-12-31 23:59:59', 'system'),
('TENANT_ALPHA', 'REPORT', '数据看板', '1', '2027-12-31 23:59:59', 'system'),
('TENANT_BETA', 'SRM', '供应商协同 SRM', '1', '2027-12-31 23:59:59', 'system'),
('TENANT_BETA', 'WMS', '仓储管理 WMS', '1', '2027-12-31 23:59:59', 'system'),
('TENANT_BETA', 'MDM', '主数据中心', '1', '2027-12-31 23:59:59', 'system');

INSERT IGNORE INTO sys_dept
(dept_id, tenant_id, parent_id, ancestors, dept_name, order_num, status, create_by)
VALUES
(100, 'TENANT_ALPHA', 0, '0', '阿尔法制造', 1, '0', 'system'),
(101, 'TENANT_ALPHA', 100, '0,100', '采购部', 10, '0', 'system'),
(102, 'TENANT_ALPHA', 100, '0,100', '仓储部', 20, '0', 'system'),
(200, 'TENANT_BETA', 0, '0', '贝塔电子', 1, '0', 'system'),
(201, 'TENANT_BETA', 200, '0,200', '采购部', 10, '0', 'system'),
(202, 'TENANT_BETA', 200, '0,200', '仓储部', 20, '0', 'system');

INSERT IGNORE INTO sys_role
(role_id, tenant_id, role_name, role_key, role_sort, data_scope, status, create_by, remark)
VALUES
(1, NULL, '平台超级管理员', 'PLATFORM_SUPER_ADMIN', 1, 'ALL', '0', 'system', '可管理所有租户'),
(11, 'TENANT_ALPHA', '租户管理员', 'TENANT_ADMIN', 1, 'TENANT', '0', 'system', '租户A管理员'),
(12, 'TENANT_ALPHA', '采购员', 'BUYER', 2, 'DEPT', '0', 'system', '租户A采购员'),
(13, 'TENANT_ALPHA', '仓管员', 'WAREHOUSE_USER', 3, 'DEPT', '0', 'system', '租户A仓管员'),
(14, 'TENANT_ALPHA', '供应商用户', 'SUPPLIER_USER', 4, 'SELF', '0', 'system', '租户A供应商用户'),
(21, 'TENANT_BETA', '租户管理员', 'TENANT_ADMIN', 1, 'TENANT', '0', 'system', '租户B管理员'),
(22, 'TENANT_BETA', '采购员', 'BUYER', 2, 'DEPT', '0', 'system', '租户B采购员'),
(23, 'TENANT_BETA', '仓管员', 'WAREHOUSE_USER', 3, 'DEPT', '0', 'system', '租户B仓管员'),
(24, 'TENANT_BETA', '供应商用户', 'SUPPLIER_USER', 4, 'SELF', '0', 'system', '租户B供应商用户');

INSERT IGNORE INTO sys_user
(user_id, tenant_id, dept_id, user_name, nick_name, user_type, password, status, data_scope, create_by, remark)
VALUES
(1, NULL, NULL, 'superadmin', '平台超级管理员', 'PLATFORM_ADMIN', '{demo}admin123', '0', 'ALL', 'system', '演示账号'),
(11, 'TENANT_ALPHA', 100, 'alpha_admin', '阿尔法租户管理员', 'TENANT_ADMIN', '{demo}admin123', '0', 'TENANT', 'system', '演示账号'),
(12, 'TENANT_ALPHA', 101, 'alpha_buyer', '阿尔法采购员', 'BUSINESS', '{demo}admin123', '0', 'DEPT', 'system', '演示账号'),
(13, 'TENANT_ALPHA', 102, 'alpha_warehouse', '阿尔法仓管员', 'BUSINESS', '{demo}admin123', '0', 'DEPT', 'system', '演示账号'),
(14, 'TENANT_ALPHA', 101, 'alpha_supplier', '阿尔法供应商用户', 'SUPPLIER', '{demo}admin123', '0', 'SELF', 'system', '演示账号'),
(21, 'TENANT_BETA', 200, 'beta_admin', '贝塔租户管理员', 'TENANT_ADMIN', '{demo}admin123', '0', 'TENANT', 'system', '演示账号'),
(22, 'TENANT_BETA', 201, 'beta_buyer', '贝塔采购员', 'BUSINESS', '{demo}admin123', '0', 'DEPT', 'system', '演示账号'),
(23, 'TENANT_BETA', 202, 'beta_warehouse', '贝塔仓管员', 'BUSINESS', '{demo}admin123', '0', 'DEPT', 'system', '演示账号'),
(24, 'TENANT_BETA', 201, 'beta_supplier', '贝塔供应商用户', 'SUPPLIER', '{demo}admin123', '0', 'SELF', 'system', '演示账号');

INSERT IGNORE INTO sys_user_role
(tenant_id, user_id, role_id, create_by)
VALUES
(NULL, 1, 1, 'system'),
('TENANT_ALPHA', 11, 11, 'system'),
('TENANT_ALPHA', 12, 12, 'system'),
('TENANT_ALPHA', 13, 13, 'system'),
('TENANT_ALPHA', 14, 14, 'system'),
('TENANT_BETA', 21, 21, 'system'),
('TENANT_BETA', 22, 22, 'system'),
('TENANT_BETA', 23, 23, 'system'),
('TENANT_BETA', 24, 24, 'system');

INSERT IGNORE INTO sys_role_menu (tenant_id, role_id, menu_id, create_by)
SELECT NULL, 1, menu_id, 'system' FROM sys_menu WHERE del_flag = '0';

INSERT IGNORE INTO sys_role_menu (tenant_id, role_id, menu_id, create_by)
SELECT 'TENANT_ALPHA', 11, menu_id, 'system' FROM sys_menu WHERE del_flag = '0' AND menu_scope IN ('TENANT', 'PLATFORM');

INSERT IGNORE INTO sys_role_menu (tenant_id, role_id, menu_id, create_by)
SELECT 'TENANT_BETA', 21, menu_id, 'system' FROM sys_menu WHERE del_flag = '0' AND menu_scope IN ('TENANT', 'PLATFORM');

INSERT IGNORE INTO sys_code_rule
(tenant_id, rule_code, rule_name, biz_type, prefix, date_format, sequence_length, current_value, reset_strategy, sample_no, status, create_by)
VALUES
('TENANT_ALPHA', 'PO_NO', '采购订单号', 'PURCHASE_ORDER', 'PO', 'yyyyMMdd', 5, 0, 'DAILY', 'PO2026070700001', '0', 'system'),
('TENANT_ALPHA', 'ASN_NO', '送货单号', 'DELIVERY_NOTE', 'ASN', 'yyyyMMdd', 5, 0, 'DAILY', 'ASN2026070700001', '0', 'system'),
('TENANT_ALPHA', 'IN_NO', '入库单号', 'INBOUND_ORDER', 'IN', 'yyyyMMdd', 5, 0, 'DAILY', 'IN2026070700001', '0', 'system'),
('TENANT_BETA', 'PO_NO', '采购订单号', 'PURCHASE_ORDER', 'PO', 'yyyyMMdd', 5, 0, 'DAILY', 'PO2026070700001', '0', 'system');

INSERT IGNORE INTO mdm_supplier
(tenant_id, supplier_code, supplier_name, supplier_type, contact_name, contact_phone, cooperation_status, status, create_by, remark)
VALUES
('TENANT_ALPHA', 'SUP-001', '阿尔法标准供应商', 'MATERIAL', '王供应', '13900000001', 'ACTIVE', '0', 'system', '租户A演示供应商'),
('TENANT_BETA', 'SUP-001', '贝塔标准供应商', 'MATERIAL', '赵供应', '13900000002', 'ACTIVE', '0', 'system', '租户B同编码演示供应商');

INSERT IGNORE INTO mdm_customer
(tenant_id, customer_code, customer_name, customer_type, contact_name, contact_phone, status, create_by)
VALUES
('TENANT_ALPHA', 'CUS-001', '阿尔法客户', 'DIRECT', '客户A', '13600000001', '0', 'system'),
('TENANT_BETA', 'CUS-001', '贝塔客户', 'DIRECT', '客户B', '13600000002', '0', 'system');

INSERT IGNORE INTO mdm_unit
(tenant_id, unit_code, unit_name, decimal_scale, base_unit_flag, status, create_by)
VALUES
('TENANT_ALPHA', 'PCS', '件', 0, 1, '0', 'system'),
('TENANT_BETA', 'PCS', '件', 0, 1, '0', 'system');

INSERT IGNORE INTO mdm_material
(tenant_id, material_code, material_name, product_code, product_name, unit_code, manage_sn_flag, manage_batch_flag, sap_plant, sap_storage_location, status, create_by)
VALUES
('TENANT_ALPHA', 'MAT-001', '电池模组A', 'PRD-001', '电池模组A', 'PCS', 1, 1, 'A001', '1001', '0', 'system'),
('TENANT_BETA', 'MAT-001', '控制器B', 'PRD-001', '控制器B', 'PCS', 0, 1, 'B001', '2001', '0', 'system');

INSERT IGNORE INTO mdm_factory
(tenant_id, factory_code, factory_name, sap_factory_code, status, create_by)
VALUES
('TENANT_ALPHA', 'FAC-A', '阿尔法一厂', 'A001', '0', 'system'),
('TENANT_BETA', 'FAC-B', '贝塔一厂', 'B001', '0', 'system');

INSERT IGNORE INTO mdm_warehouse
(tenant_id, warehouse_code, warehouse_name, factory_code, warehouse_type, sap_storage_location, status, create_by)
VALUES
('TENANT_ALPHA', 'WH-A', '阿尔法原料仓', 'FAC-A', 'RAW', '1001', '0', 'system'),
('TENANT_BETA', 'WH-B', '贝塔原料仓', 'FAC-B', 'RAW', '2001', '0', 'system');

INSERT IGNORE INTO mdm_zone
(tenant_id, warehouse_code, zone_code, zone_name, zone_type, status, create_by)
VALUES
('TENANT_ALPHA', 'WH-A', 'ZONE-A1', '阿尔法A区', 'NORMAL', '0', 'system'),
('TENANT_BETA', 'WH-B', 'ZONE-B1', '贝塔B区', 'NORMAL', '0', 'system');

INSERT IGNORE INTO mdm_location
(tenant_id, warehouse_code, zone_code, location_code, location_name, location_type, status, create_by)
VALUES
('TENANT_ALPHA', 'WH-A', 'ZONE-A1', 'A-01-01', '阿尔法库位A-01-01', 'NORMAL', '0', 'system'),
('TENANT_BETA', 'WH-B', 'ZONE-B1', 'B-01-01', '贝塔库位B-01-01', 'NORMAL', '0', 'system');

INSERT IGNORE INTO mdm_barcode_rule
(tenant_id, rule_code, rule_name, barcode_type, parse_expression, example_code, status, create_by)
VALUES
('TENANT_ALPHA', 'BAR-MAT', '物料条码解析', 'MATERIAL', 'materialCode,batchNo,sn', 'MAT-001|B20260707|SN0001', '0', 'system');

INSERT IGNORE INTO mdm_sn_rule
(tenant_id, rule_code, rule_name, prefix, date_format, sequence_length, sample_sn, status, create_by)
VALUES
('TENANT_ALPHA', 'SN-MAT', '物料 SN 规则', 'SN', 'yyyyMMdd', 5, 'SN2026070700001', '0', 'system');

INSERT IGNORE INTO mdm_batch_rule
(tenant_id, rule_code, rule_name, prefix, date_format, sequence_length, sample_batch_no, status, create_by)
VALUES
('TENANT_ALPHA', 'BATCH-MAT', '物料批次规则', 'B', 'yyyyMMdd', 4, 'B202607070001', '0', 'system');
