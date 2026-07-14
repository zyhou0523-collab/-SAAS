import http from 'node:http';
import {
  authenticate,
  codingRules,
  demoLogins,
  dictionaryTypes,
  files,
  getVisibleMenusForSession,
  integrationLogs,
  isSuperAdmin,
  mdmCustomers,
  mdmLocations,
  mdmMaterials,
  mdmPlants,
  mdmRules,
  mdmSuppliers,
  mdmUnits,
  mdmWarehouses,
  messages,
  moduleCatalog,
  moduleGrantsForTenant,
  operationLogs,
  organizations,
  packagePlans,
  roles,
  tenantModuleGrants,
  tenants,
  users
} from '../src/mock/foundation-data.js';
import { menus } from '../src/config/menu.js';
import { getSrmDashboardData, getSrmDashboardPart } from '../src/mock/srm/dashboard-data.js';
import {
  addSupplierContact,
  addSupplierQualification,
  approveAdmission,
  bindSupplierUser,
  disableSupplier,
  enableSupplier,
  getSrmSupplierDetail,
  listSrmSuppliers,
  listSupplierContacts,
  listSupplierQualifications,
  listSupplierUsers,
  supplierIdsForContext,
  rejectAdmission,
  saveSupplierProfile,
  submitAdmission
} from '../src/mock/srm/supplier-data.js';
import {
  cancelInquiry,
  closeInquiry,
  createInquiry,
  getInquiryDetail,
  getPriceCompare,
  getQuotationDetail,
  listInquiries,
  listInquirySuppliers,
  listQuotations,
  publishInquiry,
  recommendPrice,
  saveQuotation,
  submitQuotation,
  updateInquiry,
  withdrawQuotation
} from '../src/mock/srm/sourcing-data.js';
import {
  cancelPurchaseOrder,
  closePurchaseOrder,
  confirmPurchaseOrder,
  createPurchaseOrder,
  emitPurchaseOrderEvent,
  getOrderConfirmDetail,
  getPurchaseOrderDetail,
  getPurchaseOrderSource,
  listConfirmRecords,
  listOrderConfirms,
  listPurchaseOrderEvents,
  listPurchaseOrderIntegrationRecords,
  listPurchaseOrders,
  publishPurchaseOrder,
  rejectPurchaseOrder,
  updatePurchaseOrder
} from '../src/mock/srm/purchase-order-data.js';
import {
  cancelDeliveryNotice,
  closeDeliveryNotice,
  createDeliveryNotice,
  emitDeliveryNoticeEvent,
  getDeliveryNoticeDetail,
  listDeliverableLines,
  listDeliverableOrders,
  listDeliveryChangeRecords,
  listDeliveryIntegrationRecords,
  listDeliveryNotices,
  retryDeliveryIntegration,
  submitDeliveryNotice,
  updateDeliveryNotice
} from '../src/mock/srm/delivery-notice-data.js';
import {
  closeReconciliation,
  createFulfillmentResult,
  createInvoice,
  createReconciliation,
  externalFulfillmentCallback,
  getFulfillmentResultDetail,
  getInvoiceDetail,
  getReconciliationDetail,
  listFulfillmentExceptions,
  listFulfillmentResults,
  listInvoices,
  listReconciliations,
  mockExternalFulfillmentCallback,
  rejectReconciliation,
  submitReconciliation,
  supplierConfirmReconciliation,
  updateInvoice,
  voidInvoice
} from '../src/mock/srm/fulfillment-settlement-data.js';

const port = Number(process.env.API_PORT || 8080);
const host = process.env.API_HOST || '127.0.0.1';
const previewSessions = new Map();

const mdmSources = {
  '/api/platform/mdm/suppliers': mdmSuppliers,
  '/api/platform/mdm/customers': mdmCustomers,
  '/api/platform/mdm/materials': mdmMaterials,
  '/api/platform/mdm/plants': mdmPlants,
  '/api/platform/mdm/warehouses': mdmWarehouses,
  '/api/platform/mdm/locations': mdmLocations,
  '/api/platform/mdm/units': mdmUnits,
  '/api/platform/mdm/rules': mdmRules,
  '/api/platform/mdm/barcode-rules': mdmRules.filter((rule) => rule.ruleType === 'BARCODE'),
  '/api/platform/mdm/sn-rules': mdmRules.filter((rule) => rule.ruleType === 'SN'),
  '/api/platform/mdm/batch-rules': mdmRules.filter((rule) => rule.ruleType === 'BATCH'),
  '/api/platform/mdm/bom': [],
  '/api/platform/mdm/mes-master-data': []
};

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url || '/', `http://${request.headers.host}`);

  if (request.method === 'OPTIONS') {
    sendJson(response, 204, null);
    return;
  }

  try {
    const result = await route(request, requestUrl);
    sendJson(response, result.status || 200, result.body);
  } catch (error) {
    sendJson(response, error.status || 500, fail(error.status || 500, error.message || 'Preview API error'));
  }
});

server.listen(port, host, () => {
  console.log(`Preview API server running at http://${host}:${port}/api/platform/health`);
});

async function route(request, requestUrl) {
  const pathName = requestUrl.pathname.replace(/\/$/, '') || '/';
  const context = requestContext(request, requestUrl);

  if (request.method === 'GET' && pathName === '/api/platform/health') {
    return ok({
      status: 'UP',
      application: 'supply-chain-saas-platform',
      mode: 'preview-api',
      database: 'mock-memory',
      apiBase: '/api/platform',
      checkedAt: new Date().toISOString()
    }, { status: 'UP' });
  }

  if (request.method === 'POST' && pathName === '/api/platform/auth/login') {
    const body = await readJson(request);
    const session = authenticate(body.username, body.password);
    if (!session) {
      return { status: 401, body: fail(401, 'Invalid username or password') };
    }
    previewSessions.set(session.token, contextFromUser(session.user));
    return ok({
      ...session,
      menus: getVisibleMenusForSession(session, menus)
    });
  }

  if (request.method === 'GET' && pathName === '/api/platform/foundation/demo-logins') {
    return ok(demoLogins());
  }

  if (request.method === 'GET' && pathName.startsWith('/api/platform/foundation/isolation-preview/')) {
    const username = decodeURIComponent(pathName.split('/').pop() || '');
    const user = users.find((item) => item.username === username);
    if (!user) {
      return { status: 404, body: fail(404, 'User not found') };
    }
    const session = authenticate(user.username, user.password);
    return ok({
      username,
      tenantId: user.tenantId || 'PLATFORM',
      menus: getVisibleMenusForSession(session, menus).map((menu) => menu.id),
      materials: scopeRows(mdmMaterials, contextFromUser(user), true),
      suppliers: scopeRows(mdmSuppliers, contextFromUser(user), true)
    });
  }

  if (request.method === 'GET' && pathName === '/api/platform/tenants') {
    return ok(scopeRows(tenants, context, false));
  }

  if (request.method === 'GET' && pathName.startsWith('/api/platform/tenants/') && pathName.endsWith('/modules')) {
    const tenantId = pathName.split('/')[4];
    ensureTenantAccess(tenantId, context);
    return ok(moduleGrantsForTenant(tenantId));
  }

  if (request.method === 'GET' && pathName.startsWith('/api/platform/tenants/')) {
    const tenantId = pathName.split('/').pop();
    ensureTenantAccess(tenantId, context);
    const tenant = tenants.find((item) => item.tenantId === tenantId);
    return tenant ? ok(tenant) : { status: 404, body: fail(404, 'Tenant not found') };
  }

  if (request.method === 'GET' && pathName === '/api/platform/packages') {
    return ok(packagePlans);
  }

  if (request.method === 'GET' && pathName === '/api/platform/modules') {
    return ok(moduleCatalog);
  }

  if (request.method === 'GET' && pathName === '/api/platform/modules/current-tenant') {
    return ok(context.tenantId ? moduleGrantsForTenant(context.tenantId) : []);
  }

  if (request.method === 'GET' && pathName === '/api/platform/tenant-module-grants') {
    return ok(scopeRows(tenantModuleGrants, context, true));
  }

  if (request.method === 'GET' && pathName === '/api/platform/users') {
    return ok(scopeRows(users.map(stripPassword), context, false));
  }

  if (request.method === 'GET' && pathName === '/api/platform/organizations') {
    return ok(scopeRows(organizations, context, false));
  }

  if (request.method === 'GET' && pathName === '/api/platform/roles') {
    return ok(scopeRows(roles, context, false));
  }

  if (request.method === 'GET' && pathName === '/api/platform/menus') {
    const session = sessionFromContext(context);
    return ok(getVisibleMenusForSession(session, menus));
  }

  if (request.method === 'GET' && pathName === '/api/platform/permissions/buttons') {
    return ok([
      { permissionCode: 'create', buttonName: '新增' },
      { permissionCode: 'edit', buttonName: '编辑' },
      { permissionCode: 'delete', buttonName: '删除' },
      { permissionCode: 'enable', buttonName: '启用' },
      { permissionCode: 'disable', buttonName: '停用' },
      { permissionCode: 'import', buttonName: '导入' },
      { permissionCode: 'export', buttonName: '导出' }
    ]);
  }

  if (request.method === 'GET' && pathName === '/api/platform/permissions/data-scopes') {
    return ok(['ALL', 'TENANT', 'ORG_AND_CHILD', 'SELF']);
  }

  if (request.method === 'GET' && pathName === '/api/platform/dict/types') {
    return ok(scopeRows(dictionaryTypes, context, false));
  }

  if (request.method === 'GET' && pathName === '/api/platform/dict/items') {
    return ok([]);
  }

  if (request.method === 'GET' && pathName === '/api/platform/coding-rules') {
    return ok(scopeRows(codingRules, context, true));
  }

  if (request.method === 'GET' && pathName === '/api/platform/files') {
    return ok(scopeRows(files, context, true));
  }

  if (request.method === 'GET' && pathName === '/api/platform/messages') {
    return ok(scopeRows(messages, context, true));
  }

  if (request.method === 'GET' && pathName === '/api/platform/logs/operations') {
    return ok(scopeRows(operationLogs, context, true));
  }

  if (request.method === 'GET' && pathName === '/api/platform/logs/integrations') {
    return ok(scopeRows(integrationLogs, context, true));
  }

  if (request.method === 'GET' && Object.hasOwn(mdmSources, pathName)) {
    return ok(scopeRows(mdmSources[pathName], context, true));
  }

  if (request.method === 'GET' && pathName === '/api/srm/module-license/current') {
    return ok(srmModuleLicense(context));
  }

  if (request.method === 'GET' && pathName === '/api/srm/module-license/features') {
    return ok(srmFeaturePermissions(context));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/dashboard') {
    return ok(srmSupplierPortalDashboard(context));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/profile') {
    return ok(srmSupplierPortalProfile(context));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/todos') {
    return ok(pageResult(srmSupplierPortalTodos(context), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/inquiries') {
    return ok(pageResult(listInquiries(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/quotations') {
    return ok(pageResult(listQuotations(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/purchase-orders') {
    return ok(pageResult(listPurchaseOrders(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/delivery-notices') {
    return ok(pageResult(listDeliveryNotices(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/fulfillment-results') {
    return ok(pageResult(listFulfillmentResults(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/reconciliations') {
    return ok(pageResult(listReconciliations(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/invoices') {
    return ok(pageResult(listInvoices(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())), requestUrl));
  }

  if (request.method === 'GET' && pathName === '/api/srm/supplier-portal/qualifications') {
    return ok(pageResult(srmSupplierPortalQualifications(context), requestUrl));
  }

  if (pathName === '/api/srm/suppliers') {
    if (request.method === 'GET') {
      return ok(listSrmSuppliers(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(saveSupplierProfile(srmContext(context), await readJson(request)));
    }
  }

  const supplierMatch = pathName.match(/^\/api\/srm\/suppliers\/([^/]+)(?:\/([^/]+))?$/);
  if (supplierMatch) {
    const supplierId = decodeURIComponent(supplierMatch[1]);
    const action = supplierMatch[2] || '';
    const supplierContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getSrmSupplierDetail(supplierContext, supplierId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Supplier not found') };
    }
    if (request.method === 'PUT' && !action) {
      return ok(saveSupplierProfile(supplierContext, await readJson(request), supplierId));
    }
    if (request.method === 'POST' && action === 'submit-admission') {
      return ok(submitAdmission(supplierContext, supplierId));
    }
    if (request.method === 'POST' && action === 'approve') {
      return ok(approveAdmission(supplierContext, supplierId));
    }
    if (request.method === 'POST' && action === 'reject') {
      const body = await readJson(request);
      return ok(rejectAdmission(supplierContext, supplierId, body.reason || 'Preview API reject'));
    }
    if (request.method === 'POST' && action === 'enable') {
      return ok(enableSupplier(supplierContext, supplierId));
    }
    if (request.method === 'POST' && action === 'disable') {
      return ok(disableSupplier(supplierContext, supplierId));
    }
    if (request.method === 'GET' && action === 'qualifications') {
      return ok(listSupplierQualifications(supplierContext, supplierId));
    }
    if (request.method === 'POST' && action === 'qualifications') {
      return ok(addSupplierQualification(supplierContext, supplierId, await readJson(request)));
    }
    if (request.method === 'GET' && action === 'contacts') {
      return ok(listSupplierContacts(supplierContext, supplierId));
    }
    if (request.method === 'POST' && action === 'contacts') {
      return ok(addSupplierContact(supplierContext, supplierId, await readJson(request)));
    }
    if (request.method === 'GET' && action === 'users') {
      return ok(listSupplierUsers(supplierContext, supplierId));
    }
    if (request.method === 'POST' && action === 'bind-user') {
      return ok(bindSupplierUser(supplierContext, supplierId, await readJson(request)));
    }
  }

  if (pathName === '/api/srm/inquiries') {
    if (request.method === 'GET') {
      return ok(listInquiries(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(createInquiry(srmContext(context), await readJson(request)));
    }
  }

  const inquiryMatch = pathName.match(/^\/api\/srm\/inquiries\/([^/]+)(?:\/([^/]+))?$/);
  if (inquiryMatch) {
    const inquiryId = decodeURIComponent(inquiryMatch[1]);
    const action = inquiryMatch[2] || '';
    const inquiryContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getInquiryDetail(inquiryContext, inquiryId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Inquiry not found') };
    }
    if (request.method === 'PUT' && !action) {
      return ok(updateInquiry(inquiryContext, inquiryId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'publish') {
      return ok(publishInquiry(inquiryContext, inquiryId));
    }
    if (request.method === 'POST' && action === 'close') {
      return ok(closeInquiry(inquiryContext, inquiryId));
    }
    if (request.method === 'POST' && action === 'cancel') {
      return ok(cancelInquiry(inquiryContext, inquiryId));
    }
    if (request.method === 'GET' && action === 'suppliers') {
      return ok(listInquirySuppliers(inquiryContext, inquiryId));
    }
  }

  if (pathName === '/api/srm/quotations') {
    if (request.method === 'GET') {
      return ok(listQuotations(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(saveQuotation(srmContext(context), await readJson(request)));
    }
  }

  const quotationMatch = pathName.match(/^\/api\/srm\/quotations\/([^/]+)(?:\/([^/]+))?$/);
  if (quotationMatch) {
    const quotationId = decodeURIComponent(quotationMatch[1]);
    const action = quotationMatch[2] || '';
    const quotationContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getQuotationDetail(quotationContext, quotationId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Quotation not found') };
    }
    if (request.method === 'PUT' && !action) {
      return ok(saveQuotation(quotationContext, await readJson(request), quotationId));
    }
    if (request.method === 'POST' && action === 'submit') {
      return ok(submitQuotation(quotationContext, quotationId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'withdraw') {
      return ok(withdrawQuotation(quotationContext, quotationId));
    }
  }

  if (request.method === 'GET' && pathName === '/api/srm/price-compare') {
    const rows = listInquiries(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries()))
      .filter((item) => !['DRAFT', 'CANCELLED'].includes(item.inquiryStatus));
    return ok(pageResult(rows, requestUrl));
  }

  const priceCompareMatch = pathName.match(/^\/api\/srm\/price-compare\/([^/]+)(?:\/([^/]+))?$/);
  if (priceCompareMatch) {
    const inquiryId = decodeURIComponent(priceCompareMatch[1]);
    const action = priceCompareMatch[2] || '';
    const compareContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getPriceCompare(compareContext, inquiryId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Price comparison not found') };
    }
    if (request.method === 'POST' && action === 'recommend') {
      return ok(recommendPrice(compareContext, inquiryId, await readJson(request)));
    }
  }

  if (request.method === 'GET' && pathName === '/api/srm/purchase-orders/deliverable') {
    return ok(listDeliverableOrders(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
  }

  if (pathName === '/api/srm/purchase-orders') {
    if (request.method === 'GET') {
      return ok(listPurchaseOrders(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(createPurchaseOrder(srmContext(context), await readJson(request)));
    }
  }

  if (pathName === '/api/srm/order-confirms') {
    if (request.method === 'GET') {
      return ok(listOrderConfirms(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
  }

  const orderConfirmMatch = pathName.match(/^\/api\/srm\/order-confirms\/([^/]+)$/);
  if (orderConfirmMatch) {
    const confirmId = decodeURIComponent(orderConfirmMatch[1]);
    if (request.method === 'GET') {
      const detail = getOrderConfirmDetail(srmContext(context), confirmId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Order confirm not found') };
    }
  }

  const purchaseOrderMatch = pathName.match(/^\/api\/srm\/purchase-orders\/([^/]+)(?:\/([^/]+))?$/);
  if (purchaseOrderMatch) {
    const purchaseOrderId = decodeURIComponent(purchaseOrderMatch[1]);
    const action = purchaseOrderMatch[2] || '';
    const purchaseOrderContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getPurchaseOrderDetail(purchaseOrderContext, purchaseOrderId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Purchase order not found') };
    }
    if (request.method === 'PUT' && !action) {
      return ok(updatePurchaseOrder(purchaseOrderContext, purchaseOrderId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'publish') {
      return ok(publishPurchaseOrder(purchaseOrderContext, purchaseOrderId));
    }
    if (request.method === 'POST' && action === 'cancel') {
      return ok(cancelPurchaseOrder(purchaseOrderContext, purchaseOrderId));
    }
    if (request.method === 'POST' && action === 'close') {
      return ok(closePurchaseOrder(purchaseOrderContext, purchaseOrderId));
    }
    if (request.method === 'GET' && action === 'source') {
      return ok(getPurchaseOrderSource(purchaseOrderContext, purchaseOrderId));
    }
    if (request.method === 'GET' && action === 'deliverable-lines') {
      return ok(listDeliverableLines(purchaseOrderContext, purchaseOrderId));
    }
    if (request.method === 'GET' && action === 'integration-records') {
      return ok(listPurchaseOrderIntegrationRecords(purchaseOrderContext, purchaseOrderId));
    }
    if (request.method === 'POST' && action === 'confirm') {
      return ok(confirmPurchaseOrder(purchaseOrderContext, purchaseOrderId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'reject') {
      return ok(rejectPurchaseOrder(purchaseOrderContext, purchaseOrderId, await readJson(request)));
    }
    if (request.method === 'GET' && action === 'confirm-records') {
      return ok(listConfirmRecords(purchaseOrderContext, purchaseOrderId));
    }
    if (request.method === 'POST' && action === 'emit-event') {
      return ok(emitPurchaseOrderEvent(purchaseOrderContext, purchaseOrderId, await readJson(request)));
    }
    if (request.method === 'GET' && action === 'events') {
      return ok(listPurchaseOrderEvents(purchaseOrderContext, purchaseOrderId));
    }
  }

  const purchaseOrderEventMatch = pathName.match(/^\/api\/srm\/purchase-order-events\/([^/]+)$/);
  if (purchaseOrderEventMatch && request.method === 'GET') {
    return ok(listPurchaseOrderEvents(srmContext(context), decodeURIComponent(purchaseOrderEventMatch[1])));
  }

  if (pathName === '/api/srm/delivery-notices') {
    if (request.method === 'GET') {
      return ok(listDeliveryNotices(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(createDeliveryNotice(srmContext(context), await readJson(request)));
    }
  }

  const deliveryNoticeMatch = pathName.match(/^\/api\/srm\/delivery-notices\/([^/]+)(?:\/([^/]+))?$/);
  if (deliveryNoticeMatch) {
    const deliveryNoticeId = decodeURIComponent(deliveryNoticeMatch[1]);
    const action = deliveryNoticeMatch[2] || '';
    const deliveryContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getDeliveryNoticeDetail(deliveryContext, deliveryNoticeId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Delivery notice not found') };
    }
    if (request.method === 'PUT' && !action) {
      return ok(updateDeliveryNotice(deliveryContext, deliveryNoticeId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'submit') {
      return ok(submitDeliveryNotice(deliveryContext, deliveryNoticeId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'cancel') {
      return ok(cancelDeliveryNotice(deliveryContext, deliveryNoticeId));
    }
    if (request.method === 'POST' && action === 'close') {
      return ok(closeDeliveryNotice(deliveryContext, deliveryNoticeId));
    }
    if (request.method === 'POST' && action === 'emit-event') {
      return ok(emitDeliveryNoticeEvent(deliveryContext, deliveryNoticeId, await readJson(request)));
    }
    if (request.method === 'GET' && action === 'integration-records') {
      return ok(listDeliveryIntegrationRecords(deliveryContext, deliveryNoticeId));
    }
    if (request.method === 'POST' && action === 'retry-integration') {
      return ok(retryDeliveryIntegration(deliveryContext, deliveryNoticeId));
    }
    if (request.method === 'GET' && action === 'change-records') {
      return ok(listDeliveryChangeRecords(deliveryContext, deliveryNoticeId));
    }
  }

  const deliveryIntegrationMatch = pathName.match(/^\/api\/srm\/delivery-integration\/([^/]+)\/records$/);
  if (deliveryIntegrationMatch && request.method === 'GET') {
    return ok(listDeliveryIntegrationRecords(srmContext(context), decodeURIComponent(deliveryIntegrationMatch[1])));
  }

  if (pathName === '/api/srm/fulfillment-results') {
    if (request.method === 'GET') {
      return ok(listFulfillmentResults(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(createFulfillmentResult(srmContext(context), await readJson(request)));
    }
  }

  if (request.method === 'POST' && pathName === '/api/srm/fulfillment-results/mock-external-callback') {
    return ok(mockExternalFulfillmentCallback(srmContext(context), await readJson(request)));
  }

  if (request.method === 'POST' && pathName === '/api/srm/fulfillment-results/external-callback') {
    return ok(externalFulfillmentCallback(srmContext(context), await readJson(request)));
  }

  if (request.method === 'GET' && pathName === '/api/srm/fulfillment-results/exceptions') {
    return ok(listFulfillmentExceptions(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
  }

  const fulfillmentResultMatch = pathName.match(/^\/api\/srm\/fulfillment-results\/([^/]+)$/);
  if (fulfillmentResultMatch && request.method === 'GET') {
    const detail = getFulfillmentResultDetail(srmContext(context), decodeURIComponent(fulfillmentResultMatch[1]));
    return detail ? ok(detail) : { status: 404, body: fail(404, 'Fulfillment result not found') };
  }

  if (pathName === '/api/srm/reconciliations') {
    if (request.method === 'GET') {
      return ok(listReconciliations(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(createReconciliation(srmContext(context), await readJson(request)));
    }
  }

  const reconciliationMatch = pathName.match(/^\/api\/srm\/reconciliations\/([^/]+)(?:\/([^/]+))?$/);
  if (reconciliationMatch) {
    const reconciliationId = decodeURIComponent(reconciliationMatch[1]);
    const action = reconciliationMatch[2] || '';
    const reconciliationContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getReconciliationDetail(reconciliationContext, reconciliationId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Reconciliation not found') };
    }
    if (request.method === 'POST' && action === 'submit') {
      return ok(submitReconciliation(reconciliationContext, reconciliationId));
    }
    if (request.method === 'POST' && action === 'supplier-confirm') {
      return ok(supplierConfirmReconciliation(reconciliationContext, reconciliationId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'reject') {
      return ok(rejectReconciliation(reconciliationContext, reconciliationId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'close') {
      return ok(closeReconciliation(reconciliationContext, reconciliationId));
    }
  }

  if (pathName === '/api/srm/invoices') {
    if (request.method === 'GET') {
      return ok(listInvoices(srmContext(context), Object.fromEntries(requestUrl.searchParams.entries())));
    }
    if (request.method === 'POST') {
      return ok(createInvoice(srmContext(context), await readJson(request)));
    }
  }

  const invoiceMatch = pathName.match(/^\/api\/srm\/invoices\/([^/]+)(?:\/([^/]+))?$/);
  if (invoiceMatch) {
    const invoiceId = decodeURIComponent(invoiceMatch[1]);
    const action = invoiceMatch[2] || '';
    const invoiceContext = srmContext(context);

    if (request.method === 'GET' && !action) {
      const detail = getInvoiceDetail(invoiceContext, invoiceId);
      return detail ? ok(detail) : { status: 404, body: fail(404, 'Invoice not found') };
    }
    if (request.method === 'PUT' && !action) {
      return ok(updateInvoice(invoiceContext, invoiceId, await readJson(request)));
    }
    if (request.method === 'POST' && action === 'void') {
      return ok(voidInvoice(invoiceContext, invoiceId));
    }
  }

  if (request.method === 'GET' && pathName === '/api/srm/dashboard/summary') {
    return ok(getSrmDashboardPart('summary', srmContext(context)));
  }

  if (request.method === 'GET' && pathName === '/api/srm/dashboard/order-status') {
    return ok(getSrmDashboardPart('orderStatus', srmContext(context)));
  }

  if (request.method === 'GET' && pathName === '/api/srm/dashboard/delivery-status') {
    return ok(getSrmDashboardPart('deliveryStatus', srmContext(context)));
  }

  if (request.method === 'GET' && pathName === '/api/srm/dashboard/recent-orders') {
    return ok(getSrmDashboardPart('recentOrders', srmContext(context)));
  }

  if (request.method === 'GET' && pathName === '/api/srm/dashboard/recent-deliveries') {
    return ok(getSrmDashboardPart('recentDeliveries', srmContext(context)));
  }

  if (request.method === 'GET' && pathName === '/api/srm/dashboard/alerts') {
    return ok(getSrmDashboardPart('alerts', srmContext(context)));
  }

  if (request.method === 'GET' && pathName === '/api/srm/dashboard') {
    return ok(getSrmDashboardData(srmContext(context)));
  }

  return { status: 404, body: fail(404, `Preview API route not found: ${pathName}`) };
}

function srmSupplierPortalDashboard(context) {
  const scoped = srmContext(context);
  const inquiries = listInquiries(scoped);
  const quotations = listQuotations(scoped);
  const orders = listPurchaseOrders(scoped);
  const deliveries = listDeliveryNotices(scoped);
  const fulfillments = listFulfillmentResults(scoped);
  const reconciliations = listReconciliations(scoped);
  const invoices = listInvoices(scoped);
  const suppliers = listSrmSuppliers(scoped);

  return {
    tenantId: context.tenantId || '',
    supplierIds: supplierIdsForContext(scoped),
    supplierNames: suppliers.map((item) => item.supplierName),
    pendingInquiryQuoteCount: inquiries.filter((item) => ['PUBLISHED', 'QUOTING'].includes(item.inquiryStatus)).length,
    pendingOrderConfirmCount: orders.filter((item) => item.confirmStatus === 'PENDING' || item.poStatus === 'SUPPLIER_CONFIRMING').length,
    pendingDeliveryNoticeCount: orders.filter((item) => ['CONFIRMED', 'DELIVERING'].includes(item.poStatus)).length,
    pendingFulfillmentFeedbackCount: deliveries.filter((item) => ['SUBMITTED', 'SYNCING_WMS', 'SYNCED_WMS'].includes(item.deliveryStatus)).length,
    pendingReconciliationConfirmCount: reconciliations.filter((item) => item.reconciliationStatus === 'PENDING_SUPPLIER_CONFIRM').length,
    pendingInvoiceRegisterCount: reconciliations.filter((item) => ['CONFIRMED', 'INVOICED'].includes(item.reconciliationStatus)).length,
    activeOrderCount: orders.filter((item) => !['CLOSED', 'CANCELLED'].includes(item.poStatus)).length,
    exceptionCount: fulfillments.filter((item) => item.fulfillmentStatus === 'EXCEPTION' || Number(item.exceptionQty || item.totalExceptionQty || 0) > 0).length,
    recentTodos: srmSupplierPortalTodos(context).slice(0, 8),
    recentActivities: [
      ...orders.slice(0, 2).map((item) => portalActivity('ORDER', '采购订单更新', item.poNo, item.poStatus, item.updateTime || item.createTime, '/srm/portal/my-orders')),
      ...deliveries.slice(0, 2).map((item) => portalActivity('DELIVERY', '送货通知更新', item.deliveryNoticeNo, item.deliveryStatus, item.updateTime || item.createTime, '/srm/portal/my-deliveries')),
      ...reconciliations.slice(0, 2).map((item) => portalActivity('RECONCILIATION', '对账单更新', item.reconciliationNo, item.reconciliationStatus, item.createTime, '/srm/portal/my-reconciliations')),
      ...invoices.slice(0, 2).map((item) => portalActivity('INVOICE', '发票登记更新', item.invoiceNo, item.invoiceStatus, item.createTime, '/srm/portal/my-invoices'))
    ].slice(0, 8),
    orderProgress: orders.slice(0, 5),
    reconciliationStatus: reconciliations.slice(0, 5),
    quotationCount: quotations.length
  };
}

function srmSupplierPortalTodos(context) {
  const scoped = srmContext(context);
  return [
    ...listInquiries(scoped)
      .filter((item) => ['PUBLISHED', 'QUOTING'].includes(item.inquiryStatus))
      .map((item) => portalTodo('INQUIRY_QUOTE', '待报价询价', item.inquiryNo, item.inquiryTitle, item.inquiryStatus, item.quoteDeadline, '/srm/portal/my-inquiries')),
    ...listPurchaseOrders(scoped)
      .filter((item) => item.confirmStatus === 'PENDING' || item.poStatus === 'SUPPLIER_CONFIRMING')
      .map((item) => portalTodo('ORDER_CONFIRM', '待确认采购订单', item.poNo, item.supplierName, item.confirmStatus, item.requiredDeliveryDate, '/srm/portal/my-orders')),
    ...listDeliveryNotices(scoped)
      .filter((item) => ['SUBMITTED', 'SYNCING_WMS'].includes(item.deliveryStatus))
      .map((item) => portalTodo('DELIVERY_TRACK', '待跟进入厂送货', item.deliveryNoticeNo, item.purchaseOrderNo, item.deliveryStatus, item.expectedArrivalDate, '/srm/portal/my-deliveries')),
    ...listReconciliations(scoped)
      .filter((item) => item.reconciliationStatus === 'PENDING_SUPPLIER_CONFIRM')
      .map((item) => portalTodo('RECONCILIATION_CONFIRM', '待确认对账单', item.reconciliationNo, item.purchaseOrderNos, item.reconciliationStatus, item.createTime, '/srm/portal/my-reconciliations'))
  ];
}

function srmSupplierPortalProfile(context) {
  const scoped = srmContext(context);
  const suppliers = listSrmSuppliers(scoped);
  const primary = suppliers[0] || {};
  return {
    tenantId: context.tenantId || '',
    userId: users.find((item) => item.username === context.username)?.userId || '',
    username: context.username || '',
    displayName: users.find((item) => item.username === context.username)?.displayName || context.username || '',
    supplierIds: suppliers.map((item) => item.supplierId),
    supplierNames: suppliers.map((item) => item.supplierName),
    primarySupplierId: primary.supplierId || '',
    primarySupplierCode: primary.supplierCode || '',
    primarySupplierName: primary.supplierName || '',
    cooperationStatus: primary.cooperationStatus || '',
    qualificationStatus: primary.qualificationStatus || ''
  };
}

function srmSupplierPortalQualifications(context) {
  const scoped = srmContext(context);
  return listSrmSuppliers(scoped).flatMap((supplier) => listSupplierQualifications(scoped, supplier.supplierId).map((item) => ({
    ...item,
    supplierCode: supplier.supplierCode,
    supplierName: supplier.supplierName
  })));
}

function srmModuleLicense(context) {
  const tenant = tenants.find((item) => item.tenantId === context.tenantId) || {};
  const packageId = tenant.packageId || 'PREVIEW';
  const srmGrant = moduleGrantsForTenant(context.tenantId || '').find((item) => item.moduleCode === 'SRM') || {};
  return {
    tenantId: context.tenantId || '',
    tenantCode: context.tenantCode || tenant.tenantCode || '',
    packageId,
    packageName: readablePackageName(packageId),
    moduleCode: 'SRM',
    moduleName: '供应商协同 SRM',
    enabled: Boolean(srmGrant.enabled ?? true),
    expireTime: srmGrant.expireTime || tenant.expireTime || '',
    remark: 'Preview API 根据当前租户套餐和模块授权返回 SRM 门户能力。',
    features: srmFeaturePermissions(context)
  };
}

function srmFeaturePermissions(context) {
  const enabled = Boolean(moduleGrantsForTenant(context.tenantId || '').find((item) => item.moduleCode === 'SRM')?.enabled ?? true);
  return [
    portalFeature('supplier.portal', '供应商门户', enabled),
    portalFeature('supplier.portal.quotation', '在线报价', enabled),
    portalFeature('supplier.portal.orderConfirm', '订单确认', enabled),
    portalFeature('supplier.portal.deliveryNotice', '送货通知', enabled),
    portalFeature('supplier.portal.reconciliation', '对账确认', enabled),
    portalFeature('supplier.portal.invoice', '发票登记', enabled)
  ];
}

function pageResult(rows, requestUrl) {
  const pageNum = Math.max(1, Number(requestUrl.searchParams.get('pageNum') || 1));
  const pageSize = Math.max(1, Number(requestUrl.searchParams.get('pageSize') || 10));
  const total = rows.length;
  const start = (pageNum - 1) * pageSize;
  return {
    list: rows.slice(start, start + pageSize),
    total,
    pageNum,
    pageSize
  };
}

function portalTodo(todoType, todoTitle, businessNo, businessName, status, deadline, routePath) {
  return {
    todoType,
    todoTitle,
    businessNo,
    businessName,
    status,
    statusName: portalStatusName(status),
    deadline,
    routePath
  };
}

function portalActivity(activityType, activityTitle, businessNo, status, eventTime, routePath) {
  return {
    activityType,
    activityTitle,
    businessNo,
    status,
    statusName: portalStatusName(status),
    eventTime: eventTime || '',
    routePath
  };
}

function portalFeature(featureCode, featureName, enabled) {
  return {
    featureCode,
    featureName,
    enabled,
    permissionCode: featureCode.replaceAll('.', ':'),
    remark: enabled ? '当前租户已授权' : '当前租户未授权'
  };
}

function portalStatusName(status) {
  const labels = {
    PUBLISHED: '已发布',
    QUOTING: '报价中',
    SUPPLIER_CONFIRMING: '待供应商确认',
    PENDING: '待确认',
    SUBMITTED: '已提交',
    SYNCING_WMS: '同步 WMS 中',
    PENDING_SUPPLIER_CONFIRM: '待供应商确认',
    CONFIRMED: '已确认',
    INVOICED: '已开票'
  };
  return labels[status] || status || '-';
}

function readablePackageName(packageId) {
  const labels = {
    BASIC: '基础版',
    PRO: '专业版',
    FLAGSHIP: '旗舰版',
    ENTERPRISE: '企业专属版'
  };
  return labels[packageId] || packageId || '未配置套餐';
}

function ok(data, extra = {}) {
  return {
    body: {
      code: 0,
      message: 'ok',
      data,
      timestamp: new Date().toISOString(),
      source: 'preview-api',
      ...extra
    }
  };
}

function fail(code, message) {
  return {
    code,
    message,
    data: null,
    timestamp: new Date().toISOString(),
    source: 'preview-api'
  };
}

function sendJson(response, status, body) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Tenant-Id,X-Tenant-Code,X-User-Id,X-Username,X-Platform-Super-Admin,X-Trace-Id,X-Data-Scope',
    'Cache-Control': 'no-store'
  });
  response.end(body == null ? '' : JSON.stringify(body, null, 2));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    request.on('data', (chunk) => chunks.push(chunk));
    request.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(Object.assign(new Error('Invalid JSON body'), { status: 400 }));
      }
    });
    request.on('error', reject);
  });
}

function requestContext(request, requestUrl) {
  const authContext = contextFromAuthorization(request.headers.authorization);
  if (authContext) {
    return authContext;
  }

  return {
    tenantId: request.headers['x-tenant-id'] || requestUrl.searchParams.get('tenantId') || '',
    tenantCode: request.headers['x-tenant-code'] || '',
    username: request.headers['x-username'] || requestUrl.searchParams.get('username') || 'superadmin',
    platformSuperAdmin: String(request.headers['x-platform-super-admin']).toLowerCase() === 'true'
  };
}

function contextFromAuthorization(authorization) {
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return null;
  }
  const token = authorization.slice('Bearer '.length).trim();
  return previewSessions.get(token) || null;
}

function contextFromUser(user) {
  return {
    tenantId: user.tenantId || '',
    tenantCode: user.tenantCode || '',
    username: user.username,
    platformSuperAdmin: isSuperAdmin(user)
  };
}

function sessionFromContext(context) {
  const user = users.find((item) => item.username === context.username) || users[0];
  return authenticate(user.username, user.password);
}

function scopeRows(rows, context, tenantOnly) {
  if (context.platformSuperAdmin || !context.tenantId) {
    return rows;
  }
  return rows.filter((row) => row.tenantId === context.tenantId || (!tenantOnly && row.tenantId == null));
}

function ensureTenantAccess(tenantId, context) {
  if (context.platformSuperAdmin || !context.tenantId || context.tenantId === tenantId) {
    return;
  }
  throw Object.assign(new Error(`Cross-tenant access denied: ${tenantId}`), { status: 403 });
}

function stripPassword(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

function srmContext(context) {
  const user = users.find((item) => item.username === context.username);
  return {
    ...context,
    supplierOnly: Boolean(user?.roleCodes?.includes('SUPPLIER'))
  };
}
