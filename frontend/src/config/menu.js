export const menus = [
  {
    id: 'platform',
    title: '平台管理',
    badge: 'PL',
    moduleCode: 'PLATFORM',
    requiredRoles: ['SUPER_ADMIN'],
    children: [
      { title: '平台概览', path: '/platform/overview', module: 'platform-common', permissions: ['platform:view'] },
      { title: '操作日志', path: '/settings/logs', module: 'platform-common', permissions: ['log:view'] }
    ]
  },
  {
    id: 'tenant',
    title: '租户管理',
    badge: 'TN',
    moduleCode: 'PLATFORM',
    requiredRoles: ['SUPER_ADMIN'],
    children: [
      { title: '租户列表', path: '/tenant/list', module: 'platform-tenant', permissions: ['tenant:view'] },
      { title: '套餐管理', path: '/tenant/packages', module: 'platform-tenant', permissions: ['package:view'] },
      { title: '模块授权', path: '/tenant/modules', module: 'platform-tenant', permissions: ['module:grant'] }
    ]
  },
  {
    id: 'mdm',
    title: '主数据中心',
    badge: 'MD',
    moduleCode: 'MDM',
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'WAREHOUSE'],
    children: [
      { title: '物料主数据', path: '/mdm/materials', module: 'platform-mdm', permissions: ['mdm:view'] },
      { title: '供应商主数据', path: '/mdm/suppliers', module: 'platform-mdm', permissions: ['mdm:view'] },
      { title: '客户主数据', path: '/mdm/customers', module: 'platform-mdm', permissions: ['mdm:view'] },
      { title: '工厂仓库库位', path: '/mdm/warehouses', module: 'platform-mdm', permissions: ['mdm:view'] },
      { title: '单位与规则', path: '/mdm/rules', module: 'platform-mdm', permissions: ['mdm:view'] }
    ]
  },
  {
    id: 'srm',
    title: '供应商协同 SRM',
    badge: 'SR',
    moduleCode: 'SRM',
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'SUPPLIER'],
    children: [
      { title: '供应商门户', path: '/srm/portal', module: 'module-srm', permissions: ['srm:view'] },
      { title: '采购协同', path: '/srm/purchase', module: 'module-srm', permissions: ['srm:view'] },
      { title: '绩效管理', path: '/srm/performance', module: 'module-srm', permissions: ['srm:view'] }
    ]
  },
  {
    id: 'wms',
    title: '仓储管理 WMS',
    badge: 'WM',
    moduleCode: 'WMS',
    requiredRoles: ['TENANT_ADMIN', 'WAREHOUSE'],
    children: [
      { title: '仓库作业台', path: '/wms/workbench', module: 'module-wms', permissions: ['wms:view'] },
      { title: '库存管理', path: '/wms/inventory', module: 'module-wms', permissions: ['wms:view'] },
      { title: '出入库管理', path: '/wms/movements', module: 'module-wms', permissions: ['wms:view'] }
    ]
  },
  {
    id: 'mes',
    title: '生产管理 MES',
    badge: 'ME',
    moduleCode: 'MES',
    requiredRoles: ['TENANT_ADMIN'],
    children: [
      { title: '生产工单', path: '/mes/work-orders', module: 'module-mes', permissions: ['mes:view'] },
      { title: '工序执行', path: '/mes/operations', module: 'module-mes', permissions: ['mes:view'] },
      { title: '报工与异常', path: '/mes/reports', module: 'module-mes', permissions: ['mes:view'] }
    ]
  },
  {
    id: 'qms',
    title: '质量管理 QMS',
    badge: 'QM',
    moduleCode: 'QMS',
    requiredRoles: ['TENANT_ADMIN'],
    children: [
      { title: '检验任务', path: '/qms/inspection', module: 'module-qms', permissions: ['qms:view'] },
      { title: '不合格处理', path: '/qms/nonconformance', module: 'module-qms', permissions: ['qms:view'] }
    ]
  },
  {
    id: 'eam',
    title: '设备资产 EAM',
    badge: 'EA',
    moduleCode: 'EAM',
    requiredRoles: ['TENANT_ADMIN'],
    children: [
      { title: '设备台账', path: '/eam/assets', module: 'module-eam', permissions: ['eam:view'] },
      { title: '点检保养', path: '/eam/maintenance', module: 'module-eam', permissions: ['eam:view'] }
    ]
  },
  {
    id: 'integration',
    title: '集成中心',
    badge: 'IN',
    moduleCode: 'PLATFORM',
    requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN'],
    children: [
      { title: '连接器管理', path: '/integration/connectors', module: 'platform-integration', permissions: ['integration:view'] },
      { title: '开放 API', path: '/integration/open-api', module: 'platform-integration', permissions: ['integration:view'] },
      { title: '接口日志', path: '/integration/logs', module: 'platform-integration', permissions: ['integration:view'] }
    ]
  },
  {
    id: 'report',
    title: '数据看板',
    badge: 'RP',
    moduleCode: 'REPORT',
    requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN', 'BUYER', 'WAREHOUSE'],
    children: [
      { title: '经营看板', path: '/report/business', module: 'platform-report', permissions: ['report:view'] },
      { title: '供应链指标', path: '/report/supply-chain', module: 'platform-report', permissions: ['report:view'] },
      { title: '报表配置', path: '/report/designer', module: 'platform-report', permissions: ['report:view'] }
    ]
  },
  {
    id: 'ai',
    title: 'AI 助手',
    badge: 'AI',
    moduleCode: 'AI',
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'WAREHOUSE'],
    children: [
      { title: '智能助手', path: '/ai/assistant', module: 'platform-ai', permissions: ['ai:view'] },
      { title: '知识库', path: '/ai/knowledge', module: 'platform-ai', permissions: ['ai:view'] }
    ]
  },
  {
    id: 'settings',
    title: '系统设置',
    badge: 'ST',
    moduleCode: 'PLATFORM',
    requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN'],
    children: [
      { title: '用户与组织', path: '/settings/users', module: 'platform-permission', permissions: ['user:view'] },
      { title: '角色与菜单', path: '/settings/roles', module: 'platform-permission', permissions: ['role:view'] },
      { title: '字典管理', path: '/settings/dictionaries', module: 'platform-mdm', permissions: ['dict:view'] },
      { title: '编码规则', path: '/settings/coding-rules', module: 'platform-mdm', permissions: ['coding:view'] },
      { title: '文件中心', path: '/settings/files', module: 'platform-file', permissions: ['file:view'] },
      { title: '消息中心', path: '/settings/messages', module: 'platform-message', permissions: ['message:view'] }
    ]
  }
];
