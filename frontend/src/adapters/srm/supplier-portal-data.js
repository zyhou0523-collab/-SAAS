import { moduleCatalog, moduleGrantsForTenant, packagePlans, tenants } from '../../mock/foundation-data.js';
import { listDeliveryNotices } from '../../mock/srm/delivery-notice-data.js';
import {
  listFulfillmentResults,
  listInvoices,
  listReconciliations
} from '../../mock/srm/fulfillment-settlement-data.js';
import { listPurchaseOrders } from '../../mock/srm/purchase-order-data.js';
import { listInquiries, listQuotations } from '../../mock/srm/sourcing-data.js';
import {
  contextFromSession,
  listSrmSuppliers,
  listSupplierQualifications,
  supplierIdsForContext
} from '../../mock/srm/supplier-data.js';
import { detailResource, pageResource } from './runtime.js';

const statusLabels = {
  DRAFT: '草稿',
  PUBLISHED: '已发布',
  QUOTING: '报价中',
  PRICED: '已核价',
  CLOSED: '已关闭',
  SUBMITTED: '已提交',
  ACCEPTED: '已采纳',
  NOT_ACCEPTED: '未采纳',
  SUPPLIER_CONFIRMING: '待供应商确认',
  PENDING: '待确认',
  CONFIRMED: '已确认',
  DELIVERING: '送货中',
  COMPLETED: '已完成',
  SYNCING_WMS: '同步 WMS 中',
  SYNCED_WMS: '已同步 WMS',
  RECEIVED: '已收货',
  PARTIAL_FULFILLED: '部分履约',
  FULLY_FULFILLED: '完全履约',
  EXCEPTION: '异常',
  PENDING_SUPPLIER_CONFIRM: '待供应商确认',
  INVOICED: '已开票',
  REGISTERED: '已登记',
  VERIFIED: '已核验',
  VALID: '有效',
  EXPIRING: '即将过期',
  EXPIRED: '已过期',
  PENDING_REVIEW: '待审核'
};

export function getSupplierPortalDashboard(session) {
  return detailResource(session, '/supplier-portal/dashboard', mockDashboard(session), normalizeDashboard);
}

export function listSupplierPortalTodos(session, filters = {}) {
  return pageResource(session, 'srm.portal.todos', '/supplier-portal/todos', filters, mockTodos(session));
}

export function listSupplierPortalInquiries(session, filters = {}) {
  return pageResource(session, 'srm.portal.inquiries', '/supplier-portal/inquiries', filters, mockInquiries(session, filters));
}

export function listSupplierPortalQuotations(session, filters = {}) {
  return pageResource(session, 'srm.portal.quotations', '/supplier-portal/quotations', filters, mockQuotations(session, filters));
}

export function listSupplierPortalOrders(session, filters = {}) {
  return pageResource(session, 'srm.portal.orders', '/supplier-portal/purchase-orders', filters, mockOrders(session, filters));
}

export function listSupplierPortalDeliveries(session, filters = {}) {
  return pageResource(session, 'srm.portal.deliveries', '/supplier-portal/delivery-notices', filters, mockDeliveries(session, filters));
}

export function listSupplierPortalFulfillmentResults(session, filters = {}) {
  return pageResource(session, 'srm.portal.fulfillmentResults', '/supplier-portal/fulfillment-results', filters, mockFulfillmentResults(session, filters));
}

export function listSupplierPortalReconciliations(session, filters = {}) {
  return pageResource(session, 'srm.portal.reconciliations', '/supplier-portal/reconciliations', filters, mockReconciliations(session, filters));
}

export function listSupplierPortalInvoices(session, filters = {}) {
  return pageResource(session, 'srm.portal.invoices', '/supplier-portal/invoices', filters, mockInvoices(session, filters));
}

export function getSupplierPortalProfile(session) {
  return detailResource(session, '/supplier-portal/profile', mockProfile(session), normalizeProfile);
}

export function listSupplierPortalQualifications(session, filters = {}) {
  return pageResource(session, 'srm.portal.qualifications', '/supplier-portal/qualifications', filters, mockQualifications(session));
}

export function getSrmModuleLicense(session) {
  return detailResource(session, '/module-license/current', mockModuleLicense(session), normalizeLicense);
}

export function listSrmFeaturePermissions(session) {
  return detailResource(session, '/module-license/features', mockFeaturePermissions(session), (value) => Array.isArray(value) ? value : []);
}

export function portalStatusLabel(status) {
  return statusLabels[status] || status || '-';
}

function mockDashboard(session) {
  const inquiries = mockInquiries(session);
  const quotations = mockQuotations(session);
  const orders = mockOrders(session);
  const deliveries = mockDeliveries(session);
  const fulfillments = mockFulfillmentResults(session);
  const reconciliations = mockReconciliations(session);
  const invoices = mockInvoices(session);
  const suppliers = listSrmSuppliers(contextFromSession(session));
  const supplierIds = supplierIdsForContext(contextFromSession(session));

  return normalizeDashboard({
    tenantId: session.user.tenantId || '',
    supplierIds: supplierIds.length ? supplierIds : suppliers.map((item) => item.supplierId),
    supplierNames: suppliers.map((item) => item.supplierName),
    pendingInquiryQuoteCount: inquiries.filter((item) => ['PUBLISHED', 'QUOTING'].includes(item.inquiryStatus)).length,
    pendingOrderConfirmCount: orders.filter((item) => ['SUPPLIER_CONFIRMING', 'PENDING'].includes(item.poStatus) || item.confirmStatus === 'PENDING').length,
    pendingDeliveryNoticeCount: orders.filter((item) => ['CONFIRMED', 'DELIVERING'].includes(item.poStatus)).length,
    pendingFulfillmentFeedbackCount: deliveries.filter((item) => ['SUBMITTED', 'SYNCING_WMS', 'SYNCED_WMS'].includes(item.deliveryStatus)).length,
    pendingReconciliationConfirmCount: reconciliations.filter((item) => item.reconciliationStatus === 'PENDING_SUPPLIER_CONFIRM').length,
    pendingInvoiceRegisterCount: reconciliations.filter((item) => ['CONFIRMED', 'INVOICED'].includes(item.reconciliationStatus)).length,
    activeOrderCount: orders.filter((item) => !['CLOSED', 'CANCELLED'].includes(item.poStatus)).length,
    exceptionCount: fulfillments.filter((item) => item.fulfillmentStatus === 'EXCEPTION' || Number(item.exceptionQty || item.totalExceptionQty || 0) > 0).length,
    recentTodos: mockTodos(session).slice(0, 6),
    recentActivities: recentActivities(orders, deliveries, reconciliations, invoices),
    orderProgress: orders.slice(0, 5),
    reconciliationStatus: reconciliations.slice(0, 5)
  });
}

function mockTodos(session) {
  const todos = [];
  mockInquiries(session).filter((item) => ['PUBLISHED', 'QUOTING'].includes(item.inquiryStatus)).forEach((item) => {
    todos.push(todo('INQUIRY_QUOTE', '待报价询价', item.inquiryNo, item.inquiryTitle, item.inquiryStatus, item.quoteDeadline, '/srm/portal/my-inquiries'));
  });
  mockOrders(session).filter((item) => item.confirmStatus === 'PENDING' || item.poStatus === 'SUPPLIER_CONFIRMING').forEach((item) => {
    todos.push(todo('ORDER_CONFIRM', '待确认采购订单', item.poNo, item.supplierName, item.confirmStatus, item.requiredDeliveryDate, '/srm/portal/my-orders'));
  });
  mockDeliveries(session).filter((item) => ['SUBMITTED', 'SYNCING_WMS'].includes(item.deliveryStatus)).forEach((item) => {
    todos.push(todo('DELIVERY_TRACK', '待跟进入厂送货', item.deliveryNoticeNo, item.purchaseOrderNo, item.deliveryStatus, item.expectedArrivalDate, '/srm/portal/my-deliveries'));
  });
  mockReconciliations(session).filter((item) => item.reconciliationStatus === 'PENDING_SUPPLIER_CONFIRM').forEach((item) => {
    todos.push(todo('RECONCILIATION_CONFIRM', '待确认对账单', item.reconciliationNo, item.purchaseOrderNos, item.reconciliationStatus, item.createTime, '/srm/portal/my-reconciliations'));
  });
  return todos;
}

function mockInquiries(session, filters = {}) {
  const quotations = mockQuotations(session);
  const quotationInquiryIds = new Set(quotations.map((item) => item.inquiryId));
  return filterRows(listInquiries(contextFromSession(session), filters), filters)
    .filter((item) => quotationInquiryIds.has(item.inquiryId) || ['PUBLISHED', 'QUOTING', 'PRICED'].includes(item.inquiryStatus))
    .map((item) => ({
      tenantId: item.tenantId,
      inquiryId: item.inquiryId,
      inquiryNo: item.inquiryNo,
      inquiryTitle: item.inquiryTitle,
      inquiryStatus: item.inquiryStatus,
      quoteDeadline: item.quoteDeadline,
      currency: item.currency,
      lineCount: item.lineCount,
      supplierCount: item.supplierCount,
      quotedSupplierCount: item.quotedSupplierCount,
      poGenerationStatus: item.poGenerationStatus
    }));
}

function mockQuotations(session, filters = {}) {
  return filterRows(listQuotations(contextFromSession(session), filters), filters);
}

function mockOrders(session, filters = {}) {
  return filterRows(listPurchaseOrders(contextFromSession(session), filters), filters);
}

function mockDeliveries(session, filters = {}) {
  return filterRows(listDeliveryNotices(contextFromSession(session), filters), filters);
}

function mockFulfillmentResults(session, filters = {}) {
  return filterRows(listFulfillmentResults(contextFromSession(session), filters), filters);
}

function mockReconciliations(session, filters = {}) {
  return filterRows(listReconciliations(contextFromSession(session), filters), filters);
}

function mockInvoices(session, filters = {}) {
  return filterRows(listInvoices(contextFromSession(session), filters), filters);
}

function mockProfile(session) {
  const suppliers = listSrmSuppliers(contextFromSession(session));
  const supplier = suppliers[0] || {};
  return normalizeProfile({
    tenantId: session.user.tenantId || '',
    userId: session.user.userId,
    username: session.user.username,
    displayName: session.user.displayName,
    supplierIds: suppliers.map((item) => item.supplierId),
    supplierNames: suppliers.map((item) => item.supplierName),
    primarySupplierId: supplier.supplierId || '',
    primarySupplierCode: supplier.supplierCode || '',
    primarySupplierName: supplier.supplierName || '',
    cooperationStatus: supplier.cooperationStatus || '',
    qualificationStatus: supplier.qualificationStatus || ''
  });
}

function mockQualifications(session) {
  const context = contextFromSession(session);
  return listSrmSuppliers(context)
    .flatMap((supplier) => listSupplierQualifications(context, supplier.supplierId)
      .map((item) => ({ ...item, supplierName: supplier.supplierName, supplierCode: supplier.supplierCode })));
}

function mockModuleLicense(session) {
  const tenant = tenants.find((item) => item.tenantId === session.user.tenantId) || {};
  const plan = packagePlans.find((item) => item.packageId === tenant.packageId) || {};
  const srmGrant = moduleGrantsForTenant(session.user.tenantId || '').find((item) => item.moduleCode === 'SRM') || {};
  return normalizeLicense({
    tenantId: session.user.tenantId || '',
    tenantCode: session.user.tenantCode || '',
    packageId: tenant.packageId || plan.packageId || 'PREVIEW',
    packageName: readablePackageName(plan.packageId),
    moduleCode: 'SRM',
    moduleName: '供应商协同 SRM',
    enabled: Boolean(srmGrant.enabled ?? true),
    expireTime: srmGrant.expireTime || tenant.expireTime || '',
    remark: 'Preview Mode 使用租户模块授权兜底数据。',
    features: mockFeaturePermissions(session)
  });
}

function mockFeaturePermissions(session) {
  const enabled = Boolean(moduleGrantsForTenant(session.user.tenantId || '').find((item) => item.moduleCode === 'SRM')?.enabled ?? true);
  return [
    feature('supplier.portal', '供应商门户', enabled),
    feature('supplier.portal.quotation', '在线报价', enabled),
    feature('supplier.portal.orderConfirm', '订单确认', enabled),
    feature('supplier.portal.deliveryNotice', '送货通知', enabled),
    feature('supplier.portal.reconciliation', '对账确认', enabled),
    feature('supplier.portal.invoice', '发票登记', enabled)
  ];
}

function recentActivities(orders, deliveries, reconciliations, invoices) {
  return [
    ...orders.slice(0, 2).map((item) => activity('ORDER', '采购订单更新', item.poNo, item.poStatus, item.updateTime || item.createTime, '/srm/portal/my-orders')),
    ...deliveries.slice(0, 2).map((item) => activity('DELIVERY', '送货通知更新', item.deliveryNoticeNo, item.deliveryStatus, item.updateTime || item.createTime, '/srm/portal/my-deliveries')),
    ...reconciliations.slice(0, 2).map((item) => activity('RECONCILIATION', '对账单更新', item.reconciliationNo, item.reconciliationStatus, item.createTime, '/srm/portal/my-reconciliations')),
    ...invoices.slice(0, 2).map((item) => activity('INVOICE', '发票登记更新', item.invoiceNo, item.invoiceStatus, item.createTime, '/srm/portal/my-invoices'))
  ].slice(0, 6);
}

function todo(todoType, todoTitle, businessNo, businessName, status, deadline, routePath) {
  return {
    todoType,
    todoTitle,
    businessNo,
    businessName,
    status,
    statusName: portalStatusLabel(status),
    deadline,
    routePath
  };
}

function activity(activityType, activityTitle, businessNo, status, eventTime, routePath) {
  return {
    activityType,
    activityTitle,
    businessNo,
    status,
    statusName: portalStatusLabel(status),
    eventTime: eventTime || '',
    routePath
  };
}

function feature(featureCode, featureName, enabled) {
  return {
    featureCode,
    featureName,
    enabled,
    permissionCode: featureCode.replaceAll('.', ':'),
    remark: enabled ? '当前租户已授权' : '当前租户未授权'
  };
}

function filterRows(rows, filters = {}) {
  const keyword = String(filters.keyword || '').trim().toLowerCase();
  const status = String(filters.status || '').trim();
  return rows
    .filter((item) => !status || Object.values(item).includes(status))
    .filter((item) => !keyword || Object.values(item).some((value) => String(value || '').toLowerCase().includes(keyword)));
}

function normalizeDashboard(value = {}) {
  return {
    tenantId: value.tenantId || '',
    supplierIds: value.supplierIds || [],
    supplierNames: value.supplierNames || [],
    pendingInquiryQuoteCount: Number(value.pendingInquiryQuoteCount || 0),
    pendingOrderConfirmCount: Number(value.pendingOrderConfirmCount || 0),
    pendingDeliveryNoticeCount: Number(value.pendingDeliveryNoticeCount ?? value.deliveryNoticeCount ?? 0),
    pendingFulfillmentFeedbackCount: Number(value.pendingFulfillmentFeedbackCount ?? value.fulfillmentResultCount ?? 0),
    pendingReconciliationConfirmCount: Number(value.pendingReconciliationConfirmCount ?? value.reconciliationCount ?? 0),
    pendingInvoiceRegisterCount: Number(value.pendingInvoiceRegisterCount ?? value.invoiceCount ?? 0),
    activeOrderCount: Number(value.activeOrderCount ?? value.quotationCount ?? 0),
    exceptionCount: Number(value.exceptionCount ?? value.alertCount ?? 0),
    recentTodos: value.recentTodos || [],
    recentActivities: value.recentActivities || [],
    orderProgress: value.orderProgress || [],
    reconciliationStatus: value.reconciliationStatus || []
  };
}

function normalizeProfile(value = {}) {
  const supplierIds = value.supplierIds?.length ? value.supplierIds : (value.supplierId ? [value.supplierId] : []);
  const supplierNames = value.supplierNames?.length ? value.supplierNames : (value.supplierName ? [value.supplierName] : []);
  return {
    tenantId: value.tenantId || '',
    userId: value.userId || '',
    username: value.username || '',
    displayName: value.displayName || '',
    supplierIds,
    supplierNames,
    primarySupplierId: value.primarySupplierId || value.supplierId || supplierIds[0] || '',
    primarySupplierCode: value.primarySupplierCode || value.supplierCode || '',
    primarySupplierName: value.primarySupplierName || value.supplierName || supplierNames[0] || '',
    cooperationStatus: value.cooperationStatus || '',
    qualificationStatus: value.qualificationStatus || ''
  };
}

function normalizeLicense(value = {}) {
  return {
    tenantId: value.tenantId || '',
    tenantCode: value.tenantCode || '',
    packageId: value.packageId || '',
    packageName: value.packageName || readablePackageName(value.packageId),
    moduleCode: value.moduleCode || 'SRM',
    moduleName: value.moduleName || moduleCatalog.find((item) => item.moduleCode === 'SRM')?.moduleName || '供应商协同 SRM',
    enabled: Boolean(value.enabled),
    expireTime: value.expireTime || '',
    remark: value.remark || '',
    features: value.features || []
  };
}

function readablePackageName(packageId) {
  const names = {
    BASIC: '基础版',
    PRO: '专业版',
    FLAGSHIP: '旗舰版',
    ENTERPRISE: '企业专属版'
  };
  return names[packageId] || packageId || '未配置套餐';
}
