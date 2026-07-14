import {
  getSrmModuleLicense,
  getSupplierPortalDashboard,
  getSupplierPortalProfile,
  listSrmFeaturePermissions,
  listSupplierPortalDeliveries,
  listSupplierPortalFulfillmentResults,
  listSupplierPortalInquiries,
  listSupplierPortalInvoices,
  listSupplierPortalOrders,
  listSupplierPortalQualifications,
  listSupplierPortalQuotations,
  listSupplierPortalReconciliations,
  listSupplierPortalTodos,
  portalStatusLabel
} from '../../adapters/srm/supplier-portal-data.js';
import { paginateRows, renderPagination } from '../../utils/pagination.js';

const portalRoutes = {
  '/srm/portal/home': renderPortalHome,
  '/srm/portal/todos': renderPortalTodos,
  '/srm/portal/my-inquiries': renderPortalInquiries,
  '/srm/portal/my-quotations': renderPortalQuotations,
  '/srm/portal/my-orders': renderPortalOrders,
  '/srm/portal/my-deliveries': renderPortalDeliveries,
  '/srm/portal/my-fulfillment-results': renderPortalFulfillmentResults,
  '/srm/portal/my-reconciliations': renderPortalReconciliations,
  '/srm/portal/my-invoices': renderPortalInvoices,
  '/srm/portal/my-profile': renderPortalProfile,
  '/srm/portal/my-qualifications': renderPortalQualifications
};

export function renderSupplierPortalPage(route, session) {
  const path = route.canonicalPath || route.path;
  const renderer = portalRoutes[path] || renderPortalHome;
  return renderer(session);
}

function renderPortalHome(session) {
  const dashboard = getSupplierPortalDashboard(session);
  const profile = getSupplierPortalProfile(session);
  const license = getSrmModuleLicense(session);
  const features = listSrmFeaturePermissions(session);

  return `
    ${pageHead('供应商门户', '供应商账号只能查看通过 srm_supplier_user 绑定的 supplier_id 数据，前端不传入也不信任 supplier_id。', session)}
    <section class="srm-metric-grid">
      ${metric('待报价询价', dashboard.pendingInquiryQuoteCount, '已邀请且待供应商报价')}
      ${metric('待确认订单', dashboard.pendingOrderConfirmCount, '采购订单供应商确认')}
      ${metric('待送货通知', dashboard.pendingDeliveryNoticeCount, '已确认订单可创建送货通知')}
      ${metric('待履约反馈', dashboard.pendingFulfillmentFeedbackCount, '送货后履约结果回传')}
      ${metric('待确认对账', dashboard.pendingReconciliationConfirmCount, '供应商对账确认')}
      ${metric('待登记发票', dashboard.pendingInvoiceRegisterCount, '对账后发票登记')}
      ${metric('进行中订单', dashboard.activeOrderCount, '未关闭采购协同')}
      ${metric('异常提醒', dashboard.exceptionCount, '履约或结算异常')}
    </section>

    <section class="srm-dashboard-grid">
      <div class="section-block">
        <div class="section-title">
          <h3>我的供应商档案</h3>
          <span>${profile.supplierIds.length || 0} 个绑定供应商</span>
        </div>
        <div class="detail-grid">
          ${field('登录账号', `${profile.displayName || session.user.displayName} / ${profile.username || session.user.username}`)}
          ${field('主供应商', profile.primarySupplierName || profile.supplierNames.join('、') || '未绑定')}
          ${field('合作状态', statusBadge(profile.cooperationStatus))}
          ${field('资质状态', statusBadge(profile.qualificationStatus))}
        </div>
        <div class="action-row">
          <button class="ghost-button" data-route="/srm/portal/my-inquiries">查看询价</button>
          <button class="ghost-button" data-route="/srm/portal/my-orders">查看订单</button>
          <button class="ghost-button" data-route="/srm/portal/my-reconciliations">查看对账</button>
          <button class="ghost-button" data-route="/srm/portal/my-profile">企业信息</button>
          <button class="ghost-button" data-route="/srm/portal/my-qualifications">资质信息</button>
        </div>
      </div>
      <div class="section-block">
        <div class="section-title">
          <h3>SRM 模块授权</h3>
          <span>${license.enabled ? '已授权' : '未授权'}</span>
        </div>
        <div class="detail-grid">
          ${field('当前套餐', `${license.packageName || '-'} / ${license.packageId || '-'}`)}
          ${field('模块名称', license.moduleName || '供应商协同 SRM')}
          ${field('到期时间', license.expireTime || '-')}
          ${field('授权状态', license.enabled ? '<span class="badge ok">启用</span>' : '<span class="badge warn">停用</span>')}
        </div>
        <div class="status-list">
          ${features.slice(0, 6).map((item) => `
            <div class="status-row">
              <div>
                <strong>${item.featureName}</strong>
                <span>${item.permissionCode || item.featureCode}</span>
              </div>
              <b>${item.enabled ? 'ON' : 'OFF'}</b>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="srm-dashboard-grid">
      ${simpleList('近期待办', dashboard.recentTodos, ['事项', '单号', '状态', '截止时间'], (item) => [
        item.todoTitle,
        item.businessNo,
        statusBadge(item.status, item.statusName),
        item.deadline || '-'
      ], '/srm/portal/todos')}
      ${simpleList('订单进度', dashboard.orderProgress, ['订单号', '供应商', '确认', '交期'], (item) => [
        item.poNo || item.purchaseOrderNo,
        item.supplierName || '-',
        statusBadge(item.confirmStatus, item.confirmStatusName),
        item.requiredDeliveryDate || '-'
      ], '/srm/portal/my-orders')}
    </section>
  `;
}

function renderPortalTodos(session) {
  const rows = listSupplierPortalTodos(session);
  const page = paginateRows('srm.portal.todos', rows);
  return listShell('待办事项', '供应商门户待处理任务聚合自询价、订单、送货、对账和发票。', session, page,
    ['事项类型', '业务单号', '业务摘要', '状态', '截止时间', '入口'],
    (item) => [
      item.todoTitle,
      item.businessNo,
      item.businessName || '-',
      statusBadge(item.status, item.statusName),
      item.deadline || '-',
      `<button class="table-action" data-route="${item.routePath || '/srm/portal/home'}">进入</button>`
    ]);
}

function renderPortalInquiries(session) {
  const page = paginateRows('srm.portal.inquiries', listSupplierPortalInquiries(session));
  return listShell('我的询价', '仅展示当前供应商被邀请或已参与报价的询价单。', session, page,
    ['询价单号', '询价标题', '状态', '报价截止', '币种', '行数', '报价进度'],
    (item) => [
      item.inquiryNo,
      item.inquiryTitle,
      statusBadge(item.inquiryStatus),
      item.quoteDeadline || '-',
      item.currency || '-',
      item.lineCount ?? '-',
      `${item.quotedSupplierCount ?? 0}/${item.supplierCount ?? 0}`
    ]);
}

function renderPortalQuotations(session) {
  const page = paginateRows('srm.portal.quotations', listSupplierPortalQuotations(session));
  return listShell('我的报价', '供应商只能查看自己绑定供应商提交或待提交的报价单。', session, page,
    ['报价单号', '询价单号', '供应商', '状态', '含税金额', '提交时间', '采纳'],
    (item) => [
      item.quotationNo,
      item.inquiryNo,
      item.supplierName,
      statusBadge(item.quotationStatus),
      money(item.totalTaxIncludedAmount),
      item.submitTime || '-',
      item.acceptedFlag ? '<span class="badge ok">已采纳</span>' : '<span class="badge info">未采纳</span>'
    ]);
}

function renderPortalOrders(session) {
  const page = paginateRows('srm.portal.orders', listSupplierPortalOrders(session));
  return listShell('我的订单', '供应商按绑定 supplier_id 查看采购订单和确认状态。', session, page,
    ['采购订单', '供应商', '订单状态', '确认状态', '要求交期', '含税金额', '备注'],
    (item) => [
      item.poNo || item.purchaseOrderNo,
      item.supplierName,
      statusBadge(item.poStatus),
      statusBadge(item.confirmStatus),
      item.requiredDeliveryDate || '-',
      money(item.totalTaxIncludedAmount),
      item.remark || '-'
    ]);
}

function renderPortalDeliveries(session) {
  const page = paginateRows('srm.portal.deliveries', listSupplierPortalDeliveries(session));
  return listShell('我的送货通知', '供应商送货通知独立于 WMS 单据，按订单和到货计划跟踪。', session, page,
    ['送货通知', '采购订单', '供应商', '预计到货', '车辆', '物流单号', '状态', '集成'],
    (item) => [
      item.deliveryNoticeNo,
      item.purchaseOrderNo,
      item.supplierName,
      item.expectedArrivalDate || item.expectedArrivalTime || '-',
      item.vehicleNo || '-',
      item.logisticsNo || '-',
      statusBadge(item.deliveryStatus),
      statusBadge(item.integrationStatus || item.wmsSyncStatus)
    ]);
}

function renderPortalFulfillmentResults(session) {
  const page = paginateRows('srm.portal.fulfillmentResults', listSupplierPortalFulfillmentResults(session));
  return listShell('我的履约结果', '履约结果可来自供应商、WMS、ERP 或第三方回写。', session, page,
    ['履约单号', '来源', '采购订单', '送货通知', '状态', '已送达', '已确认', '异常'],
    (item) => [
      item.fulfillmentResultNo,
      item.fulfillmentSource || '-',
      item.purchaseOrderNo || '-',
      item.deliveryNoticeNo || '-',
      statusBadge(item.fulfillmentStatus),
      item.totalDeliveredQty ?? item.deliveredQty ?? '-',
      item.totalConfirmedQty ?? item.confirmedQty ?? '-',
      item.totalExceptionQty ?? item.exceptionQty ?? 0
    ]);
}

function renderPortalReconciliations(session) {
  const page = paginateRows('srm.portal.reconciliations', listSupplierPortalReconciliations(session));
  return listShell('我的对账单', '供应商按绑定供应商查看对账单确认、开票状态和金额。', session, page,
    ['对账单号', '供应商', '采购订单', '状态', '发票状态', '确认数量', '含税金额', '确认时间'],
    (item) => [
      item.reconciliationNo,
      item.supplierName,
      item.purchaseOrderNos || '-',
      statusBadge(item.reconciliationStatus),
      statusBadge(item.invoiceStatus),
      item.totalConfirmedQty ?? '-',
      money(item.totalTaxIncludedAmount),
      item.supplierConfirmTime || '-'
    ]);
}

function renderPortalInvoices(session) {
  const page = paginateRows('srm.portal.invoices', listSupplierPortalInvoices(session));
  return listShell('我的发票', '发票登记按对账单和供应商绑定关系隔离。', session, page,
    ['发票号', '对账单', '供应商', '金额', '开票日期', '状态', 'ERP 发票', '登记时间'],
    (item) => [
      item.invoiceNo,
      item.reconciliationNo,
      item.supplierName,
      money(item.invoiceAmount),
      item.invoiceDate || '-',
      statusBadge(item.invoiceStatus),
      item.erpInvoiceNo || item.sapAccountingDocumentNo || '-',
      item.registerTime || item.createTime || '-'
    ]);
}

function renderPortalProfile(session) {
  const profile = getSupplierPortalProfile(session);
  const supplierRows = profile.supplierIds.map((supplierId, index) => [
    supplierId,
    profile.supplierNames[index] || profile.primarySupplierName || '-',
    supplierId === profile.primarySupplierId ? '<span class="badge ok">主供应商</span>' : '<span class="badge info">绑定供应商</span>'
  ]);

  return `
    ${pageHead('我的企业信息', '企业信息由后端根据当前登录用户解析 srm_supplier_user 绑定关系后返回，供应商用户不能通过传参切换 supplier_id。', session)}
    <section class="srm-dashboard-grid">
      <div class="section-block">
        <div class="section-title">
          <h3>账号与主供应商</h3>
          <span>${profile.supplierIds.length || 0} 个绑定供应商</span>
        </div>
        <div class="detail-grid">
          ${field('登录账号', `${profile.displayName || session.user.displayName} / ${profile.username || session.user.username}`)}
          ${field('租户', profile.tenantId || session.user.tenantId || '-')}
          ${field('主供应商编码', profile.primarySupplierCode || profile.primarySupplierId || '-')}
          ${field('主供应商名称', profile.primarySupplierName || '-')}
          ${field('合作状态', statusBadge(profile.cooperationStatus))}
          ${field('资质状态', statusBadge(profile.qualificationStatus))}
        </div>
      </div>
      <div class="section-block">
        <div class="section-title">
          <h3>绑定供应商</h3>
          <button class="ghost-button" data-route="/srm/portal/my-qualifications">查看资质</button>
        </div>
        ${table(['供应商ID', '供应商名称', '绑定类型'], supplierRows)}
      </div>
    </section>
  `;
}

function renderPortalQualifications(session) {
  const page = paginateRows('srm.portal.qualifications', listSupplierPortalQualifications(session));
  return listShell('我的资质信息', '资质信息按当前供应商账号绑定的 supplier_id 范围返回，不提供跨供应商查询入口。', session, page,
    ['资质名称', '供应商', '状态', '附件', '有效期', '审核人', '备注'],
    (item) => [
      item.qualificationName || '-',
      item.supplierName || item.supplierId || '-',
      statusBadge(item.qualificationStatus),
      item.fileName || item.fileId || '-',
      item.expireDate || '-',
      item.reviewer || '-',
      item.remark || '-'
    ]);
}

function listShell(title, desc, session, page, headers, mapper) {
  return `
    ${pageHead(title, desc, session)}
    <section class="section-block">
      <div class="section-title">
        <h3>${title}列表</h3>
        <span>${page.total} 条</span>
      </div>
      ${table(headers, page.rows.map(mapper))}
      ${renderPagination(page)}
    </section>
  `;
}

function pageHead(title, desc, session) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">Supplier Portal</p>
        <h2>${title}</h2>
        <p>${desc}</p>
      </div>
      <div class="module-tag">SRM / ${session.user.tenantCode || 'PLATFORM'}</div>
    </section>
  `;
}

function metric(label, value, hint) {
  return `
    <article class="module-card srm-metric-card">
      <span>${label}</span>
      <h3>${Number(value || 0)}</h3>
      <p>${hint}</p>
    </article>
  `;
}

function simpleList(title, rows, headers, mapper, routePath) {
  return `
    <div class="section-block">
      <div class="section-title">
        <h3>${title}</h3>
        <button class="ghost-button" data-route="${routePath}">查看全部</button>
      </div>
      ${table(headers, rows.map(mapper))}
    </div>
  `;
}

function table(headers, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.length
            ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell ?? '-'}</td>`).join('')}</tr>`).join('')
            : `<tr><td colspan="${headers.length}">暂无数据</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function field(label, value) {
  return `
    <div class="detail-item">
      <span>${label}</span>
      <strong>${value || '-'}</strong>
    </div>
  `;
}

function statusBadge(status, label = '') {
  const normalized = String(status || '').toUpperCase();
  const text = label || portalStatusLabel(normalized);
  const ok = ['CONFIRMED', 'COMPLETED', 'RECEIVED', 'ACCEPTED', 'VALID', 'VERIFIED', 'REGISTERED', 'INVOICED', 'FULLY_FULFILLED'].includes(normalized);
  const warn = ['PENDING', 'SUPPLIER_CONFIRMING', 'PENDING_SUPPLIER_CONFIRM', 'QUOTING', 'SYNCING_WMS', 'EXPIRING', 'PARTIAL_FULFILLED'].includes(normalized);
  const bad = ['EXCEPTION', 'EXPIRED', 'REJECTED', 'VOIDED'].includes(normalized);
  return `<span class="badge ${ok ? 'ok' : warn ? 'warn' : bad ? 'danger' : 'info'}">${text}</span>`;
}

function money(value) {
  return Number(value || 0).toLocaleString('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 2
  });
}
