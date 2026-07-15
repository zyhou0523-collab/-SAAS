export const menus = [
  {
    id: 'platform',
    title: '平台管理',
    badge: 'PL',
    moduleCode: 'PLATFORM',
    requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN'],
    children: [
      {
        title: '平台概览',
        children: [
          { title: '平台首页', path: '/platform/overview', module: 'platform-common', permissions: ['platform:view'] }
        ]
      },
      {
        title: '租户运营',
        requiredRoles: ['SUPER_ADMIN'],
        children: [
          { title: '租户管理', path: '/tenant/list', module: 'platform-tenant', permissions: ['tenant:view'] },
          { title: '套餐管理', path: '/tenant/packages', module: 'platform-tenant', permissions: ['package:view'] },
          { title: '模块授权', path: '/tenant/modules', module: 'platform-tenant', permissions: ['module:grant'] }
        ]
      },
      {
        title: '组织权限',
        children: [
          { title: '用户管理', path: '/settings/users', module: 'platform-permission', permissions: ['user:view'] },
          { title: '组织管理', path: '/settings/organizations', module: 'platform-permission', permissions: ['user:view'] },
          { title: '角色管理', path: '/settings/roles', module: 'platform-permission', permissions: ['role:view'] },
          { title: '菜单管理', path: '/settings/menus', module: 'platform-permission', permissions: ['role:view'] }
        ]
      },
      {
        title: '系统配置',
        children: [
          { title: '字典管理', path: '/settings/dictionaries', module: 'platform-mdm', permissions: ['dict:view'] },
          { title: '编码规则', path: '/settings/coding-rules', module: 'platform-mdm', permissions: ['coding:view'] },
          { title: '系统参数', path: '/settings/parameters', module: 'platform-common', permissions: ['platform:view'] }
        ]
      },
      {
        title: '平台能力',
        children: [
          { title: '文件中心', path: '/settings/files', module: 'platform-file', permissions: ['file:view'] },
          { title: '消息中心', path: '/settings/messages', module: 'platform-message', permissions: ['message:view'] }
        ]
      },
      {
        title: '日志审计',
        children: [
          { title: '操作日志', path: '/settings/logs', module: 'platform-common', permissions: ['log:view'] },
          { title: '接口日志', path: '/integration/logs', module: 'platform-integration', permissions: ['integration:view'] },
          { title: '登录日志', path: '/settings/login-logs', module: 'platform-common', permissions: ['log:view'] }
        ]
      }
    ]
  },
  {
    id: 'mdm',
    title: '主数据中心',
    badge: 'MD',
    moduleCode: 'MDM',
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'WAREHOUSE'],
    children: [
      {
        title: 'MDM 工作台',
        children: [
          { title: '主数据概览', path: '/mdm/dashboard', module: 'platform-mdm', permissions: ['mdm:view'] }
        ]
      },
      {
        title: '业务伙伴',
        children: [
          { title: '供应商主数据', path: '/mdm/suppliers', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '客户主数据', path: '/mdm/customers', module: 'platform-mdm', permissions: ['mdm:view'] }
        ]
      },
      {
        title: '物料产品',
        children: [
          { title: '物料/产品主数据', path: '/mdm/materials', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '单位主数据', path: '/mdm/units', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: 'BOM 预留', path: '/mdm/bom', module: 'platform-mdm', permissions: ['mdm:view'] }
        ]
      },
      {
        title: '组织场地',
        children: [
          { title: '工厂主数据', path: '/mdm/plants', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '仓库主数据', path: '/mdm/warehouses', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '库区主数据', path: '/mdm/areas', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '库位主数据', path: '/mdm/locations', module: 'platform-mdm', permissions: ['mdm:view'] }
        ]
      },
      {
        title: '规则配置',
        children: [
          { title: '条码规则', path: '/mdm/barcode-rules', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: 'SN 规则', path: '/mdm/sn-rules', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '批次规则', path: '/mdm/batch-rules', module: 'platform-mdm', permissions: ['mdm:view'] }
        ]
      },
      {
        title: '生产资源预留',
        children: [
          { title: '工作中心', path: '/mdm/work-centers', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '产线', path: '/mdm/production-lines', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '设备', path: '/mdm/equipment', module: 'platform-mdm', permissions: ['mdm:view'] }
        ]
      },
      {
        title: 'MDM 设置',
        children: [
          { title: '主数据导入导出', path: '/mdm/import-export', module: 'platform-mdm', permissions: ['mdm:view'] },
          { title: '主数据校验规则', path: '/mdm/validation-rules', module: 'platform-mdm', permissions: ['mdm:view'] }
        ]
      }
    ]
  },
  {
    id: 'srm',
    title: '供应商协同 SRM',
    badge: 'SR',
    moduleCode: 'SRM',
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'FINANCE', 'SUPPLIER'],
    children: [
      {
        title: 'SRM 工作台',
        children: [
          { title: 'SRM 工作台', path: '/srm/dashboard', module: 'module-srm', permissions: ['srm:view'] }
        ]
      },
      {
        title: '供应商管理',
        children: [
          { title: '供应商档案', path: '/srm/suppliers/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'SUPPLIER'] },
          { title: '供应商准入', path: '/srm/supplier-admission/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'SUPPLIER'] },
          { title: '供应商资质', path: '/srm/supplier-qualifications/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'SUPPLIER'] },
          { title: '供应商用户绑定', path: '/srm/supplier-users/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN'] }
        ]
      },
      {
        title: '寻源询价',
        children: [
          { title: '询价单管理', path: '/srm/inquiries/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'SUPPLIER'] },
          { title: '报价单管理', path: '/srm/quotations/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'SUPPLIER'] },
          { title: '价格对比', path: '/srm/price-compare/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER'] }
        ]
      },
      {
        title: '采购协同',
        children: [
          { title: '采购订单', path: '/srm/purchase-orders/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'SUPPLIER'] },
          { title: '订单确认记录', path: '/srm/order-confirms/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'SUPPLIER'] },
          { title: '订单变更记录', path: '/srm/order-change-records/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'SUPPLIER'] }
        ]
      },
      {
        title: '交付协同',
        children: [
          { title: '送货通知', path: '/srm/delivery-notices/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'SUPPLIER'] },
          { title: '交付计划', path: '/srm/delivery-plans/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'SUPPLIER'] },
          { title: '对外交互记录', path: '/srm/delivery-integration-records/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE'] }
        ]
      },
      {
        title: '履约对账',
        children: [
          { title: '履约结果', path: '/srm/fulfillment-results/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'SUPPLIER'] },
          { title: '履约异常', path: '/srm/fulfillment-exceptions/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'SUPPLIER'] },
          { title: '对账单', path: '/srm/reconciliations/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'FINANCE', 'SUPPLIER'] },
          { title: '发票登记', path: '/srm/invoices/list', module: 'module-srm', permissions: ['srm:view'], requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'FINANCE', 'SUPPLIER'] }
        ]
      },
      {
        title: '供应商门户',
        requiredRoles: ['TENANT_ADMIN', 'SUPPLIER'],
        children: [
          { title: '门户首页', path: '/srm/portal/home', module: 'module-srm', permissions: ['srm:view'] },
          { title: '待办事项', path: '/srm/portal/todos', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的询价', path: '/srm/portal/my-inquiries', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的报价', path: '/srm/portal/my-quotations', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的订单', path: '/srm/portal/my-orders', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的送货通知', path: '/srm/portal/my-deliveries', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的履约结果', path: '/srm/portal/my-fulfillment-results', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的对账单', path: '/srm/portal/my-reconciliations', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的发票', path: '/srm/portal/my-invoices', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的企业信息', path: '/srm/portal/my-profile', module: 'module-srm', permissions: ['srm:view'] },
          { title: '我的资质信息', path: '/srm/portal/my-qualifications', module: 'module-srm', permissions: ['srm:view'] }
        ]
      },
      {
        title: 'SRM 设置',
        requiredRoles: ['TENANT_ADMIN'],
        children: [
          { title: 'SRM 字典', path: '/srm/settings/dictionaries', module: 'module-srm', permissions: ['srm:view'] },
          { title: 'SRM 编码规则', path: '/srm/settings/coding-rules', module: 'module-srm', permissions: ['srm:view'] },
          { title: '供应商门户配置', path: '/srm/settings/portal-config', module: 'module-srm', permissions: ['srm:view'] }
        ]
      }
    ]
  },
  {
    id: 'wms',
    title: 'Warehouse WMS',
    badge: 'WM',
    moduleCode: 'WMS',
    requiredRoles: ['TENANT_ADMIN', 'WAREHOUSE'],
    children: [
      {
        title: 'WMS Workspace',
        children: [
          { title: 'WMS Dashboard', path: '/wms/dashboard', module: 'module-wms', permissions: ['wms:view'] }
        ]
      },
      {
        title: 'Master Data',
        children: [
          { title: 'Warehouses', path: '/wms/warehouses/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Areas', path: '/wms/areas/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Locations', path: '/wms/locations/list', module: 'module-wms', permissions: ['wms:view'] }
        ]
      },
      {
        title: 'Inbound',
        children: [
          { title: 'Inbound Orders', path: '/wms/inbound-orders/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Receipts', path: '/wms/receipts/list', module: 'module-wms', permissions: ['wms:view'] }
        ]
      },
      {
        title: 'Outbound',
        children: [
          { title: 'Outbound Orders', path: '/wms/outbound-orders/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Pick Tasks', path: '/wms/pick-tasks/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Shipments', path: '/wms/shipments/list', module: 'module-wms', permissions: ['wms:view'] }
        ]
      },
      {
        title: 'Inventory',
        children: [
          { title: 'Inventory Balance', path: '/wms/inventories/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Inventory Transactions', path: '/wms/inventory-transactions/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Serial Numbers', path: '/wms/sns/list', module: 'module-wms', permissions: ['wms:view'] }
        ]
      },
      {
        title: 'Stocktake and Transfer',
        children: [
          { title: 'Stocktakes', path: '/wms/stocktakes/list', module: 'module-wms', permissions: ['wms:view'] },
          { title: 'Transfers', path: '/wms/transfers/list', module: 'module-wms', permissions: ['wms:view'] }
        ]
      },
      {
        title: 'Mobile',
        children: [
          { title: 'Mobile Operations', path: '/wms/mobile/operations', module: 'module-wms', permissions: ['wms:view'] }
        ]
      }
    ]
  },
  {
    id: 'mes',
    title: '生产管理 MES',
    badge: 'ME',
    moduleCode: 'MES',
    requiredRoles: ['TENANT_ADMIN'],
    children: [
      {
        title: '生产执行',
        children: [
          { title: '生产工单', path: '/mes/work-orders', module: 'module-mes', permissions: ['mes:view'] },
          { title: '工序执行', path: '/mes/operations', module: 'module-mes', permissions: ['mes:view'] },
          { title: '报工与异常', path: '/mes/reports', module: 'module-mes', permissions: ['mes:view'] }
        ]
      },
      {
        title: '资源预留',
        children: [
          { title: '生产资源', path: '/mes/resources', module: 'module-mes', permissions: ['mes:view'] }
        ]
      }
    ]
  },
  {
    id: 'oa',
    title: '协同办公 OA',
    badge: 'OA',
    moduleCode: 'PLATFORM',
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE'],
    children: [
      {
        title: '流程协同预留',
        children: [
          { title: '待办中心', path: '/oa/todos', module: 'module-oa', permissions: ['platform:view'] },
          { title: '审批流程', path: '/oa/workflows', module: 'module-oa', permissions: ['platform:view'] }
        ]
      }
    ]
  },
  {
    id: 'qms',
    title: '质量管理 QMS',
    badge: 'QM',
    moduleCode: 'QMS',
    requiredRoles: ['TENANT_ADMIN'],
    children: [
      {
        title: '质量作业',
        children: [
          { title: '检验任务', path: '/qms/inspection', module: 'module-qms', permissions: ['qms:view'] },
          { title: '不合格处理', path: '/qms/nonconformance', module: 'module-qms', permissions: ['qms:view'] }
        ]
      }
    ]
  },
  {
    id: 'eam',
    title: '设备资产 EAM',
    badge: 'EA',
    moduleCode: 'EAM',
    requiredRoles: ['TENANT_ADMIN'],
    children: [
      {
        title: '设备运维',
        children: [
          { title: '设备台账', path: '/eam/assets', module: 'module-eam', permissions: ['eam:view'] },
          { title: '点检保养', path: '/eam/maintenance', module: 'module-eam', permissions: ['eam:view'] }
        ]
      }
    ]
  },
  {
    id: 'integration',
    title: '集成中心',
    badge: 'IN',
    moduleCode: 'PLATFORM',
    requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN'],
    children: [
      {
        title: '集成配置',
        children: [
          { title: '连接器管理', path: '/integration/connectors', module: 'platform-integration', permissions: ['integration:view'] },
          { title: '开放 API', path: '/integration/open-api', module: 'platform-integration', permissions: ['integration:view'] }
        ]
      },
      {
        title: '集成审计',
        children: [
          { title: '接口日志', path: '/integration/logs', module: 'platform-integration', permissions: ['integration:view'] }
        ]
      }
    ]
  },
  {
    id: 'report',
    title: '数据看板',
    badge: 'RP',
    moduleCode: 'REPORT',
    requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN', 'BUYER', 'WAREHOUSE'],
    children: [
      {
        title: '经营分析',
        children: [
          { title: '经营看板', path: '/report/business', module: 'platform-report', permissions: ['report:view'] },
          { title: '供应链指标', path: '/report/supply-chain', module: 'platform-report', permissions: ['report:view'] }
        ]
      },
      {
        title: '报表配置',
        children: [
          { title: '报表设计器', path: '/report/designer', module: 'platform-report', permissions: ['report:view'] }
        ]
      }
    ]
  },
  {
    id: 'ai',
    title: 'AI 助手',
    badge: 'AI',
    moduleCode: 'AI',
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'WAREHOUSE'],
    children: [
      {
        title: '智能工作台',
        children: [
          { title: '智能助手', path: '/ai/assistant', module: 'platform-ai', permissions: ['ai:view'] },
          { title: '知识库', path: '/ai/knowledge', module: 'platform-ai', permissions: ['ai:view'] }
        ]
      }
    ]
  }
];
