const BUSINESS_MODULES = new Set(['SRM', 'WMS', 'MES', 'QMS', 'EAM', 'REPORT', 'AI']);

export const moduleCatalog = [
  { moduleCode: 'SRM', moduleName: '供应商协同 SRM', moduleType: 'BUSINESS' },
  { moduleCode: 'WMS', moduleName: '仓储管理 WMS', moduleType: 'BUSINESS' },
  { moduleCode: 'MES', moduleName: '生产管理 MES', moduleType: 'BUSINESS' },
  { moduleCode: 'QMS', moduleName: '质量管理 QMS', moduleType: 'BUSINESS' },
  { moduleCode: 'EAM', moduleName: '设备资产 EAM', moduleType: 'BUSINESS' },
  { moduleCode: 'REPORT', moduleName: '数据看板', moduleType: 'PLATFORM' },
  { moduleCode: 'AI', moduleName: 'AI 助手', moduleType: 'PLATFORM' }
];

export const packagePlans = [
  { packageId: 'BASIC', packageName: '基础版', moduleCodes: ['SRM', 'REPORT'], userLimit: 30, supplierLimit: 100, warehouseLimit: 2, validDays: 365 },
  { packageId: 'PRO', packageName: '专业版', moduleCodes: ['SRM', 'WMS', 'MES', 'REPORT'], userLimit: 100, supplierLimit: 500, warehouseLimit: 5, validDays: 365 },
  { packageId: 'FLAGSHIP', packageName: '旗舰版', moduleCodes: ['SRM', 'WMS', 'MES', 'QMS', 'EAM', 'REPORT', 'AI'], userLimit: 300, supplierLimit: 2000, warehouseLimit: 20, validDays: 365 },
  { packageId: 'ENTERPRISE', packageName: '企业专属版', moduleCodes: ['SRM', 'WMS', 'MES', 'QMS', 'EAM', 'REPORT', 'AI'], userLimit: 9999, supplierLimit: 99999, warehouseLimit: 999, validDays: 1095 }
];

export const tenants = [
  { tenantId: 'T10001', tenantCode: 'ALPHA', tenantName: '华东制造测试租户', contactName: '张经理', contactPhone: '13800001001', status: 'ENABLED', packageId: 'PRO', expireTime: '2027-07-06', remark: '开通 SRM、WMS、数据看板；MES 暂未启用。' },
  { tenantId: 'T10002', tenantCode: 'BETA', tenantName: '华南装备测试租户', contactName: '李经理', contactPhone: '13800001002', status: 'ENABLED', packageId: 'FLAGSHIP', expireTime: '2027-07-06', remark: '开通 SRM、MES、QMS、数据看板、AI 助手；WMS 暂未启用。' }
];

export const tenantModuleGrants = [
  { tenantId: 'T10001', moduleCode: 'SRM', enabled: true, expireTime: '2027-07-06' },
  { tenantId: 'T10001', moduleCode: 'WMS', enabled: true, expireTime: '2027-07-06' },
  { tenantId: 'T10001', moduleCode: 'MES', enabled: false, expireTime: '2027-07-06' },
  { tenantId: 'T10001', moduleCode: 'QMS', enabled: false, expireTime: '2027-07-06' },
  { tenantId: 'T10001', moduleCode: 'EAM', enabled: false, expireTime: '2027-07-06' },
  { tenantId: 'T10001', moduleCode: 'REPORT', enabled: true, expireTime: '2027-07-06' },
  { tenantId: 'T10001', moduleCode: 'AI', enabled: false, expireTime: '2027-07-06' },
  { tenantId: 'T10002', moduleCode: 'SRM', enabled: true, expireTime: '2027-07-06' },
  { tenantId: 'T10002', moduleCode: 'WMS', enabled: false, expireTime: '2027-07-06' },
  { tenantId: 'T10002', moduleCode: 'MES', enabled: true, expireTime: '2027-07-06' },
  { tenantId: 'T10002', moduleCode: 'QMS', enabled: true, expireTime: '2027-07-06' },
  { tenantId: 'T10002', moduleCode: 'EAM', enabled: false, expireTime: '2027-07-06' },
  { tenantId: 'T10002', moduleCode: 'REPORT', enabled: true, expireTime: '2027-07-06' },
  { tenantId: 'T10002', moduleCode: 'AI', enabled: true, expireTime: '2027-07-06' }
];

export const roles = [
  { roleId: 'R-PLATFORM-SUPER', tenantId: null, roleCode: 'SUPER_ADMIN', roleName: '平台超级管理员', dataScope: 'ALL', permissions: ['*'] },
  { roleId: 'R-A-ADMIN', tenantId: 'T10001', roleCode: 'TENANT_ADMIN', roleName: '租户管理员', dataScope: 'TENANT', permissions: ['user:view', 'role:view', 'menu:view', 'dict:view', 'coding:view', 'file:view', 'message:view', 'log:view', 'integration:view', 'mdm:view', 'srm:view', 'wms:view', 'mes:view', 'qms:view', 'report:view', 'ai:view'] },
  { roleId: 'R-A-BUYER', tenantId: 'T10001', roleCode: 'BUYER', roleName: '采购员', dataScope: 'ORG_AND_CHILD', permissions: ['mdm:view', 'srm:view', 'file:view', 'message:view', 'report:view', 'ai:view'] },
  { roleId: 'R-A-PM', tenantId: 'T10001', roleCode: 'PURCHASE_MANAGER', roleName: '采购经理', dataScope: 'ORG_AND_CHILD', permissions: ['mdm:view', 'srm:view', 'file:view', 'message:view', 'report:view', 'ai:view'] },
  { roleId: 'R-A-WH', tenantId: 'T10001', roleCode: 'WAREHOUSE', roleName: '仓管员', dataScope: 'ORG_AND_CHILD', permissions: ['mdm:view', 'wms:view', 'file:view', 'message:view', 'report:view', 'ai:view'] },
  { roleId: 'R-A-SUP', tenantId: 'T10001', roleCode: 'SUPPLIER', roleName: '供应商用户', dataScope: 'SELF', permissions: ['srm:view', 'file:view', 'message:view'] },
  { roleId: 'R-B-ADMIN', tenantId: 'T10002', roleCode: 'TENANT_ADMIN', roleName: '租户管理员', dataScope: 'TENANT', permissions: ['user:view', 'role:view', 'menu:view', 'dict:view', 'coding:view', 'file:view', 'message:view', 'log:view', 'integration:view', 'mdm:view', 'srm:view', 'wms:view', 'mes:view', 'qms:view', 'report:view', 'ai:view'] },
  { roleId: 'R-B-BUYER', tenantId: 'T10002', roleCode: 'BUYER', roleName: '采购员', dataScope: 'ORG_AND_CHILD', permissions: ['mdm:view', 'srm:view', 'file:view', 'message:view', 'report:view', 'ai:view'] },
  { roleId: 'R-B-PM', tenantId: 'T10002', roleCode: 'PURCHASE_MANAGER', roleName: '采购经理', dataScope: 'ORG_AND_CHILD', permissions: ['mdm:view', 'srm:view', 'file:view', 'message:view', 'report:view', 'ai:view'] },
  { roleId: 'R-B-WH', tenantId: 'T10002', roleCode: 'WAREHOUSE', roleName: '仓管员', dataScope: 'ORG_AND_CHILD', permissions: ['mdm:view', 'wms:view', 'file:view', 'message:view', 'report:view', 'ai:view'] },
  { roleId: 'R-B-SUP', tenantId: 'T10002', roleCode: 'SUPPLIER', roleName: '供应商用户', dataScope: 'SELF', permissions: ['srm:view', 'file:view', 'message:view'] }
];

export const organizations = [
  { orgId: 'ORG-A-HQ', tenantId: 'T10001', orgName: '华东制造总部', parentId: '', status: 'ENABLED' },
  { orgId: 'ORG-A-PURCHASE', tenantId: 'T10001', orgName: '采购部', parentId: 'ORG-A-HQ', status: 'ENABLED' },
  { orgId: 'ORG-A-WAREHOUSE', tenantId: 'T10001', orgName: '仓储部', parentId: 'ORG-A-HQ', status: 'ENABLED' },
  { orgId: 'ORG-A-SUPPLIER', tenantId: 'T10001', orgName: '外部供应商组织', parentId: '', status: 'ENABLED' },
  { orgId: 'ORG-B-HQ', tenantId: 'T10002', orgName: '华南装备总部', parentId: '', status: 'ENABLED' },
  { orgId: 'ORG-B-PURCHASE', tenantId: 'T10002', orgName: '采购部', parentId: 'ORG-B-HQ', status: 'ENABLED' },
  { orgId: 'ORG-B-WAREHOUSE', tenantId: 'T10002', orgName: '仓储部', parentId: 'ORG-B-HQ', status: 'ENABLED' },
  { orgId: 'ORG-B-SUPPLIER', tenantId: 'T10002', orgName: '外部供应商组织', parentId: '', status: 'ENABLED' }
];

export const users = [
  { userId: 'U-ROOT', tenantId: null, tenantCode: null, username: 'superadmin', password: 'admin123', displayName: '平台超级管理员', userType: 'PLATFORM_ADMIN', orgId: '', roleCodes: ['SUPER_ADMIN'], dataScope: 'ALL', status: 'ENABLED' },
  { userId: 'U-A-ADMIN', tenantId: 'T10001', tenantCode: 'ALPHA', username: 'alpha_admin', password: 'admin123', displayName: 'Alpha 租户管理员', userType: 'TENANT_ADMIN', orgId: 'ORG-A-HQ', roleCodes: ['TENANT_ADMIN'], dataScope: 'TENANT', status: 'ENABLED' },
  { userId: 'U-A-BUYER', tenantId: 'T10001', tenantCode: 'ALPHA', username: 'alpha_buyer', password: 'admin123', displayName: 'Alpha 采购员', userType: 'BUSINESS_USER', orgId: 'ORG-A-PURCHASE', roleCodes: ['BUYER'], dataScope: 'ORG_AND_CHILD', status: 'ENABLED' },
  { userId: 'U-A-PM', tenantId: 'T10001', tenantCode: 'ALPHA', username: 'alpha_manager', password: 'admin123', displayName: 'Alpha 采购经理', userType: 'BUSINESS_USER', orgId: 'ORG-A-PURCHASE', roleCodes: ['PURCHASE_MANAGER'], dataScope: 'ORG_AND_CHILD', status: 'ENABLED' },
  { userId: 'U-A-WH', tenantId: 'T10001', tenantCode: 'ALPHA', username: 'alpha_warehouse', password: 'admin123', displayName: 'Alpha 仓管员', userType: 'BUSINESS_USER', orgId: 'ORG-A-WAREHOUSE', roleCodes: ['WAREHOUSE'], dataScope: 'ORG_AND_CHILD', status: 'ENABLED' },
  { userId: 'U-A-SUP', tenantId: 'T10001', tenantCode: 'ALPHA', username: 'alpha_supplier', password: 'admin123', displayName: 'Alpha 供应商用户', userType: 'SUPPLIER_USER', orgId: 'ORG-A-SUPPLIER', roleCodes: ['SUPPLIER'], dataScope: 'SELF', status: 'ENABLED' },
  { userId: 'U-A-SUP-QA', tenantId: 'T10001', tenantCode: 'ALPHA', username: 'alpha_supplier_qc', password: 'admin123', displayName: 'Alpha 供应商质检用户', userType: 'SUPPLIER_USER', orgId: 'ORG-A-SUPPLIER', roleCodes: ['SUPPLIER'], dataScope: 'SELF', status: 'ENABLED' },
  { userId: 'U-B-ADMIN', tenantId: 'T10002', tenantCode: 'BETA', username: 'beta_admin', password: 'admin123', displayName: 'Beta 租户管理员', userType: 'TENANT_ADMIN', orgId: 'ORG-B-HQ', roleCodes: ['TENANT_ADMIN'], dataScope: 'TENANT', status: 'ENABLED' },
  { userId: 'U-B-BUYER', tenantId: 'T10002', tenantCode: 'BETA', username: 'beta_buyer', password: 'admin123', displayName: 'Beta 采购员', userType: 'BUSINESS_USER', orgId: 'ORG-B-PURCHASE', roleCodes: ['BUYER'], dataScope: 'ORG_AND_CHILD', status: 'ENABLED' },
  { userId: 'U-B-PM', tenantId: 'T10002', tenantCode: 'BETA', username: 'beta_manager', password: 'admin123', displayName: 'Beta 采购经理', userType: 'BUSINESS_USER', orgId: 'ORG-B-PURCHASE', roleCodes: ['PURCHASE_MANAGER'], dataScope: 'ORG_AND_CHILD', status: 'ENABLED' },
  { userId: 'U-B-WH', tenantId: 'T10002', tenantCode: 'BETA', username: 'beta_warehouse', password: 'admin123', displayName: 'Beta 仓管员', userType: 'BUSINESS_USER', orgId: 'ORG-B-WAREHOUSE', roleCodes: ['WAREHOUSE'], dataScope: 'ORG_AND_CHILD', status: 'ENABLED' },
  { userId: 'U-B-SUP', tenantId: 'T10002', tenantCode: 'BETA', username: 'beta_supplier', password: 'admin123', displayName: 'Beta 供应商用户', userType: 'SUPPLIER_USER', orgId: 'ORG-B-SUPPLIER', roleCodes: ['SUPPLIER'], dataScope: 'SELF', status: 'ENABLED' },
  { userId: 'U-B-SUP-QA', tenantId: 'T10002', tenantCode: 'BETA', username: 'beta_supplier_qc', password: 'admin123', displayName: 'Beta 供应商质检用户', userType: 'SUPPLIER_USER', orgId: 'ORG-B-SUPPLIER', roleCodes: ['SUPPLIER'], dataScope: 'SELF', status: 'ENABLED' }
];

export const dictionaryTypes = [
  { dictId: 'GLOBAL-sys_status', tenantId: null, dictType: 'sys_status', dictName: '启停状态', status: 'ENABLED' },
  { dictId: 'A-order_status', tenantId: 'T10001', dictType: 'order_status', dictName: '订单状态', status: 'ENABLED' },
  { dictId: 'A-approval_status', tenantId: 'T10001', dictType: 'approval_status', dictName: '审批状态', status: 'ENABLED' },
  { dictId: 'B-order_status', tenantId: 'T10002', dictType: 'order_status', dictName: '订单状态', status: 'ENABLED' },
  { dictId: 'B-document_type', tenantId: 'T10002', dictType: 'document_type', dictName: '单据类型', status: 'ENABLED' }
];

export const codingRules = [
  { ruleId: 'CR-A-PO', tenantId: 'T10001', ruleName: '采购订单号', prefix: 'PO-A', datePattern: 'yyyyMMdd', sequenceLength: 5, nextSequence: 1, status: 'ENABLED' },
  { ruleId: 'CR-A-ASN', tenantId: 'T10001', ruleName: '送货单号', prefix: 'ASN-A', datePattern: 'yyyyMMdd', sequenceLength: 5, nextSequence: 1, status: 'ENABLED' },
  { ruleId: 'CR-A-IN', tenantId: 'T10001', ruleName: '入库单号', prefix: 'IN-A', datePattern: 'yyyyMMdd', sequenceLength: 5, nextSequence: 1, status: 'ENABLED' },
  { ruleId: 'CR-B-PO', tenantId: 'T10002', ruleName: '采购订单号', prefix: 'PO-B', datePattern: 'yyyyMMdd', sequenceLength: 5, nextSequence: 1, status: 'ENABLED' },
  { ruleId: 'CR-B-OUT', tenantId: 'T10002', ruleName: '出库单号', prefix: 'OUT-B', datePattern: 'yyyyMMdd', sequenceLength: 5, nextSequence: 1, status: 'ENABLED' },
  { ruleId: 'CR-B-SET', tenantId: 'T10002', ruleName: '对账单号', prefix: 'SET-B', datePattern: 'yyyyMM', sequenceLength: 4, nextSequence: 1, status: 'ENABLED' }
];

export const files = [
  { fileId: 'F-A-001', tenantId: 'T10001', fileName: '年度采购框架合同.pdf', fileType: 'CONTRACT', fileSize: '238 KB', uploader: 'alpha_buyer' },
  { fileId: 'F-A-002', tenantId: 'T10001', fileName: '送货单导入模板.xlsx', fileType: 'IMPORT_TEMPLATE', fileSize: '42 KB', uploader: 'alpha_warehouse' },
  { fileId: 'F-B-001', tenantId: 'T10002', fileName: '设备委外报价单.pdf', fileType: 'QUOTATION', fileSize: '99 KB', uploader: 'beta_buyer' },
  { fileId: 'F-B-002', tenantId: 'T10002', fileName: '生产异常附件.png', fileType: 'ATTACHMENT', fileSize: '512 KB', uploader: 'beta_admin' }
];

export const messages = [
  { messageId: 'M-A-001', tenantId: 'T10001', receiver: 'alpha_admin', messageType: 'TODO', title: '供应商准入待审批 2 条', readStatus: 'UNREAD' },
  { messageId: 'M-A-002', tenantId: 'T10001', receiver: 'alpha_warehouse', messageType: 'WARNING', title: '库龄超过 90 天库存 3 条', readStatus: 'UNREAD' },
  { messageId: 'M-B-001', tenantId: 'T10002', receiver: 'beta_admin', messageType: 'NOTICE', title: 'MES 工单延期预警 1 条', readStatus: 'UNREAD' },
  { messageId: 'M-B-002', tenantId: 'T10002', receiver: 'beta_supplier', messageType: 'TODO', title: '报价单待提交 1 条', readStatus: 'READ' }
];

export const operationLogs = [
  { logId: 'OP-001', tenantId: 'T10001', operator: 'alpha_admin', action: 'TENANT_LOGIN', content: '租户管理员登录' },
  { logId: 'OP-002', tenantId: 'T10001', operator: 'alpha_buyer', action: 'SRM_ORDER_CREATE', content: '创建采购协同草稿' },
  { logId: 'OP-003', tenantId: 'T10002', operator: 'beta_admin', action: 'MODULE_GRANT_VIEW', content: '查看模块授权' },
  { logId: 'OP-004', tenantId: 'T10002', operator: 'beta_buyer', action: 'FILE_UPLOAD', content: '上传报价单附件' }
];

export const integrationLogs = [
  { logId: 'IF-001', tenantId: 'T10001', systemCode: 'ERP', endpoint: '/api/erp/purchase-orders', status: 'SUCCESS', summary: '同步采购订单 12 条' },
  { logId: 'IF-002', tenantId: 'T10001', systemCode: 'SAP', endpoint: '/sap/materials', status: 'PENDING', summary: '物料主数据增量任务等待执行' },
  { logId: 'IF-003', tenantId: 'T10002', systemCode: 'MES_GATEWAY', endpoint: '/gateway/work-orders', status: 'SUCCESS', summary: '同步工单 5 条' },
  { logId: 'IF-004', tenantId: 'T10002', systemCode: 'OA', endpoint: '/oa/approvals', status: 'FAILED', summary: '审批状态回写失败，待重试' }
];

export const mdmSuppliers = [
  { supplierId: '111001', tenantId: 'T10001', supplierCode: 'SUP-CATL-001', supplierName: 'CATL 电芯供应商', supplierType: 'MATERIAL', vmiFlag: true, legacyWmsCode: 'SUP-CATL-001', status: 'ACTIVE' },
  { supplierId: '111002', tenantId: 'T10001', supplierCode: 'SUP-DHL-004', supplierName: 'DHL 仓储物流', supplierType: 'LOGISTICS', vmiFlag: false, legacyWmsCode: 'SUP-DHL-004', status: 'ACTIVE' },
  { supplierId: '111003', tenantId: 'T10001', supplierCode: 'SUP-FOX-018', supplierName: '富士康结构件供应商', supplierType: 'MATERIAL', vmiFlag: false, legacyWmsCode: 'SUP-FOX-018', status: 'ACTIVE' },
  { supplierId: '111004', tenantId: 'T10001', supplierCode: 'SUP-SF-012', supplierName: '顺丰高价值运输', supplierType: 'LOGISTICS', vmiFlag: false, legacyWmsCode: 'SUP-SF-012', status: 'ACTIVE' },
  { supplierId: '111005', tenantId: 'T10001', supplierCode: 'SUP-GREE-021', supplierName: '格力电控部件', supplierType: 'MATERIAL', vmiFlag: true, legacyWmsCode: 'SUP-GREE-021', status: 'ACTIVE' },
  { supplierId: '111006', tenantId: 'T10001', supplierCode: 'SUP-HOLD-099', supplierName: '华东暂停合作供应商', supplierType: 'SERVICE', vmiFlag: false, legacyWmsCode: 'SUP-HOLD-099', status: 'INACTIVE' },
  { supplierId: '121001', tenantId: 'T10002', supplierCode: 'SUP-CATL-001', supplierName: 'CATL 华南供应商', supplierType: 'MATERIAL', vmiFlag: true, legacyWmsCode: 'SUP-CATL-001', status: 'ACTIVE' },
  { supplierId: '121002', tenantId: 'T10002', supplierCode: 'SUP-BYD-002', supplierName: '比亚迪线束供应商', supplierType: 'MATERIAL', vmiFlag: true, legacyWmsCode: 'SUP-BYD-002', status: 'ACTIVE' },
  { supplierId: '121003', tenantId: 'T10002', supplierCode: 'SUP-SZLOG-006', supplierName: '深圳精益物流', supplierType: 'LOGISTICS', vmiFlag: false, legacyWmsCode: 'SUP-SZLOG-006', status: 'ACTIVE' },
  { supplierId: '121004', tenantId: 'T10002', supplierCode: 'SUP-MIDEA-016', supplierName: '美的注塑件供应商', supplierType: 'MATERIAL', vmiFlag: false, legacyWmsCode: 'SUP-MIDEA-016', status: 'ACTIVE' },
  { supplierId: '121005', tenantId: 'T10002', supplierCode: 'SUP-RISK-088', supplierName: '华南高风险供应商', supplierType: 'SERVICE', vmiFlag: false, legacyWmsCode: 'SUP-RISK-088', status: 'INACTIVE' },
  { supplierId: '121006', tenantId: 'T10002', supplierCode: 'SUP-NEW-031', supplierName: '华南新准入供应商', supplierType: 'MATERIAL', vmiFlag: false, legacyWmsCode: 'SUP-NEW-031', status: 'ACTIVE' }
];

export const mdmCustomers = [
  { customerId: '112001', tenantId: 'T10001', customerCode: 'CUST-TESLA-001', customerName: 'Tesla Energy China', customerType: 'DIRECT', vmiFlag: true, legacyWmsCode: 'CUST-TESLA-001', status: 'ACTIVE' },
  { customerId: '112002', tenantId: 'T10001', customerCode: '1000', customerName: '海兴电力', customerType: 'OWNER', vmiFlag: false, legacyWmsCode: '1000', status: 'ACTIVE' },
  { customerId: '122001', tenantId: 'T10002', customerCode: 'CUST-TESLA-001', customerName: 'Tesla Energy South China', customerType: 'DIRECT', vmiFlag: true, legacyWmsCode: 'CUST-TESLA-001', status: 'ACTIVE' },
  { customerId: '122002', tenantId: 'T10002', customerCode: '3060', customerName: '杭州利沃得', customerType: 'OWNER', vmiFlag: false, legacyWmsCode: '3060', status: 'ACTIVE' }
];

export const mdmMaterials = [
  { materialId: '113001', tenantId: 'T10001', materialCode: 'GT3-10KD1R11004', materialName: '三相并网逆变器', productCode: 'GT3-10KD1R11004', unitCode: 'PCS', manageSnFlag: true, manageBatchFlag: true, sapPlant: '3060', sapStorageLocation: '1001', legacyWmsCode: 'GT3-10KD1R11004', status: 'ACTIVE' },
  { materialId: '113002', tenantId: 'T10001', materialCode: 'SP-BMS-001', materialName: 'BMS 控制板', productCode: 'SP-BMS-001', unitCode: 'PCS', manageSnFlag: true, manageBatchFlag: true, sapPlant: '3060', sapStorageLocation: '1001', legacyWmsCode: 'SP-BMS-001', status: 'ACTIVE' },
  { materialId: '123001', tenantId: 'T10002', materialCode: 'GT3-10KD1R11004', materialName: '三相并网逆变器', productCode: 'GT3-10KD1R11004', unitCode: 'PCS', manageSnFlag: true, manageBatchFlag: true, sapPlant: '3060', sapStorageLocation: '2001', legacyWmsCode: 'GT3-10KD1R11004', status: 'ACTIVE' },
  { materialId: '123002', tenantId: 'T10002', materialCode: 'SP-CABLE-001', materialName: '高压线束', productCode: 'SP-CABLE-001', unitCode: 'PCS', manageSnFlag: false, manageBatchFlag: true, sapPlant: '3060', sapStorageLocation: '2001', legacyWmsCode: 'SP-CABLE-001', status: 'ACTIVE' }
];

export const mdmPlants = [
  { plantId: '114001', tenantId: 'T10001', plantCode: 'PLANT-HZ', plantName: '杭州制造工厂', sapPlantCode: '3060', city: '杭州', status: 'ACTIVE' },
  { plantId: '124001', tenantId: 'T10002', plantCode: 'PLANT-SZ', plantName: '深圳制造工厂', sapPlantCode: '3060', city: '深圳', status: 'ACTIVE' }
];

export const mdmWarehouses = [
  { warehouseId: '115001', tenantId: 'T10001', warehouseCode: 'WH-HZ-CENTRAL', warehouseName: '杭州集团总仓', warehouseType: 'CENTRAL', sapPlantCode: '3060', sapStorageLocation: '1001', legacyWmsCode: 'WH-HZ-CENTRAL', status: 'ACTIVE' },
  { warehouseId: '115002', tenantId: 'T10001', warehouseCode: 'WH-SUP-CATL-VMI', warehouseName: 'CATL 供应商 VMI 仓', warehouseType: 'SUPPLIER_VMI', sapPlantCode: '3060', sapStorageLocation: '1002', legacyWmsCode: 'WH-SUP-CATL-VMI', status: 'ACTIVE' },
  { warehouseId: '125001', tenantId: 'T10002', warehouseCode: 'WH-HZ-CENTRAL', warehouseName: '华南集团总仓', warehouseType: 'CENTRAL', sapPlantCode: '3060', sapStorageLocation: '2001', legacyWmsCode: 'WH-HZ-CENTRAL', status: 'ACTIVE' }
];

export const mdmLocations = [
  { locationId: '117001', tenantId: 'T10001', warehouseCode: 'WH-HZ-CENTRAL', areaCode: 'AREA-GOOD-01', locationCode: 'A01-01-01', qualityStatusLimit: 'QUALIFIED', frozenFlag: false, status: 'ACTIVE' },
  { locationId: '117002', tenantId: 'T10001', warehouseCode: 'WH-HZ-CENTRAL', areaCode: 'AREA-QC-01', locationCode: 'QC-01-01', qualityStatusLimit: 'PENDING', frozenFlag: false, status: 'ACTIVE' },
  { locationId: '127001', tenantId: 'T10002', warehouseCode: 'WH-HZ-CENTRAL', areaCode: 'AREA-GOOD-01', locationCode: 'A01-01-01', qualityStatusLimit: 'QUALIFIED', frozenFlag: false, status: 'ACTIVE' }
];

export const mdmUnits = [
  { unitId: '110001', tenantId: 'T10001', unitCode: 'PCS', unitName: '件', baseUnitFlag: true, status: 'ACTIVE' },
  { unitId: '110002', tenantId: 'T10001', unitCode: 'BOX', unitName: '箱', baseUnitFlag: false, status: 'ACTIVE' },
  { unitId: '120001', tenantId: 'T10002', unitCode: 'PCS', unitName: '件', baseUnitFlag: true, status: 'ACTIVE' },
  { unitId: '120002', tenantId: 'T10002', unitCode: 'BOX', unitName: '箱', baseUnitFlag: false, status: 'ACTIVE' }
];

export const mdmRules = [
  { ruleId: '119001', tenantId: 'T10001', ruleType: 'SN', ruleCode: 'SN_GT3_RULE', ruleName: 'GT3 SN 规则', sampleCode: 'SN-MIX-GT3-0001', status: 'ACTIVE' },
  { ruleId: '119101', tenantId: 'T10001', ruleType: 'BATCH', ruleCode: 'BATCH_INBOUND_RULE', ruleName: '入库批次规则', sampleCode: 'BATCH-IN202606110001-10', status: 'ACTIVE' },
  { ruleId: '118001', tenantId: 'T10001', ruleType: 'BARCODE', ruleCode: 'PALLET_RULE', ruleName: '托盘码规则', sampleCode: 'PLT-HZ-00001', status: 'ACTIVE' },
  { ruleId: '129001', tenantId: 'T10002', ruleType: 'SN', ruleCode: 'SN_GT3_RULE', ruleName: 'GT3 SN 规则', sampleCode: 'SN-SZ-GT3-0001', status: 'ACTIVE' },
  { ruleId: '129101', tenantId: 'T10002', ruleType: 'BATCH', ruleCode: 'BATCH_INBOUND_RULE', ruleName: '入库批次规则', sampleCode: 'BATCH-IN202606110001-10', status: 'ACTIVE' }
];

export function authenticate(username, password) {
  const user = users.find((item) => item.username === username && item.password === password);
  if (!user) {
    return null;
  }

  const tenant = user.tenantId ? tenants.find((item) => item.tenantId === user.tenantId) : null;
  const packagePlan = tenant ? packagePlans.find((item) => item.packageId === tenant.packageId) : null;
  const authorizedModules = getAuthorizedModules(user.tenantId, isSuperAdmin(user));
  const permissions = getPermissions(user);

  return {
    token: `demo-${Date.now()}`,
    user: sanitizeUser(user),
    tenant,
    packagePlan,
    authorizedModules,
    permissions
  };
}

export function demoLogins() {
  return users.map((user) => ({
    username: user.username,
    password: user.password,
    displayName: user.displayName,
    tenantCode: user.tenantCode || 'PLATFORM',
    roleCodes: user.roleCodes,
    dataScope: user.dataScope
  }));
}

export function getAuthorizedModules(tenantId, superAdmin = false) {
  if (superAdmin) {
    return moduleCatalog;
  }
  return tenantModuleGrants
    .filter((grant) => grant.tenantId === tenantId && grant.enabled)
    .map((grant) => moduleCatalog.find((module) => module.moduleCode === grant.moduleCode))
    .filter(Boolean);
}

export function getVisibleMenusForSession(session, menuTree) {
  return menuTree
    .map((menu) => filterVisibleMenuNode(session, menu))
    .filter(Boolean);
}

export function canAccessRoute(session, route) {
  if (!session) {
    return false;
  }
  return hasRole(session, route.requiredRoles) && hasModule(session, route.moduleCode) && hasPermission(session, route.permissions);
}

export function canAccessMenu(session, menu) {
  if (!session) {
    return false;
  }
  return hasRole(session, menu.requiredRoles) && hasModule(session, menu.moduleCode);
}

function filterVisibleMenuNode(session, node, inherited = {}) {
  const context = {
    moduleCode: node.moduleCode || inherited.moduleCode,
    requiredRoles: node.requiredRoles || inherited.requiredRoles,
    permissions: node.permissions || inherited.permissions
  };

  if (node.children?.length) {
    if (!canAccessMenu(session, context)) {
      return null;
    }

    const children = node.children
      .map((child) => filterVisibleMenuNode(session, child, context))
      .filter(Boolean);

    return children.length
      ? {
          ...node,
          moduleCode: context.moduleCode,
          requiredRoles: context.requiredRoles,
          permissions: context.permissions,
          children
        }
      : null;
  }

  const route = {
    ...node,
    moduleCode: context.moduleCode,
    requiredRoles: context.requiredRoles,
    permissions: context.permissions
  };

  return canAccessRoute(session, route) ? route : null;
}

export function tenantRows(session, rows) {
  if (isSuperAdmin(session.user)) {
    return rows;
  }
  return rows.filter((row) => row.tenantId === session.user.tenantId || row.tenantId === null);
}

export function tenantOnlyRows(session, rows) {
  if (isSuperAdmin(session.user)) {
    return rows;
  }
  return rows.filter((row) => row.tenantId === session.user.tenantId);
}

export function moduleGrantsForTenant(tenantId) {
  return tenantModuleGrants
    .filter((grant) => grant.tenantId === tenantId)
    .map((grant) => ({
      ...grant,
      moduleName: moduleCatalog.find((module) => module.moduleCode === grant.moduleCode)?.moduleName || grant.moduleCode
    }));
}

export function getPermissions(user) {
  if (isSuperAdmin(user)) {
    return ['*'];
  }
  return roles
    .filter((role) => role.tenantId === user.tenantId && user.roleCodes.includes(role.roleCode))
    .flatMap((role) => role.permissions);
}

export function isSuperAdmin(user) {
  return Boolean(user?.roleCodes?.includes('SUPER_ADMIN'));
}

export function headersForSession(session) {
  const isSupplier = session.user.roleCodes?.includes('SUPPLIER') || session.user.userType === 'SUPPLIER_USER';
  return {
    'X-Tenant-Id': session.user.tenantId || '',
    'X-Tenant-Code': session.user.tenantCode || '',
    'X-User-Id': session.user.userId,
    'X-Username': session.user.username,
    'X-Data-Scope': isSupplier ? 'SUPPLIER' : session.user.dataScope,
    'X-Platform-Super-Admin': String(isSuperAdmin(session.user))
  };
}

function hasRole(session, requiredRoles = []) {
  if (!requiredRoles.length || isSuperAdmin(session.user)) {
    return true;
  }
  return session.user.roleCodes.some((role) => requiredRoles.includes(role));
}

function hasModule(session, moduleCode) {
  if (!moduleCode || !BUSINESS_MODULES.has(moduleCode) || isSuperAdmin(session.user)) {
    return true;
  }
  return session.authorizedModules.some((module) => module.moduleCode === moduleCode);
}

function hasPermission(session, permissions = []) {
  if (!permissions.length || session.permissions.includes('*')) {
    return true;
  }
  return permissions.some((permission) => session.permissions.includes(permission));
}

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}
