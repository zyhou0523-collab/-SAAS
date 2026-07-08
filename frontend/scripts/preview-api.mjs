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
