-- Supply Chain SaaS Platform foundation demo data.
-- This script is a portable reference seed for the current in-memory demo.

insert into platform_package
  (package_id, package_name, module_codes, user_limit, supplier_limit, warehouse_limit, valid_days, status)
values
  ('BASIC', '基础版', 'SRM,REPORT', 30, 100, 2, 365, 'ENABLED'),
  ('PRO', '专业版', 'SRM,WMS,MES,REPORT', 100, 500, 5, 365, 'ENABLED'),
  ('FLAGSHIP', '旗舰版', 'SRM,WMS,MES,QMS,EAM,REPORT,AI', 300, 2000, 20, 365, 'ENABLED'),
  ('ENTERPRISE', '企业专属版', 'SRM,WMS,MES,QMS,EAM,REPORT,AI', 9999, 99999, 999, 1095, 'ENABLED');

insert into platform_module
  (module_code, module_name, module_type, status)
values
  ('SRM', '供应商协同 SRM', 'BUSINESS', 'ENABLED'),
  ('WMS', '仓储管理 WMS', 'BUSINESS', 'ENABLED'),
  ('MES', '生产管理 MES', 'BUSINESS', 'ENABLED'),
  ('QMS', '质量管理 QMS', 'BUSINESS', 'ENABLED'),
  ('EAM', '设备资产 EAM', 'BUSINESS', 'ENABLED'),
  ('REPORT', '数据看板', 'PLATFORM', 'ENABLED'),
  ('AI', 'AI 助手', 'PLATFORM', 'ENABLED');

insert into platform_tenant
  (tenant_id, tenant_code, tenant_name, contact_name, contact_phone, status, package_id, expire_time, remark)
values
  ('T10001', 'ALPHA', '华东制造测试租户', '张经理', '13800001001', 'ENABLED', 'PRO', '2027-07-06', '开通 SRM、WMS、数据看板；MES 暂未启用。'),
  ('T10002', 'BETA', '华南装备测试租户', '李经理', '13800001002', 'ENABLED', 'FLAGSHIP', '2027-07-06', '开通 SRM、MES、QMS、数据看板、AI 助手；WMS 暂未启用。');

insert into platform_tenant_module
  (tenant_id, module_code, enabled, expire_time)
values
  ('T10001', 'SRM', 1, '2027-07-06'),
  ('T10001', 'WMS', 1, '2027-07-06'),
  ('T10001', 'MES', 0, '2027-07-06'),
  ('T10001', 'QMS', 0, '2027-07-06'),
  ('T10001', 'EAM', 0, '2027-07-06'),
  ('T10001', 'REPORT', 1, '2027-07-06'),
  ('T10001', 'AI', 0, '2027-07-06'),
  ('T10002', 'SRM', 1, '2027-07-06'),
  ('T10002', 'WMS', 0, '2027-07-06'),
  ('T10002', 'MES', 1, '2027-07-06'),
  ('T10002', 'QMS', 1, '2027-07-06'),
  ('T10002', 'EAM', 0, '2027-07-06'),
  ('T10002', 'REPORT', 1, '2027-07-06'),
  ('T10002', 'AI', 1, '2027-07-06');

insert into platform_org
  (org_id, tenant_id, org_name, parent_id, status)
values
  ('ORG-A-HQ', 'T10001', '华东制造总部', null, 'ENABLED'),
  ('ORG-A-PURCHASE', 'T10001', '采购部', 'ORG-A-HQ', 'ENABLED'),
  ('ORG-A-WAREHOUSE', 'T10001', '仓储部', 'ORG-A-HQ', 'ENABLED'),
  ('ORG-A-SUPPLIER', 'T10001', '外部供应商组织', null, 'ENABLED'),
  ('ORG-B-HQ', 'T10002', '华南装备总部', null, 'ENABLED'),
  ('ORG-B-PURCHASE', 'T10002', '采购部', 'ORG-B-HQ', 'ENABLED'),
  ('ORG-B-WAREHOUSE', 'T10002', '仓储部', 'ORG-B-HQ', 'ENABLED'),
  ('ORG-B-SUPPLIER', 'T10002', '外部供应商组织', null, 'ENABLED');

insert into platform_role
  (role_id, tenant_id, role_code, role_name, data_scope, permissions)
values
  ('R-PLATFORM-SUPER', null, 'SUPER_ADMIN', '平台超级管理员', 'ALL', '*'),
  ('R-A-ADMIN', 'T10001', 'TENANT_ADMIN', '租户管理员', 'TENANT', 'user:view,role:view,menu:view,dict:view,coding:view,file:view,message:view,log:view,integration:view,mdm:view,srm:view,wms:view,mes:view,qms:view,report:view,ai:view'),
  ('R-A-BUYER', 'T10001', 'BUYER', '采购员', 'ORG_AND_CHILD', 'mdm:view,srm:view,file:view,message:view,report:view,ai:view'),
  ('R-A-WH', 'T10001', 'WAREHOUSE', '仓管员', 'ORG_AND_CHILD', 'mdm:view,wms:view,file:view,message:view,report:view,ai:view'),
  ('R-A-SUP', 'T10001', 'SUPPLIER', '供应商用户', 'SELF', 'srm:view,file:view,message:view'),
  ('R-B-ADMIN', 'T10002', 'TENANT_ADMIN', '租户管理员', 'TENANT', 'user:view,role:view,menu:view,dict:view,coding:view,file:view,message:view,log:view,integration:view,mdm:view,srm:view,wms:view,mes:view,qms:view,report:view,ai:view'),
  ('R-B-BUYER', 'T10002', 'BUYER', '采购员', 'ORG_AND_CHILD', 'mdm:view,srm:view,file:view,message:view,report:view,ai:view'),
  ('R-B-WH', 'T10002', 'WAREHOUSE', '仓管员', 'ORG_AND_CHILD', 'mdm:view,wms:view,file:view,message:view,report:view,ai:view'),
  ('R-B-SUP', 'T10002', 'SUPPLIER', '供应商用户', 'SELF', 'srm:view,file:view,message:view');

insert into platform_user
  (user_id, tenant_id, tenant_code, username, password_hash, display_name, user_type, org_id, role_codes, data_scope, status)
values
  ('U-ROOT', null, null, 'superadmin', '{demo}admin123', '平台超级管理员', 'PLATFORM_ADMIN', null, 'SUPER_ADMIN', 'ALL', 'ENABLED'),
  ('U-A-ADMIN', 'T10001', 'ALPHA', 'alpha_admin', '{demo}admin123', 'Alpha 租户管理员', 'TENANT_ADMIN', 'ORG-A-HQ', 'TENANT_ADMIN', 'TENANT', 'ENABLED'),
  ('U-A-BUYER', 'T10001', 'ALPHA', 'alpha_buyer', '{demo}admin123', 'Alpha 采购员', 'BUSINESS_USER', 'ORG-A-PURCHASE', 'BUYER', 'ORG_AND_CHILD', 'ENABLED'),
  ('U-A-WH', 'T10001', 'ALPHA', 'alpha_warehouse', '{demo}admin123', 'Alpha 仓管员', 'BUSINESS_USER', 'ORG-A-WAREHOUSE', 'WAREHOUSE', 'ORG_AND_CHILD', 'ENABLED'),
  ('U-A-SUP', 'T10001', 'ALPHA', 'alpha_supplier', '{demo}admin123', 'Alpha 供应商用户', 'SUPPLIER_USER', 'ORG-A-SUPPLIER', 'SUPPLIER', 'SELF', 'ENABLED'),
  ('U-B-ADMIN', 'T10002', 'BETA', 'beta_admin', '{demo}admin123', 'Beta 租户管理员', 'TENANT_ADMIN', 'ORG-B-HQ', 'TENANT_ADMIN', 'TENANT', 'ENABLED'),
  ('U-B-BUYER', 'T10002', 'BETA', 'beta_buyer', '{demo}admin123', 'Beta 采购员', 'BUSINESS_USER', 'ORG-B-PURCHASE', 'BUYER', 'ORG_AND_CHILD', 'ENABLED'),
  ('U-B-WH', 'T10002', 'BETA', 'beta_warehouse', '{demo}admin123', 'Beta 仓管员', 'BUSINESS_USER', 'ORG-B-WAREHOUSE', 'WAREHOUSE', 'ORG_AND_CHILD', 'ENABLED'),
  ('U-B-SUP', 'T10002', 'BETA', 'beta_supplier', '{demo}admin123', 'Beta 供应商用户', 'SUPPLIER_USER', 'ORG-B-SUPPLIER', 'SUPPLIER', 'SELF', 'ENABLED');

insert into platform_dict_type
  (dict_id, tenant_id, dict_type, dict_name, status)
values
  ('GLOBAL-sys_status', null, 'sys_status', '启停状态', 'ENABLED'),
  ('A-order_status', 'T10001', 'order_status', '订单状态', 'ENABLED'),
  ('A-approval_status', 'T10001', 'approval_status', '审批状态', 'ENABLED'),
  ('B-order_status', 'T10002', 'order_status', '订单状态', 'ENABLED'),
  ('B-document_type', 'T10002', 'document_type', '单据类型', 'ENABLED');

insert into platform_coding_rule
  (rule_id, tenant_id, rule_name, prefix, date_pattern, sequence_length, next_sequence, status)
values
  ('CR-A-PO', 'T10001', '采购订单号', 'PO-A', 'yyyyMMdd', 5, 1, 'ENABLED'),
  ('CR-A-ASN', 'T10001', '送货单号', 'ASN-A', 'yyyyMMdd', 5, 1, 'ENABLED'),
  ('CR-A-IN', 'T10001', '入库单号', 'IN-A', 'yyyyMMdd', 5, 1, 'ENABLED'),
  ('CR-B-PO', 'T10002', '采购订单号', 'PO-B', 'yyyyMMdd', 5, 1, 'ENABLED'),
  ('CR-B-OUT', 'T10002', '出库单号', 'OUT-B', 'yyyyMMdd', 5, 1, 'ENABLED'),
  ('CR-B-SET', 'T10002', '对账单号', 'SET-B', 'yyyyMM', 4, 1, 'ENABLED');

insert into platform_file
  (file_id, tenant_id, file_name, file_type, file_size, uploader)
values
  ('F-A-001', 'T10001', '年度采购框架合同.pdf', 'CONTRACT', 238000, 'alpha_buyer'),
  ('F-A-002', 'T10001', '送货单导入模板.xlsx', 'IMPORT_TEMPLATE', 42000, 'alpha_warehouse'),
  ('F-B-001', 'T10002', '设备委外报价单.pdf', 'QUOTATION', 99000, 'beta_buyer'),
  ('F-B-002', 'T10002', '生产异常附件.png', 'ATTACHMENT', 512000, 'beta_admin');

insert into platform_message
  (message_id, tenant_id, receiver, message_type, title, read_status)
values
  ('M-A-001', 'T10001', 'alpha_admin', 'TODO', '供应商准入待审批 2 条', 'UNREAD'),
  ('M-A-002', 'T10001', 'alpha_warehouse', 'WARNING', '库龄超过 90 天库存 3 条', 'UNREAD'),
  ('M-B-001', 'T10002', 'beta_admin', 'NOTICE', 'MES 工单延期预警 1 条', 'UNREAD'),
  ('M-B-002', 'T10002', 'beta_supplier', 'TODO', '报价单待提交 1 条', 'READ');

insert into platform_operation_log
  (log_id, tenant_id, operator, action, content)
values
  ('OP-001', 'T10001', 'alpha_admin', 'TENANT_LOGIN', '租户管理员登录'),
  ('OP-002', 'T10001', 'alpha_buyer', 'SRM_ORDER_CREATE', '创建采购协同草稿'),
  ('OP-003', 'T10002', 'beta_admin', 'MODULE_GRANT_VIEW', '查看模块授权'),
  ('OP-004', 'T10002', 'beta_buyer', 'FILE_UPLOAD', '上传报价单附件');

insert into platform_integration_log
  (log_id, tenant_id, system_code, endpoint, status, summary)
values
  ('IF-001', 'T10001', 'ERP', '/api/erp/purchase-orders', 'SUCCESS', '同步采购订单 12 条'),
  ('IF-002', 'T10001', 'SAP', '/sap/materials', 'PENDING', '物料主数据增量任务等待执行'),
  ('IF-003', 'T10002', 'MES_GATEWAY', '/gateway/work-orders', 'SUCCESS', '同步工单 5 条'),
  ('IF-004', 'T10002', 'OA', '/oa/approvals', 'FAILED', '审批状态回写失败，待重试');

