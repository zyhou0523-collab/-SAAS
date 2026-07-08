import {
  closeReconciliation,
  createFulfillmentResult,
  createInvoice,
  createReconciliation,
  fulfillmentSourceLabels,
  fulfillmentStatusLabels,
  getFulfillmentResultDetail,
  getInvoiceDetail,
  getReconciliationDetail,
  invoiceStatusLabels,
  listFulfillmentExceptions,
  listFulfillmentResults,
  listInvoices,
  listReconciliations,
  mockExternalFulfillmentCallback,
  reconciliationStatusLabels,
  rejectReconciliation,
  submitReconciliation,
  supplierConfirmReconciliation,
  voidInvoice
} from '../../adapters/srm/fulfillment-settlement-data.js';
import { paginateRows, renderPagination } from '../../utils/pagination.js';

const selectedResults = new Map();
const selectedReconciliations = new Map();
const selectedInvoices = new Map();

export function renderFulfillmentResultPage(session) {
  const rows = listFulfillmentResults(session);
  const page = paginateRows('srm.fulfillmentResults', rows);
  const stats = fulfillmentStats(rows);

  return `
    ${pageHead('履约结果', 'SRM 通用履约结果对象，可来自手工、供应商、ERP、WMS、MES 或第三方系统；不承载仓储执行逻辑。', session)}
    <section class="srm-metric-grid">
      ${metric('履约结果', stats.total, '当前账号可见范围')}
      ${metric('已确认数量', stats.confirmedQty, '可进入对账')}
      ${metric('异常数量', stats.exceptionQty, '需要采购跟进')}
      ${metric('来源类型', stats.sources, '支持多来源回写')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>履约结果录入</h3>
        <span>Preview Mode</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-fulfillment-action="manual-result">手工录入履约结果</button>
        <button class="ghost-button" data-srm-fulfillment-action="mock-callback">模拟外部系统回写</button>
        <span class="muted-text">外部来源可为 ERP、MES、WMS 或第三方系统，WMS 只是可选来源之一。</span>
      </div>
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>履约结果列表</h3>
        <span>${rows.length} 条</span>
      </div>
      ${toolbar(['结果单号', '采购订单', '送货通知', '供应商', '来源', '状态'])}
      ${table(['结果单号', '来源', '采购订单', '送货通知', '供应商', '交付/确认/异常', '状态', '履约时间', '操作'], page.rows.map((item) => [
        item.fulfillmentResultNo,
        item.fulfillmentSourceName,
        item.purchaseOrderNo,
        item.deliveryNoticeNo,
        item.supplierName,
        `${item.deliveredQty} / ${item.confirmedQty} / ${item.exceptionQty}`,
        statusBadge(item.fulfillmentStatus, item.fulfillmentStatusName),
        item.fulfillmentTime,
        actionButtons([['详情', 'select-result', item.fulfillmentResultId]])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderFulfillmentExceptionPage(session) {
  const rows = listFulfillmentExceptions(session);
  const page = paginateRows('srm.fulfillmentExceptions', rows);

  return `
    ${pageHead('履约异常', '集中查看履约数量差异、质量待复核、外部回写异常等 SRM 履约侧异常，不进入仓储作业。', session)}
    <section class="srm-metric-grid">
      ${metric('异常记录', rows.length, '当前账号可见范围')}
      ${metric('异常数量', sum(rows, 'exceptionQty'), '已按供应商和租户隔离')}
      ${metric('待确认', rows.filter((item) => item.fulfillmentStatus === 'EXCEPTION').length, '采购需跟进')}
      ${metric('来源', new Set(rows.map((item) => item.fulfillmentSource)).size, '多来源')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>履约异常列表</h3>
        <span>${rows.length} 条</span>
      </div>
      ${table(['结果单号', '来源', '采购订单', '送货通知', '供应商', '异常数量', '异常原因', '状态', '操作'], page.rows.map((item) => [
        item.fulfillmentResultNo,
        item.fulfillmentSourceName,
        item.purchaseOrderNo,
        item.deliveryNoticeNo,
        item.supplierName,
        item.exceptionQty,
        item.exceptionReason || '-',
        statusBadge(item.fulfillmentStatus, item.fulfillmentStatusName),
        actionButtons([['详情', 'select-result', item.fulfillmentResultId]])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderReconciliationPage(session) {
  const rows = listReconciliations(session);
  const page = paginateRows('srm.reconciliations', rows);
  const stats = reconciliationStats(rows);

  return `
    ${pageHead('对账单', '对账单必须基于已确认履约结果生成，明细追溯采购订单、送货通知、物料和确认数量。', session)}
    <section class="srm-metric-grid">
      ${metric('对账单', stats.total, '当前账号可见范围')}
      ${metric('待供应商确认', stats.pending, '供应商门户待处理')}
      ${metric('已确认', stats.confirmed, '可登记发票')}
      ${metric('含税金额', money(stats.amount), '当前列表合计')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>新建对账单</h3>
        <span>基于履约结果</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-fulfillment-action="new-reconciliation">生成对账单</button>
        <span class="muted-text">Preview 会自动选择当前租户内尚未对账的已确认履约结果。</span>
      </div>
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>对账单列表</h3>
        <span>${rows.length} 张</span>
      </div>
      ${table(['对账单号', '供应商', '采购订单', '送货通知', '确认数量', '含税金额', '状态', '操作'], page.rows.map((item) => [
        item.reconciliationNo,
        item.supplierName,
        item.purchaseOrderNos,
        item.deliveryNoticeNos,
        item.totalConfirmedQty,
        money(item.totalTaxIncludedAmount),
        statusBadge(item.reconciliationStatus, item.reconciliationStatusName),
        actionButtons([
          ['详情', 'select-reconciliation', item.reconciliationId],
          ['提交', 'submit-reconciliation', item.reconciliationId],
          ['供应商确认', 'supplier-confirm', item.reconciliationId],
          ['驳回', 'reject-reconciliation', item.reconciliationId],
          ['关闭', 'close-reconciliation', item.reconciliationId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderInvoicePage(session) {
  const rows = listInvoices(session);
  const page = paginateRows('srm.invoices', rows);
  const stats = invoiceStats(rows);

  return `
    ${pageHead('发票登记', '登记供应商发票号、金额、开票日期和附件字段，后续可接入文件中心、ERP 或 SAP。', session)}
    <section class="srm-metric-grid">
      ${metric('发票登记', stats.total, '当前账号可见范围')}
      ${metric('已登记', stats.registered, '待核验')}
      ${metric('已核验', stats.verified, '可进入财务后续处理')}
      ${metric('发票金额', money(stats.amount), '当前列表合计')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>新建发票登记</h3>
        <span>基于已确认对账单</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-fulfillment-action="new-invoice">登记发票</button>
        <span class="muted-text">附件字段预留接入平台文件中心，当前使用 Preview 文件 ID。</span>
      </div>
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>发票列表</h3>
        <span>${rows.length} 张</span>
      </div>
      ${table(['发票号', '对账单', '供应商', '开票日期', '发票金额', '附件', '状态', '操作'], page.rows.map((item) => [
        item.invoiceNo,
        item.reconciliationNo,
        item.supplierName,
        item.invoiceDate,
        money(item.invoiceAmount),
        item.attachmentFileId || '-',
        statusBadge(item.invoiceStatus, item.invoiceStatusName),
        actionButtons([
          ['详情', 'select-invoice', item.invoiceId],
          ['作废', 'void-invoice', item.invoiceId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderFulfillmentResultDetailPage(session, fulfillmentResultId) {
  const detail = getFulfillmentResultDetail(session, fulfillmentResultId) || selectedFulfillmentResult(session, listFulfillmentResults(session));
  return detail ? `
    ${pageHead('履约结果详情', '履约结果详情独立页面，列表页不再平铺履约明细。', session)}
    ${backAction('/srm/fulfillment-results/list')}
    ${renderFulfillmentDetail(detail)}
  ` : emptyBlock('履约结果详情', '当前账号暂无可见履约结果。');
}

export function renderFulfillmentExceptionDetailPage(session, fulfillmentResultId) {
  const detail = getFulfillmentResultDetail(session, fulfillmentResultId) || selectedFulfillmentResult(session, listFulfillmentExceptions(session));
  return detail ? `
    ${pageHead('履约异常详情', '履约异常详情独立页面，列表页不再平铺异常明细。', session)}
    ${backAction('/srm/fulfillment-exceptions/list')}
    ${renderFulfillmentDetail(detail)}
  ` : emptyBlock('履约异常详情', '当前账号暂无异常履约结果。');
}

export function renderReconciliationDetailPage(session, reconciliationId) {
  const detail = getReconciliationDetail(session, reconciliationId) || selectedReconciliation(session, listReconciliations(session));
  return detail ? `
    ${pageHead('对账单详情', '对账详情独立页面，列表页不再平铺对账明细。', session)}
    ${backAction('/srm/reconciliations/list')}
    ${renderReconciliationDetail(detail)}
  ` : emptyBlock('对账单详情', '当前账号暂无可见对账单。');
}

export function renderInvoiceDetailPage(session, invoiceId) {
  const detail = getInvoiceDetail(session, invoiceId) || selectedInvoice(session, listInvoices(session));
  return detail ? `
    ${pageHead('发票登记详情', '发票详情独立页面，列表页不再平铺发票详情。', session)}
    ${backAction('/srm/invoices/list')}
    ${renderInvoiceDetail(detail)}
  ` : emptyBlock('发票详情', '当前账号暂无可见发票登记。');
}

export function handleSrmFulfillmentSettlementAction(event, session) {
  const actionButton = event.target.closest('[data-srm-fulfillment-action]');
  if (!actionButton || !session) {
    return false;
  }

  const action = actionButton.dataset.srmFulfillmentAction;
  const resultId = actionButton.dataset.fulfillmentResultId;
  const reconciliationId = actionButton.dataset.reconciliationId;
  const invoiceId = actionButton.dataset.invoiceId;

  try {
    if (action === 'manual-result') {
      const created = createFulfillmentResult(session);
      selectedResults.set(session.user.username, created.fulfillmentResultId);
      return true;
    }
    if (action === 'mock-callback') {
      const created = mockExternalFulfillmentCallback(session, { source_system: 'ERP', fulfillment_status: 'CONFIRMED' });
      selectedResults.set(session.user.username, created.fulfillmentResultId);
      return true;
    }
    if (action === 'select-result') {
      selectedResults.set(session.user.username, resultId);
      return true;
    }
    if (action === 'new-reconciliation') {
      const created = createReconciliation(session);
      selectedReconciliations.set(session.user.username, created.reconciliationId);
      return true;
    }
    if (action === 'select-reconciliation') {
      selectedReconciliations.set(session.user.username, reconciliationId);
      return true;
    }
    if (action === 'submit-reconciliation') {
      selectedReconciliations.set(session.user.username, reconciliationId);
      submitReconciliation(session, reconciliationId);
      return true;
    }
    if (action === 'supplier-confirm') {
      selectedReconciliations.set(session.user.username, reconciliationId);
      supplierConfirmReconciliation(session, reconciliationId);
      return true;
    }
    if (action === 'reject-reconciliation') {
      selectedReconciliations.set(session.user.username, reconciliationId);
      rejectReconciliation(session, reconciliationId);
      return true;
    }
    if (action === 'close-reconciliation') {
      selectedReconciliations.set(session.user.username, reconciliationId);
      closeReconciliation(session, reconciliationId);
      return true;
    }
    if (action === 'new-invoice') {
      const created = createInvoice(session);
      selectedInvoices.set(session.user.username, created.invoiceId);
      return true;
    }
    if (action === 'select-invoice') {
      selectedInvoices.set(session.user.username, invoiceId);
      return true;
    }
    if (action === 'void-invoice') {
      selectedInvoices.set(session.user.username, invoiceId);
      voidInvoice(session, invoiceId);
      return true;
    }
  } catch (error) {
    console.warn(error.message);
    return true;
  }

  return false;
}

function selectedFulfillmentResult(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedResults.get(session.user.username);
  const fallback = rows.find((item) => item.fulfillmentResultId === selectedId) || rows[0];
  return getFulfillmentResultDetail(session, fallback.fulfillmentResultId);
}

function selectedReconciliation(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedReconciliations.get(session.user.username);
  const fallback = rows.find((item) => item.reconciliationId === selectedId) || rows[0];
  return getReconciliationDetail(session, fallback.reconciliationId);
}

function selectedInvoice(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedInvoices.get(session.user.username);
  const fallback = rows.find((item) => item.invoiceId === selectedId) || rows[0];
  return getInvoiceDetail(session, fallback.invoiceId);
}

function renderFulfillmentDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>履约结果详情</h3>
        <span>${detail.fulfillmentResultNo}</span>
      </div>
      <div class="detail-grid">
        ${field('来源', detail.fulfillmentSourceName)}
        ${field('源系统单号', detail.sourceBusinessNo)}
        ${field('采购订单', detail.purchaseOrderNo)}
        ${field('送货通知', detail.deliveryNoticeNo)}
        ${field('供应商', `${detail.supplierCode} ${detail.supplierName}`)}
        ${field('履约状态', statusBadge(detail.fulfillmentStatus, detail.fulfillmentStatusName))}
        ${field('异常原因', detail.exceptionReason || '-')}
        ${field('操作人', detail.operator)}
      </div>
      ${table(['行号', '物料', '订单数量', '送货数量', '交付数量', '确认数量', '异常数量', '单价', '税率', '含税金额', '异常原因'], detail.lines.map((item) => [
        item.lineNo,
        `${item.materialCode}<br>${item.materialName}`,
        item.orderQty,
        item.deliveryQty,
        item.deliveredQty,
        item.confirmedQty,
        item.exceptionQty,
        money(item.unitPrice),
        percent(item.taxRate),
        money(item.taxIncludedAmount),
        item.exceptionReason || '-'
      ]))}
    </section>
  `;
}

function renderReconciliationDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>对账单详情</h3>
        <span>${detail.reconciliationNo}</span>
      </div>
      <div class="detail-grid">
        ${field('供应商', `${detail.supplierCode} ${detail.supplierName}`)}
        ${field('采购订单', detail.purchaseOrderNos)}
        ${field('送货通知', detail.deliveryNoticeNos)}
        ${field('对账状态', statusBadge(detail.reconciliationStatus, detail.reconciliationStatusName))}
        ${field('确认数量', detail.totalConfirmedQty)}
        ${field('含税金额', money(detail.totalTaxIncludedAmount))}
        ${field('供应商确认人', detail.supplierConfirmBy || '-')}
        ${field('发票状态', detail.invoiceStatus || 'NOT_INVOICED')}
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-fulfillment-action="submit-reconciliation" data-reconciliation-id="${detail.reconciliationId}">提交供应商确认</button>
        <button class="ghost-button" data-srm-fulfillment-action="supplier-confirm" data-reconciliation-id="${detail.reconciliationId}">供应商确认</button>
        <button class="ghost-button" data-srm-fulfillment-action="reject-reconciliation" data-reconciliation-id="${detail.reconciliationId}">供应商驳回</button>
      </div>
      ${table(['采购订单', '送货通知', '物料', '订单数量', '交付数量', '确认数量', '单价', '未税金额', '税率', '税额', '含税金额'], detail.lines.map((item) => [
        item.purchaseOrderNo,
        item.deliveryNoticeNo,
        `${item.materialCode}<br>${item.materialName}`,
        item.orderQty,
        item.deliveredQty,
        item.confirmedQty,
        money(item.unitPrice),
        money(item.untaxedAmount),
        percent(item.taxRate),
        money(item.taxAmount),
        money(item.taxIncludedAmount)
      ]))}
    </section>
  `;
}

function renderInvoiceDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>发票详情</h3>
        <span>${detail.invoiceNo}</span>
      </div>
      <div class="detail-grid">
        ${field('对账单', detail.reconciliationNo)}
        ${field('供应商', `${detail.supplierCode} ${detail.supplierName}`)}
        ${field('开票日期', detail.invoiceDate)}
        ${field('发票金额', money(detail.invoiceAmount))}
        ${field('状态', statusBadge(detail.invoiceStatus, detail.invoiceStatusName))}
        ${field('附件', detail.attachmentFileId || '-')}
        ${field('ERP 发票号', detail.erpInvoiceNo || '-')}
        ${field('SAP 会计凭证', detail.sapAccountingDocumentNo || '-')}
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-fulfillment-action="void-invoice" data-invoice-id="${detail.invoiceId}">作废发票</button>
      </div>
      ${detail.reconciliation ? table(['对账单', '状态', '确认数量', '含税金额', '供应商确认人'], [[
        detail.reconciliation.reconciliationNo,
        statusBadge(detail.reconciliation.reconciliationStatus, detail.reconciliation.reconciliationStatusName),
        detail.reconciliation.totalConfirmedQty,
        money(detail.reconciliation.totalTaxIncludedAmount),
        detail.reconciliation.supplierConfirmBy || '-'
      ]]) : ''}
    </section>
  `;
}

function pageHead(title, description, session) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">SRM Fulfillment & Settlement</p>
        <h2>${title}</h2>
        <p>${description}</p>
      </div>
      <div class="module-tag">SRM · ${session.user.tenantCode || 'PLATFORM'}</div>
    </section>
  `;
}

function fulfillmentStats(rows) {
  return {
    total: rows.length,
    confirmedQty: sum(rows, 'confirmedQty'),
    exceptionQty: sum(rows, 'exceptionQty'),
    sources: new Set(rows.map((item) => item.fulfillmentSource)).size
  };
}

function reconciliationStats(rows) {
  return {
    total: rows.length,
    pending: rows.filter((item) => item.reconciliationStatus === 'PENDING_SUPPLIER_CONFIRM').length,
    confirmed: rows.filter((item) => ['CONFIRMED', 'INVOICED'].includes(item.reconciliationStatus)).length,
    amount: sum(rows, 'totalTaxIncludedAmount')
  };
}

function invoiceStats(rows) {
  return {
    total: rows.length,
    registered: rows.filter((item) => item.invoiceStatus === 'REGISTERED').length,
    verified: rows.filter((item) => item.invoiceStatus === 'VERIFIED').length,
    amount: sum(rows, 'invoiceAmount')
  };
}

function metric(label, value, hint) {
  return `
    <article class="module-card srm-metric-card">
      <span>${label}</span>
      <h3>${value}</h3>
      <p>${hint}</p>
    </article>
  `;
}

function toolbar(labels) {
  return `
    <div class="toolbar">
      ${labels.map((label) => `<span>${label}</span>`).join('')}
      <button class="ghost-button">查询</button>
      <button class="ghost-button">重置</button>
    </div>
  `;
}

function table(headers, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr></thead>
        <tbody>
          ${rows.length ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${headers.length}">暂无数据</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function actionButtons(actions) {
  return `<div class="table-actions">${actions.map(([label, action, id]) => {
    const idName = action.includes('invoice')
      ? 'invoice-id'
      : action.includes('reconciliation') || action.includes('supplier-confirm') || action === 'close-reconciliation'
        ? 'reconciliation-id'
        : 'fulfillment-result-id';
    return `<button class="table-action" data-srm-fulfillment-action="${action}" data-${idName}="${id}">${label}</button>`;
  }).join('')}</div>`;
}

function backAction(path) {
  return `<div class="action-row"><button class="ghost-button" data-route="${path}">返回列表</button></div>`;
}

function field(label, value) {
  return `
    <div class="detail-field">
      <span>${label}</span>
      <strong>${value || '-'}</strong>
    </div>
  `;
}

function emptyBlock(title, description) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>${title}</h3>
      </div>
      <div class="empty-state">${description}</div>
    </section>
  `;
}

function statusBadge(status, label = status) {
  const normalized = String(status || '').toUpperCase();
  const ok = ['CONFIRMED', 'FULLY_FULFILLED', 'INVOICED', 'VERIFIED', 'CLOSED'].includes(normalized);
  const warn = ['DRAFT', 'PARTIAL_FULFILLED', 'PENDING_SUPPLIER_CONFIRM', 'REGISTERED'].includes(normalized);
  return `<span class="badge ${ok ? 'ok' : warn ? 'warn' : 'info'}">${label || status}</span>`;
}

function money(value) {
  return Number(value || 0).toLocaleString('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 2
  });
}

function percent(value) {
  return `${Math.round(Number(value || 0) * 100)}%`;
}

function sum(rows, field) {
  return Number(rows.reduce((total, item) => total + Number(item[field] || 0), 0).toFixed(2));
}
