-- Demo menu and permission relation data.
-- SRM rows are menu placeholders only; no SRM business tables or logic are created here.

INSERT IGNORE INTO platform_menu
  (menu_id, parent_id, menu_name, path, module_code, permission_code, menu_type, sort_order, status)
VALUES
  ('dashboard', NULL, '平台首页', '/dashboard', 'PLATFORM', 'platform:view', 'MENU', 10, 'ENABLED'),
  ('platform', NULL, '平台管理', NULL, 'PLATFORM', 'platform:view', 'GROUP', 100, 'ENABLED'),
  ('platform-overview', 'platform', '平台概览', '/platform/overview', 'PLATFORM', 'platform:view', 'MENU', 110, 'ENABLED'),
  ('platform-logs', 'platform', '操作日志', '/settings/logs', 'PLATFORM', 'log:view', 'MENU', 120, 'ENABLED'),
  ('tenant', NULL, '租户管理', NULL, 'PLATFORM', 'tenant:view', 'GROUP', 200, 'ENABLED'),
  ('tenant-list', 'tenant', '租户列表', '/tenant/list', 'PLATFORM', 'tenant:view', 'MENU', 210, 'ENABLED'),
  ('tenant-packages', 'tenant', '套餐管理', '/tenant/packages', 'PLATFORM', 'package:view', 'MENU', 220, 'ENABLED'),
  ('tenant-modules', 'tenant', '模块授权', '/tenant/modules', 'PLATFORM', 'module:grant', 'MENU', 230, 'ENABLED'),
  ('mdm', NULL, '主数据中心', NULL, 'MDM', 'mdm:view', 'GROUP', 300, 'ENABLED'),
  ('mdm-materials', 'mdm', '物料主数据', '/mdm/materials', 'MDM', 'mdm:view', 'MENU', 310, 'ENABLED'),
  ('mdm-suppliers', 'mdm', '供应商主数据', '/mdm/suppliers', 'MDM', 'mdm:view', 'MENU', 320, 'ENABLED'),
  ('mdm-customers', 'mdm', '客户主数据', '/mdm/customers', 'MDM', 'mdm:view', 'MENU', 330, 'ENABLED'),
  ('mdm-warehouses', 'mdm', '工厂仓库库位', '/mdm/warehouses', 'MDM', 'mdm:view', 'MENU', 340, 'ENABLED'),
  ('mdm-rules', 'mdm', '单位与规则', '/mdm/rules', 'MDM', 'mdm:view', 'MENU', 350, 'ENABLED'),
  ('srm', NULL, '供应商协同 SRM', NULL, 'SRM', 'srm:view', 'GROUP', 400, 'ENABLED'),
  ('srm-portal', 'srm', '供应商门户', '/srm/portal', 'SRM', 'srm:view', 'MENU', 410, 'ENABLED'),
  ('srm-purchase', 'srm', '采购协同', '/srm/purchase', 'SRM', 'srm:view', 'MENU', 420, 'ENABLED'),
  ('srm-performance', 'srm', '绩效管理', '/srm/performance', 'SRM', 'srm:view', 'MENU', 430, 'ENABLED'),
  ('wms', NULL, '仓储管理 WMS', NULL, 'WMS', 'wms:view', 'GROUP', 500, 'ENABLED'),
  ('wms-workbench', 'wms', '仓库作业台', '/wms/workbench', 'WMS', 'wms:view', 'MENU', 510, 'ENABLED'),
  ('wms-inventory', 'wms', '库存管理', '/wms/inventory', 'WMS', 'wms:view', 'MENU', 520, 'ENABLED'),
  ('wms-movements', 'wms', '出入库管理', '/wms/movements', 'WMS', 'wms:view', 'MENU', 530, 'ENABLED'),
  ('mes', NULL, '生产管理 MES', NULL, 'MES', 'mes:view', 'GROUP', 600, 'ENABLED'),
  ('mes-work-orders', 'mes', '生产工单', '/mes/work-orders', 'MES', 'mes:view', 'MENU', 610, 'ENABLED'),
  ('mes-operations', 'mes', '工序执行', '/mes/operations', 'MES', 'mes:view', 'MENU', 620, 'ENABLED'),
  ('mes-reports', 'mes', '报工与异常', '/mes/reports', 'MES', 'mes:view', 'MENU', 630, 'ENABLED'),
  ('qms', NULL, '质量管理 QMS', NULL, 'QMS', 'qms:view', 'GROUP', 700, 'ENABLED'),
  ('qms-inspection', 'qms', '检验任务', '/qms/inspection', 'QMS', 'qms:view', 'MENU', 710, 'ENABLED'),
  ('qms-nonconformance', 'qms', '不合格处理', '/qms/nonconformance', 'QMS', 'qms:view', 'MENU', 720, 'ENABLED'),
  ('eam', NULL, '设备资产 EAM', NULL, 'EAM', 'eam:view', 'GROUP', 800, 'ENABLED'),
  ('eam-assets', 'eam', '设备台账', '/eam/assets', 'EAM', 'eam:view', 'MENU', 810, 'ENABLED'),
  ('eam-maintenance', 'eam', '点检保养', '/eam/maintenance', 'EAM', 'eam:view', 'MENU', 820, 'ENABLED'),
  ('integration', NULL, '集成中心', NULL, 'PLATFORM', 'integration:view', 'GROUP', 900, 'ENABLED'),
  ('integration-connectors', 'integration', '连接器管理', '/integration/connectors', 'PLATFORM', 'integration:view', 'MENU', 910, 'ENABLED'),
  ('integration-open-api', 'integration', '开放 API', '/integration/open-api', 'PLATFORM', 'integration:view', 'MENU', 920, 'ENABLED'),
  ('integration-logs', 'integration', '接口日志', '/integration/logs', 'PLATFORM', 'integration:view', 'MENU', 930, 'ENABLED'),
  ('report', NULL, '数据看板', NULL, 'REPORT', 'report:view', 'GROUP', 1000, 'ENABLED'),
  ('report-business', 'report', '经营看板', '/report/business', 'REPORT', 'report:view', 'MENU', 1010, 'ENABLED'),
  ('report-supply-chain', 'report', '供应链指标', '/report/supply-chain', 'REPORT', 'report:view', 'MENU', 1020, 'ENABLED'),
  ('report-designer', 'report', '报表配置', '/report/designer', 'REPORT', 'report:view', 'MENU', 1030, 'ENABLED'),
  ('ai', NULL, 'AI 助手', NULL, 'AI', 'ai:view', 'GROUP', 1100, 'ENABLED'),
  ('ai-assistant', 'ai', '智能助手', '/ai/assistant', 'AI', 'ai:view', 'MENU', 1110, 'ENABLED'),
  ('ai-knowledge', 'ai', '知识库', '/ai/knowledge', 'AI', 'ai:view', 'MENU', 1120, 'ENABLED'),
  ('settings', NULL, '系统设置', NULL, 'PLATFORM', 'system:view', 'GROUP', 1200, 'ENABLED'),
  ('settings-users', 'settings', '用户与组织', '/settings/users', 'PLATFORM', 'user:view', 'MENU', 1210, 'ENABLED'),
  ('settings-roles', 'settings', '角色与菜单', '/settings/roles', 'PLATFORM', 'role:view', 'MENU', 1220, 'ENABLED'),
  ('settings-dictionaries', 'settings', '字典管理', '/settings/dictionaries', 'PLATFORM', 'dict:view', 'MENU', 1230, 'ENABLED'),
  ('settings-coding-rules', 'settings', '编码规则', '/settings/coding-rules', 'PLATFORM', 'coding:view', 'MENU', 1240, 'ENABLED'),
  ('settings-files', 'settings', '文件中心', '/settings/files', 'PLATFORM', 'file:view', 'MENU', 1250, 'ENABLED'),
  ('settings-messages', 'settings', '消息中心', '/settings/messages', 'PLATFORM', 'message:view', 'MENU', 1260, 'ENABLED');

INSERT IGNORE INTO platform_user_role (user_id, role_id, tenant_id) VALUES
  ('U-ROOT', 'R-PLATFORM-SUPER', NULL),
  ('U-A-ADMIN', 'R-A-ADMIN', 'T10001'),
  ('U-A-BUYER', 'R-A-BUYER', 'T10001'),
  ('U-A-WH', 'R-A-WH', 'T10001'),
  ('U-A-SUP', 'R-A-SUP', 'T10001'),
  ('U-B-ADMIN', 'R-B-ADMIN', 'T10002'),
  ('U-B-BUYER', 'R-B-BUYER', 'T10002'),
  ('U-B-WH', 'R-B-WH', 'T10002'),
  ('U-B-SUP', 'R-B-SUP', 'T10002');

INSERT IGNORE INTO platform_role_menu (role_id, menu_id, tenant_id)
SELECT 'R-PLATFORM-SUPER', menu_id, NULL FROM platform_menu;

INSERT IGNORE INTO platform_role_menu (role_id, menu_id, tenant_id)
SELECT role_id, menu_id, tenant_id
  FROM (
    SELECT 'R-A-ADMIN' role_id, menu_id, 'T10001' tenant_id FROM platform_menu WHERE module_code IN ('PLATFORM','MDM','SRM','WMS','REPORT')
    UNION ALL SELECT 'R-B-ADMIN', menu_id, 'T10002' FROM platform_menu WHERE module_code IN ('PLATFORM','MDM','SRM','MES','QMS','REPORT','AI')
    UNION ALL SELECT 'R-A-BUYER', menu_id, 'T10001' FROM platform_menu WHERE module_code IN ('MDM','SRM','REPORT')
    UNION ALL SELECT 'R-B-BUYER', menu_id, 'T10002' FROM platform_menu WHERE module_code IN ('MDM','SRM','REPORT','AI')
    UNION ALL SELECT 'R-A-WH', menu_id, 'T10001' FROM platform_menu WHERE module_code IN ('MDM','WMS','REPORT')
    UNION ALL SELECT 'R-B-WH', menu_id, 'T10002' FROM platform_menu WHERE module_code IN ('MDM','REPORT','AI')
    UNION ALL SELECT 'R-A-SUP', menu_id, 'T10001' FROM platform_menu WHERE module_code = 'SRM' OR menu_id IN ('settings-files','settings-messages')
    UNION ALL SELECT 'R-B-SUP', menu_id, 'T10002' FROM platform_menu WHERE module_code = 'SRM' OR menu_id IN ('settings-files','settings-messages')
  ) relation_rows;

INSERT IGNORE INTO platform_tenant_menu (tenant_id, menu_id, enabled, remark) VALUES
  ('T10001', 'mes', 0, 'Alpha package does not enable MES yet'),
  ('T10001', 'ai', 0, 'Alpha package does not enable AI yet'),
  ('T10002', 'wms', 0, 'Beta package does not enable WMS yet');
