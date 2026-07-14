-- Stage 5.7 supplier portal and SRM module license baseline.
-- Safe to re-run: this migration only inserts missing rows or updates display text.

SET NAMES utf8mb4;

UPDATE platform_package SET package_name = '基础版' WHERE package_id = 'BASIC';
UPDATE platform_package SET package_name = '专业版' WHERE package_id = 'PRO';
UPDATE platform_package SET package_name = '旗舰版' WHERE package_id = 'FLAGSHIP';
UPDATE platform_package SET package_name = '企业专属版' WHERE package_id = 'ENTERPRISE';

UPDATE platform_module SET module_name = '供应商协同 SRM' WHERE module_code = 'SRM';
UPDATE platform_module SET module_name = '仓储管理 WMS' WHERE module_code = 'WMS';
UPDATE platform_module SET module_name = '生产管理 MES' WHERE module_code = 'MES';
UPDATE platform_module SET module_name = '质量管理 QMS' WHERE module_code = 'QMS';
UPDATE platform_module SET module_name = '设备资产 EAM' WHERE module_code = 'EAM';
UPDATE platform_module SET module_name = '数据看板' WHERE module_code = 'REPORT';
UPDATE platform_module SET module_name = 'AI 助手' WHERE module_code = 'AI';

UPDATE platform_tenant
   SET tenant_name = '华东制造测试租户',
       contact_name = '张经理',
       remark = '开通 SRM、WMS、数据看板；MES 暂未启用。'
 WHERE tenant_id = 'T10001';

UPDATE platform_tenant
   SET tenant_name = '华南装备测试租户',
       contact_name = '李经理',
       remark = '开通 SRM、MES、QMS、数据看板、AI 助手；WMS 暂未启用。'
 WHERE tenant_id = 'T10002';

INSERT IGNORE INTO platform_role
  (role_id, tenant_id, role_code, role_name, data_scope, permissions, status)
VALUES
  ('R-A-PM', 'T10001', 'PURCHASE_MANAGER', '采购经理', 'ORG_AND_CHILD', 'mdm:view,srm:view,file:view,message:view,report:view,ai:view', 'ENABLED'),
  ('R-A-FIN', 'T10001', 'FINANCE', '财务', 'TENANT', 'srm:view,file:view,message:view,report:view', 'ENABLED'),
  ('R-B-PM', 'T10002', 'PURCHASE_MANAGER', '采购经理', 'ORG_AND_CHILD', 'mdm:view,srm:view,file:view,message:view,report:view,ai:view', 'ENABLED'),
  ('R-B-FIN', 'T10002', 'FINANCE', '财务', 'TENANT', 'srm:view,file:view,message:view,report:view', 'ENABLED');

UPDATE platform_role SET role_name = '平台超级管理员' WHERE role_code = 'SUPER_ADMIN';
UPDATE platform_role SET role_name = '租户管理员' WHERE role_code = 'TENANT_ADMIN';
UPDATE platform_role SET role_name = '采购员' WHERE role_code = 'BUYER';
UPDATE platform_role SET role_name = '仓管员' WHERE role_code = 'WAREHOUSE';
UPDATE platform_role SET role_name = '供应商用户' WHERE role_code = 'SUPPLIER';

INSERT IGNORE INTO platform_user
  (user_id, tenant_id, tenant_code, username, password_hash, display_name, user_type, org_id, role_codes, data_scope, status)
VALUES
  ('U-A-PM', 'T10001', 'ALPHA', 'alpha_manager', '{demo}admin123', 'Alpha 采购经理', 'BUSINESS_USER', 'ORG-A-PURCHASE', 'PURCHASE_MANAGER', 'ORG_AND_CHILD', 'ENABLED'),
  ('U-A-FIN', 'T10001', 'ALPHA', 'alpha_finance', '{demo}admin123', 'Alpha 财务', 'BUSINESS_USER', 'ORG-A-HQ', 'FINANCE', 'TENANT', 'ENABLED'),
  ('U-A-SUP-QA', 'T10001', 'ALPHA', 'alpha_supplier_qc', '{demo}admin123', 'Alpha 供应商质检用户', 'SUPPLIER_USER', 'ORG-A-SUPPLIER', 'SUPPLIER', 'SELF', 'ENABLED'),
  ('U-B-PM', 'T10002', 'BETA', 'beta_manager', '{demo}admin123', 'Beta 采购经理', 'BUSINESS_USER', 'ORG-B-PURCHASE', 'PURCHASE_MANAGER', 'ORG_AND_CHILD', 'ENABLED'),
  ('U-B-FIN', 'T10002', 'BETA', 'beta_finance', '{demo}admin123', 'Beta 财务', 'BUSINESS_USER', 'ORG-B-HQ', 'FINANCE', 'TENANT', 'ENABLED'),
  ('U-B-SUP-QA', 'T10002', 'BETA', 'beta_supplier_qc', '{demo}admin123', 'Beta 供应商质检用户', 'SUPPLIER_USER', 'ORG-B-SUPPLIER', 'SUPPLIER', 'SELF', 'ENABLED');

UPDATE platform_user SET display_name = '平台超级管理员' WHERE username = 'superadmin';
UPDATE platform_user SET display_name = 'Alpha 租户管理员' WHERE username = 'alpha_admin';
UPDATE platform_user SET display_name = 'Alpha 采购员' WHERE username = 'alpha_buyer';
UPDATE platform_user SET display_name = 'Alpha 仓管员' WHERE username = 'alpha_warehouse';
UPDATE platform_user SET display_name = 'Alpha 供应商用户' WHERE username = 'alpha_supplier';
UPDATE platform_user SET display_name = 'Beta 租户管理员' WHERE username = 'beta_admin';
UPDATE platform_user SET display_name = 'Beta 采购员' WHERE username = 'beta_buyer';
UPDATE platform_user SET display_name = 'Beta 仓管员' WHERE username = 'beta_warehouse';
UPDATE platform_user SET display_name = 'Beta 供应商用户' WHERE username = 'beta_supplier';

INSERT IGNORE INTO platform_user_role (user_id, role_id, tenant_id) VALUES
  ('U-A-PM', 'R-A-PM', 'T10001'),
  ('U-A-FIN', 'R-A-FIN', 'T10001'),
  ('U-A-SUP-QA', 'R-A-SUP', 'T10001'),
  ('U-B-PM', 'R-B-PM', 'T10002'),
  ('U-B-FIN', 'R-B-FIN', 'T10002'),
  ('U-B-SUP-QA', 'R-B-SUP', 'T10002');

INSERT IGNORE INTO platform_menu
  (menu_id, parent_id, menu_name, path, module_code, permission_code, menu_type, sort_order, status)
VALUES
  ('srm-portal-home', 'srm-portal', '门户首页', '/srm/portal/home', 'SRM', 'srm:view', 'MENU', 411, 'ENABLED'),
  ('srm-portal-todos', 'srm-portal', '待办事项', '/srm/portal/todos', 'SRM', 'srm:view', 'MENU', 412, 'ENABLED'),
  ('srm-portal-inquiries', 'srm-portal', '我的询价', '/srm/portal/my-inquiries', 'SRM', 'srm:view', 'MENU', 413, 'ENABLED'),
  ('srm-portal-quotations', 'srm-portal', '我的报价', '/srm/portal/my-quotations', 'SRM', 'srm:view', 'MENU', 414, 'ENABLED'),
  ('srm-portal-orders', 'srm-portal', '我的订单', '/srm/portal/my-orders', 'SRM', 'srm:view', 'MENU', 415, 'ENABLED'),
  ('srm-portal-deliveries', 'srm-portal', '我的送货通知', '/srm/portal/my-deliveries', 'SRM', 'srm:view', 'MENU', 416, 'ENABLED'),
  ('srm-portal-fulfillment-results', 'srm-portal', '我的履约结果', '/srm/portal/my-fulfillment-results', 'SRM', 'srm:view', 'MENU', 417, 'ENABLED'),
  ('srm-portal-reconciliations', 'srm-portal', '我的对账单', '/srm/portal/my-reconciliations', 'SRM', 'srm:view', 'MENU', 418, 'ENABLED'),
  ('srm-portal-invoices', 'srm-portal', '我的发票', '/srm/portal/my-invoices', 'SRM', 'srm:view', 'MENU', 419, 'ENABLED'),
  ('srm-portal-profile', 'srm-portal', '我的企业信息', '/srm/portal/my-profile', 'SRM', 'srm:view', 'MENU', 420, 'ENABLED'),
  ('srm-portal-qualifications', 'srm-portal', '我的资质信息', '/srm/portal/my-qualifications', 'SRM', 'srm:view', 'MENU', 421, 'ENABLED');

UPDATE platform_menu SET menu_name = '供应商门户', path = '/srm/portal/home' WHERE menu_id = 'srm-portal';

INSERT IGNORE INTO platform_role_menu (role_id, menu_id, tenant_id)
SELECT role_id, menu_id, tenant_id
  FROM (
    SELECT 'R-A-ADMIN' role_id, menu_id, 'T10001' tenant_id FROM platform_menu WHERE menu_id LIKE 'srm-portal%'
    UNION ALL SELECT 'R-A-SUP', menu_id, 'T10001' FROM platform_menu WHERE menu_id LIKE 'srm-portal%'
    UNION ALL SELECT 'R-B-ADMIN', menu_id, 'T10002' FROM platform_menu WHERE menu_id LIKE 'srm-portal%'
    UNION ALL SELECT 'R-B-SUP', menu_id, 'T10002' FROM platform_menu WHERE menu_id LIKE 'srm-portal%'
  ) portal_menu_relations;

INSERT IGNORE INTO srm_supplier_user
  (tenant_id, supplier_id, user_id, username, status, bind_time, create_by, update_by, remark)
VALUES
  ('T10001', '111001', 'U-A-SUP', 'alpha_supplier', 'ENABLED', '2026-07-07 09:30:00', 'alpha_admin', 'alpha_admin', '供应商门户主账号'),
  ('T10001', '111001', 'U-A-SUP-QA', 'alpha_supplier_qc', 'ENABLED', '2026-07-07 09:30:00', 'alpha_admin', 'alpha_admin', '供应商门户质检账号'),
  ('T10002', '121001', 'U-B-SUP', 'beta_supplier', 'ENABLED', '2026-07-07 09:30:00', 'beta_admin', 'beta_admin', '供应商门户主账号'),
  ('T10002', '121001', 'U-B-SUP-QA', 'beta_supplier_qc', 'ENABLED', '2026-07-07 09:30:00', 'beta_admin', 'beta_admin', '供应商门户质检账号'),
  ('T10002', '121002', 'U-B-SUP-QA', 'beta_supplier_qc', 'ENABLED', '2026-07-07 09:30:00', 'beta_admin', 'beta_admin', '同一供应商用户绑定多个供应商');

INSERT IGNORE INTO srm_module_config
  (tenant_id, module_code, config_key, config_value, status, create_by, update_by, remark)
VALUES
  ('T10001', 'SRM', 'supplier.portal.enabled', 'true', '0', 'system', 'system', '供应商门户启用'),
  ('T10001', 'SRM', 'supplier.portal.features', 'quotation,orderConfirm,deliveryNotice,fulfillment,reconciliation,invoice', '0', 'system', 'system', '供应商门户功能授权'),
  ('T10002', 'SRM', 'supplier.portal.enabled', 'true', '0', 'system', 'system', '供应商门户启用'),
  ('T10002', 'SRM', 'supplier.portal.features', 'quotation,orderConfirm,deliveryNotice,fulfillment,reconciliation,invoice', '0', 'system', 'system', '供应商门户功能授权');
