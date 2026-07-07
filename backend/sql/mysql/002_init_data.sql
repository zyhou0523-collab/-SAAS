-- Common initialization data for the RuoYi-compatible MySQL baseline.

INSERT IGNORE INTO sys_tenant_package
(package_id, package_code, package_name, module_codes, user_limit, supplier_limit, warehouse_limit, valid_days, status, create_by, remark)
VALUES
(1, 'BASIC', '基础版', 'SRM,WMS,REPORT', 30, 100, 2, 365, '0', 'system', '基础供应链协同套餐'),
(2, 'PRO', '专业版', 'SRM,WMS,MES,QMS,REPORT,INTEGRATION', 200, 1000, 20, 365, '0', 'system', '制造业协同增强套餐'),
(3, 'ULTIMATE', '旗舰版', 'SRM,WMS,MES,QMS,EAM,REPORT,INTEGRATION,AI', 1000, 5000, 100, 365, '0', 'system', '集团化旗舰套餐'),
(4, 'ENTERPRISE', '企业专属版', 'SRM,WMS,MES,QMS,EAM,REPORT,INTEGRATION,AI', 0, 0, 0, 365, '0', 'system', '专属交付套餐');

INSERT IGNORE INTO sys_menu
(menu_id, tenant_id, menu_name, parent_id, order_num, path, component, menu_type, visible, status, perms, icon, module_code, menu_scope, create_by)
VALUES
(1000, NULL, '平台管理', 0, 10, '/platform', 'Layout', 'M', '0', '0', NULL, 'setting', 'PLATFORM', 'PLATFORM', 'system'),
(1100, NULL, '租户管理', 1000, 10, 'tenant', 'platform/tenant/index', 'C', '0', '0', 'platform:tenant:list', 'tenant', 'PLATFORM', 'PLATFORM', 'system'),
(1200, NULL, '套餐管理', 1000, 20, 'package', 'platform/package/index', 'C', '0', '0', 'platform:package:list', 'package', 'PLATFORM', 'PLATFORM', 'system'),
(1300, NULL, '模块授权', 1000, 30, 'tenant-module', 'platform/module/index', 'C', '0', '0', 'platform:module:list', 'lock', 'PLATFORM', 'PLATFORM', 'system'),
(2000, NULL, '租户管理', 0, 20, '/tenant-admin', 'Layout', 'M', '0', '0', NULL, 'peoples', 'PLATFORM', 'TENANT', 'system'),
(2100, NULL, '用户管理', 2000, 10, 'user', 'system/user/index', 'C', '0', '0', 'system:user:list', 'user', 'PLATFORM', 'TENANT', 'system'),
(2200, NULL, '组织管理', 2000, 20, 'dept', 'system/dept/index', 'C', '0', '0', 'system:dept:list', 'tree', 'PLATFORM', 'TENANT', 'system'),
(2300, NULL, '角色管理', 2000, 30, 'role', 'system/role/index', 'C', '0', '0', 'system:role:list', 'role', 'PLATFORM', 'TENANT', 'system'),
(2400, NULL, '菜单管理', 2000, 40, 'menu', 'system/menu/index', 'C', '0', '0', 'system:menu:list', 'menu', 'PLATFORM', 'TENANT', 'system'),
(3000, NULL, '主数据中心', 0, 30, '/mdm', 'Layout', 'M', '0', '0', NULL, 'database', 'MDM', 'TENANT', 'system'),
(3100, NULL, '供应商主数据', 3000, 10, 'supplier', 'mdm/supplier/index', 'C', '0', '0', 'mdm:supplier:list', 'supplier', 'MDM', 'TENANT', 'system'),
(3200, NULL, '客户主数据', 3000, 20, 'customer', 'mdm/customer/index', 'C', '0', '0', 'mdm:customer:list', 'customer', 'MDM', 'TENANT', 'system'),
(3300, NULL, '物料/产品主数据', 3000, 30, 'material', 'mdm/material/index', 'C', '0', '0', 'mdm:material:list', 'component', 'MDM', 'TENANT', 'system'),
(3400, NULL, '工厂主数据', 3000, 40, 'factory', 'mdm/factory/index', 'C', '0', '0', 'mdm:factory:list', 'factory', 'MDM', 'TENANT', 'system'),
(3500, NULL, '仓储主数据', 3000, 50, 'warehouse', 'mdm/warehouse/index', 'C', '0', '0', 'mdm:warehouse:list', 'warehouse', 'MDM', 'TENANT', 'system'),
(3600, NULL, '编码与规则', 3000, 60, 'rules', 'mdm/rule/index', 'C', '0', '0', 'mdm:rule:list', 'code', 'MDM', 'TENANT', 'system'),
(4000, NULL, '供应商协同 SRM', 0, 40, '/srm', 'Layout', 'M', '0', '0', NULL, 'shopping', 'SRM', 'TENANT', 'system'),
(5000, NULL, '仓储管理 WMS', 0, 50, '/wms', 'Layout', 'M', '0', '0', NULL, 'warehouse', 'WMS', 'TENANT', 'system'),
(6000, NULL, '生产管理 MES', 0, 60, '/mes', 'Layout', 'M', '0', '0', NULL, 'factory', 'MES', 'TENANT', 'system'),
(7000, NULL, '集成中心', 0, 70, '/integration', 'Layout', 'M', '0', '0', NULL, 'link', 'INTEGRATION', 'TENANT', 'system'),
(8000, NULL, '数据看板', 0, 80, '/report', 'Layout', 'M', '0', '0', NULL, 'chart', 'REPORT', 'TENANT', 'system'),
(9000, NULL, '系统设置', 0, 90, '/system', 'Layout', 'M', '0', '0', NULL, 'tool', 'PLATFORM', 'TENANT', 'system');

INSERT IGNORE INTO sys_dict_type
(dict_id, tenant_id, dict_name, dict_type, status, create_by, remark)
VALUES
(1, NULL, '启停状态', 'sys_enable_status', '0', 'system', '通用启停状态'),
(2, NULL, '审批状态', 'biz_approval_status', '0', 'system', '业务审批状态'),
(3, NULL, '单据类型', 'biz_document_type', '0', 'system', '平台通用单据类型'),
(4, NULL, '订单状态', 'biz_order_status', '0', 'system', '订单生命周期状态');

INSERT IGNORE INTO sys_dict_data
(dict_code, tenant_id, dict_sort, dict_label, dict_value, dict_type, is_default, status, create_by)
VALUES
(1, NULL, 1, '启用', '0', 'sys_enable_status', 'Y', '0', 'system'),
(2, NULL, 2, '停用', '1', 'sys_enable_status', 'N', '0', 'system'),
(3, NULL, 1, '草稿', 'DRAFT', 'biz_approval_status', 'Y', '0', 'system'),
(4, NULL, 2, '审批中', 'APPROVING', 'biz_approval_status', 'N', '0', 'system'),
(5, NULL, 3, '已通过', 'APPROVED', 'biz_approval_status', 'N', '0', 'system'),
(6, NULL, 4, '已驳回', 'REJECTED', 'biz_approval_status', 'N', '0', 'system'),
(7, NULL, 1, '采购订单', 'PURCHASE_ORDER', 'biz_document_type', 'Y', '0', 'system'),
(8, NULL, 2, '送货单', 'DELIVERY_NOTE', 'biz_document_type', 'N', '0', 'system'),
(9, NULL, 3, '入库单', 'INBOUND_ORDER', 'biz_document_type', 'N', '0', 'system'),
(10, NULL, 4, '出库单', 'OUTBOUND_ORDER', 'biz_document_type', 'N', '0', 'system'),
(11, NULL, 1, '新建', 'NEW', 'biz_order_status', 'Y', '0', 'system'),
(12, NULL, 2, '已确认', 'CONFIRMED', 'biz_order_status', 'N', '0', 'system'),
(13, NULL, 3, '已完成', 'COMPLETED', 'biz_order_status', 'N', '0', 'system'),
(14, NULL, 4, '已取消', 'CANCELLED', 'biz_order_status', 'N', '0', 'system');

INSERT IGNORE INTO sys_config
(config_id, tenant_id, config_name, config_key, config_value, config_type, status, create_by, remark)
VALUES
(1, NULL, '平台名称', 'platform.name', '供应链 SaaS 平台', 'Y', '0', 'system', '平台展示名称'),
(2, NULL, '租户隔离模式', 'platform.tenant.isolation', 'tenant_id', 'Y', '0', 'system', '默认租户隔离字段');
