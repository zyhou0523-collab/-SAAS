import { menus } from './menu.js';

const dashboardRoute = {
  path: '/dashboard',
  title: '平台首页',
  section: 'Platform Workspace',
  module: 'platform-bootstrap',
  moduleCode: 'PLATFORM',
  permissions: ['platform:view'],
  requiredRoles: ['SUPER_ADMIN', 'TENANT_ADMIN', 'BUYER', 'WAREHOUSE', 'SUPPLIER']
};

const menuRoutes = flattenMenuRoutes(menus);
const routesByPath = new Map(menuRoutes.map((route) => [route.path, route]));

const srmStructuredRoutes = [
  ...crudRoutes('/srm/suppliers', '供应商档案', ['create', 'edit/:id', 'detail/:id']),
  ...crudRoutes('/srm/supplier-admission', '供应商准入', ['detail/:id', 'audit/:id']),
  ...crudRoutes('/srm/supplier-qualifications', '供应商资质', ['detail/:id', 'edit/:id']),
  ...crudRoutes('/srm/supplier-users', '供应商用户绑定', ['detail/:id', 'edit/:id']),
  ...crudRoutes('/srm/inquiries', '询价单管理', ['create', 'edit/:id', 'detail/:id', 'publish/:id']),
  ...crudRoutes('/srm/quotations', '报价单管理', ['submit/:id', 'detail/:id']),
  ...crudRoutes('/srm/price-compare', '价格对比', ['detail/:id']),
  ...crudRoutes('/srm/purchase-orders', '采购订单', ['create', 'edit/:id', 'detail/:id', 'confirm/:id']),
  ...crudRoutes('/srm/order-confirms', '订单确认记录', ['detail/:id']),
  ...crudRoutes('/srm/order-change-records', '订单变更记录', ['detail/:id']),
  ...crudRoutes('/srm/delivery-notices', '送货通知', ['create', 'edit/:id', 'detail/:id']),
  ...crudRoutes('/srm/delivery-plans', '交付计划', ['create', 'edit/:id', 'detail/:id']),
  ...crudRoutes('/srm/delivery-integration-records', '对外交互记录', ['detail/:id']),
  ...crudRoutes('/srm/fulfillment-results', '履约结果', ['create', 'detail/:id']),
  ...crudRoutes('/srm/fulfillment-exceptions', '履约异常', ['detail/:id']),
  ...crudRoutes('/srm/reconciliations', '对账单', ['create', 'detail/:id', 'confirm/:id']),
  ...crudRoutes('/srm/invoices', '发票登记', ['create', 'edit/:id', 'detail/:id'])
];

const wmsStructuredRoutes = [
  ...wmsCrudRoutes('/wms/warehouses', 'Warehouse Master'),
  ...wmsCrudRoutes('/wms/areas', 'Area Master'),
  ...wmsCrudRoutes('/wms/locations', 'Location Master'),
  ...wmsCrudRoutes('/wms/inbound-orders', 'Inbound Order'),
  ...wmsCrudRoutes('/wms/receipts', 'Receipt'),
  ...wmsCrudRoutes('/wms/outbound-orders', 'Outbound Order'),
  ...wmsCrudRoutes('/wms/pick-tasks', 'Pick Task'),
  ...wmsCrudRoutes('/wms/shipments', 'Shipment'),
  ...wmsCrudRoutes('/wms/inventories', 'Inventory'),
  ...wmsCrudRoutes('/wms/inventory-transactions', 'Inventory Transaction'),
  ...wmsCrudRoutes('/wms/sns', 'Serial Number'),
  ...wmsCrudRoutes('/wms/stocktakes', 'Stocktake'),
  ...wmsCrudRoutes('/wms/transfers', 'Transfer')
];

const legacyRoutes = [
  legacy('/srm/supplier/profile', '/srm/suppliers/list', '供应商档案'),
  legacy('/srm/supplier/admission', '/srm/supplier-admission/list', '供应商准入'),
  legacy('/srm/supplier/qualification', '/srm/supplier-qualifications/list', '供应商资质'),
  legacy('/srm/supplier/users', '/srm/supplier-users/list', '供应商用户绑定'),
  legacy('/srm/sourcing/inquiries', '/srm/inquiries/list', '询价单管理'),
  legacy('/srm/sourcing/quotations', '/srm/quotations/list', '报价单管理'),
  legacy('/srm/sourcing/price-compare', '/srm/price-compare/list', '价格对比'),
  legacy('/srm/purchase/orders', '/srm/purchase-orders/list', '采购订单'),
  legacy('/srm/purchase/confirms', '/srm/order-confirms/list', '订单确认记录'),
  legacy('/srm/purchase/change-records', '/srm/order-change-records/list', '订单变更记录'),
  legacy('/srm/delivery/notices', '/srm/delivery-notices/list', '送货通知'),
  legacy('/srm/delivery/integration-records', '/srm/delivery-integration-records/list', '对外交互记录'),
  legacy('/srm/delivery/wms-sync', '/srm/delivery-integration-records/list', '对外交互记录'),
  legacy('/srm/fulfillment/results', '/srm/fulfillment-results/list', '履约结果'),
  legacy('/srm/receipt/results', '/srm/fulfillment-results/list', '履约结果'),
  legacy('/srm/fulfillment/exceptions', '/srm/fulfillment-exceptions/list', '履约异常'),
  legacy('/srm/receipt/exceptions', '/srm/fulfillment-exceptions/list', '履约异常'),
  legacy('/srm/settlement/reconciliations', '/srm/reconciliations/list', '对账单'),
  legacy('/srm/settlement/invoices', '/srm/invoices/list', '发票登记'),
  legacy('/srm/portal', '/srm/portal/home', '供应商门户'),
  legacy('/srm/settings', '/srm/settings/dictionaries', 'SRM 设置'),
  legacy('/mdm/rules', '/mdm/units', '单位主数据')
];

export const routes = [
  dashboardRoute,
  ...menuRoutes,
  ...srmStructuredRoutes,
  ...wmsStructuredRoutes,
  ...legacyRoutes
];

export function findRoute(path) {
  const normalizedPath = path || '/dashboard';
  const exact = routes.find((route) => route.path === normalizedPath);
  if (exact) {
    return withRouteMatch(exact, normalizedPath, {});
  }

  for (const route of routes) {
    const params = matchDynamicPath(route.path, normalizedPath);
    if (params) {
      return withRouteMatch(route, normalizedPath, params);
    }
  }

  return withRouteMatch(routes[0], '/dashboard', {});
}

function flattenMenuRoutes(menuItems, inherited = {}) {
  return menuItems.flatMap((item) => {
    const context = {
      section: inherited.section || item.title,
      group: item.children && inherited.section ? item.title : inherited.group,
      badge: item.badge || inherited.badge,
      moduleCode: item.moduleCode || inherited.moduleCode,
      requiredRoles: item.requiredRoles || inherited.requiredRoles,
      permissions: item.permissions || inherited.permissions
    };

    if (item.children?.length) {
      return flattenMenuRoutes(item.children, context);
    }

    if (!item.path) {
      return [];
    }

    return [{
      ...item,
      section: context.section,
      group: context.group,
      badge: context.badge,
      moduleCode: item.moduleCode || context.moduleCode,
      requiredRoles: item.requiredRoles || context.requiredRoles,
      permissions: item.permissions || context.permissions
    }];
  });
}

function crudRoutes(basePath, title, actions) {
  const listRoute = routesByPath.get(`${basePath}/list`);
  const defaults = {
    title,
    section: '供应商协同 SRM',
    badge: 'SR',
    module: 'module-srm',
    moduleCode: 'SRM',
    permissions: ['srm:view'],
    requiredRoles: ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'FINANCE', 'SUPPLIER'],
    listPath: `${basePath}/list`,
    hidden: true
  };

  return actions.map((action) => ({
    ...defaults,
    ...(listRoute || {}),
    title: actionTitle(title, action),
    path: `${basePath}/${action}`,
    listPath: `${basePath}/list`,
    pageMode: action.split('/')[0],
    hidden: true
  }));
}

function wmsCrudRoutes(basePath, title) {
  const listRoute = routesByPath.get(`${basePath}/list`);
  const defaults = {
    title,
    section: 'Warehouse WMS',
    badge: 'WM',
    module: 'module-wms',
    moduleCode: 'WMS',
    permissions: ['wms:view'],
    requiredRoles: ['TENANT_ADMIN', 'WAREHOUSE'],
    listPath: `${basePath}/list`,
    hidden: true
  };

  return ['detail/:id'].map((action) => ({
    ...defaults,
    ...(listRoute || {}),
    title: `${title} Detail`,
    path: `${basePath}/${action}`,
    listPath: `${basePath}/list`,
    pageMode: 'detail',
    hidden: true
  }));
}

function actionTitle(title, action) {
  const mode = action.split('/')[0];
  const labels = {
    create: `新增${title}`,
    edit: `编辑${title}`,
    detail: `${title}详情`,
    audit: `${title}审核`,
    publish: `${title}发布`,
    submit: `${title}提交`,
    confirm: `${title}确认`
  };
  return labels[mode] || title;
}

function legacy(path, canonicalPath, title) {
  return {
    path,
    canonicalPath,
    title,
    section: '供应商协同 SRM',
    badge: 'SR',
    module: path.startsWith('/mdm') ? 'platform-mdm' : 'module-srm',
    moduleCode: path.startsWith('/mdm') ? 'MDM' : 'SRM',
    permissions: path.startsWith('/mdm') ? ['mdm:view'] : ['srm:view'],
    requiredRoles: path.startsWith('/mdm')
      ? ['TENANT_ADMIN', 'BUYER', 'WAREHOUSE']
      : ['TENANT_ADMIN', 'BUYER', 'PURCHASE_MANAGER', 'WAREHOUSE', 'FINANCE', 'SUPPLIER'],
    hidden: true
  };
}

function matchDynamicPath(pattern, actualPath) {
  if (!pattern.includes(':')) {
    return null;
  }

  const patternParts = pattern.split('/').filter(Boolean);
  const actualParts = actualPath.split('/').filter(Boolean);

  if (patternParts.length !== actualParts.length) {
    return null;
  }

  return patternParts.reduce((params, part, index) => {
    if (params === null) {
      return null;
    }
    if (part.startsWith(':')) {
      return { ...params, [part.slice(1)]: decodeURIComponent(actualParts[index]) };
    }
    return part === actualParts[index] ? params : null;
  }, {});
}

function withRouteMatch(route, actualPath, params) {
  return {
    ...route,
    actualPath,
    pattern: route.path,
    path: actualPath,
    params
  };
}
