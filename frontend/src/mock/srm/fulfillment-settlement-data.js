import { users } from '../foundation-data.js';
import { contextFromSession, supplierIdsForContext } from './supplier-data.js';
import {
  srmDeliveryNoticeLines,
  srmDeliveryNotices
} from './delivery-notice-data.js';
import {
  srmPurchaseOrderLines,
  srmPurchaseOrders
} from './purchase-order-data.js';

export const fulfillmentStatusLabels = {
  NOT_FULFILLED: '未履约',
  PARTIAL_FULFILLED: '部分履约',
  FULLY_FULFILLED: '完全履约',
  EXCEPTION: '异常履约',
  CONFIRMED: '已确认',
  VOIDED: '已作废'
};

export const fulfillmentSourceLabels = {
  MANUAL: '手工录入',
  SUPPLIER: '供应商反馈',
  ERP: 'ERP 回写',
  WMS: 'WMS 回写',
  MES: 'MES 回写',
  THIRD_PARTY: '第三方系统'
};

export const reconciliationStatusLabels = {
  DRAFT: '草稿',
  PENDING_SUPPLIER_CONFIRM: '待供应商确认',
  CONFIRMED: '已确认',
  REJECTED: '已驳回',
  INVOICED: '已开票',
  CLOSED: '已关闭'
};

export const invoiceStatusLabels = {
  REGISTERED: '已登记',
  VERIFIED: '已核验',
  REJECTED: '已驳回',
  VOIDED: '已作废'
};

export const srmFulfillmentResults = [];
export const srmFulfillmentResultLines = [];
export const srmReconciliations = [];
export const srmReconciliationLines = [];
export const srmInvoices = [];

const seedPlans = {
  T10001: [
    { source: 'MANUAL', status: 'PARTIAL_FULFILLED', factor: 0.55, day: 17 },
    { source: 'ERP', status: 'FULLY_FULFILLED', factor: 1, day: 18 },
    { source: 'WMS', status: 'EXCEPTION', factor: 0.7, day: 19 },
    { source: 'THIRD_PARTY', status: 'CONFIRMED', factor: 1, day: 20 }
  ],
  T10002: [
    { source: 'SUPPLIER', status: 'FULLY_FULFILLED', factor: 1, day: 17 },
    { source: 'MES', status: 'PARTIAL_FULFILLED', factor: 0.45, day: 18 },
    { source: 'ERP', status: 'CONFIRMED', factor: 1, day: 19 },
    { source: 'THIRD_PARTY', status: 'EXCEPTION', factor: 0.65, day: 20 }
  ]
};

const reconciliationStatusSeeds = [
  'PENDING_SUPPLIER_CONFIRM',
  'CONFIRMED',
  'INVOICED',
  'REJECTED',
  'CONFIRMED',
  'INVOICED',
  'CLOSED',
  'DRAFT'
];

seedFulfillmentResults();
seedReconciliations();
seedInvoices();

export function listFulfillmentResults(context, filters = {}) {
  const normalized = normalizeContext(context);
  const keyword = String(filters.keyword || filters.resultNo || '').trim().toLowerCase();
  const status = String(filters.fulfillmentStatus || filters.status || '').trim();
  const source = String(filters.fulfillmentSource || filters.source || '').trim().toUpperCase();

  return srmFulfillmentResults
    .filter((item) => canSeeBusinessRow(item, normalized))
    .filter((item) => !status || item.fulfillmentStatus === status)
    .filter((item) => !source || item.fulfillmentSource === source)
    .filter((item) => !keyword || [
      item.fulfillmentResultNo,
      item.deliveryNoticeNo,
      item.purchaseOrderNo,
      item.supplierCode,
      item.supplierName,
      item.sourceBusinessNo
    ].some((value) => String(value || '').toLowerCase().includes(keyword)))
    .map((item) => enrichFulfillmentResult(item));
}

export function getFulfillmentResultDetail(context, fulfillmentResultId) {
  const normalized = normalizeContext(context);
  const result = srmFulfillmentResults.find((item) => item.fulfillmentResultId === fulfillmentResultId);
  if (!result || !canSeeBusinessRow(result, normalized)) {
    return null;
  }
  return enrichFulfillmentResult(result, true);
}

export function createFulfillmentResult(context, payload = {}) {
  const normalized = normalizeContext(context);
  const notice = findNoticeForFulfillment(normalized, payload);
  const sourceLines = srmDeliveryNoticeLines.filter((line) => line.deliveryNoticeId === notice.deliveryNoticeId);
  if (!sourceLines.length) {
    throw Object.assign(new Error('No delivery notice line is available for fulfillment result'), { status: 400 });
  }
  const result = buildFulfillmentResult(notice, {
    source: 'MANUAL',
    status: payload.fulfillmentStatus || 'CONFIRMED',
    factor: Number(payload.factor || 1),
    resultNo: payload.fulfillmentResultNo,
    sourceBusinessNo: payload.sourceBusinessNo || `MANUAL-${Date.now()}`,
    operator: normalized.username || 'preview',
    remark: payload.remark || 'Preview 手工录入 SRM 履约结果'
  });
  const lines = sourceLines.map((line, index) => buildFulfillmentLine(result, line, {
    factor: Number(payload.factor || 1),
    status: result.fulfillmentStatus,
    lineIndex: index,
    override: payload.lines?.[index] || {}
  }));
  pushFulfillment(result, lines);
  return getFulfillmentResultDetail(normalized, result.fulfillmentResultId);
}

export function mockExternalFulfillmentCallback(context, payload = {}) {
  const normalized = normalizeContext(context);
  const notice = findNoticeForFulfillment(normalized, {
    deliveryNoticeNo: payload.delivery_notice_no || payload.deliveryNoticeNo,
    purchaseOrderNo: payload.purchase_order_no || payload.purchaseOrderNo
  });
  const source = normalizeSource(payload.source_system || payload.sourceSystem || 'ERP');
  const result = buildFulfillmentResult(notice, {
    source,
    status: payload.fulfillment_status || payload.fulfillmentStatus || 'CONFIRMED',
    factor: Number(payload.factor || 1),
    resultNo: payload.fulfillmentResultNo,
    sourceBusinessNo: payload.source_business_no || payload.sourceBusinessNo || `${source}-${Date.now()}`,
    operator: payload.operator || normalized.username || 'external',
    remark: `Preview 标准履约结果回写，来源系统：${source}`
  });

  const sourceLines = srmDeliveryNoticeLines
    .filter((line) => line.deliveryNoticeId === notice.deliveryNoticeId)
    .filter((line) => !payload.line_no || String(line.lineNo) === String(payload.line_no))
    .filter((line) => !payload.material_code || line.materialCode === payload.material_code);
  const lines = sourceLines.map((line, index) => buildFulfillmentLine(result, line, {
    factor: Number(payload.factor || 1),
    status: result.fulfillmentStatus,
    lineIndex: index,
    override: {
      fulfilledQty: payload.fulfilled_qty,
      confirmedQty: payload.confirmed_qty,
      exceptionQty: payload.exception_qty,
      exceptionReason: payload.exception_reason
    }
  }));
  pushFulfillment(result, lines);
  return getFulfillmentResultDetail(normalized, result.fulfillmentResultId);
}

export function externalFulfillmentCallback(context, payload = {}) {
  return mockExternalFulfillmentCallback(context, payload);
}

export function listFulfillmentExceptions(context, filters = {}) {
  const keyword = String(filters.keyword || '').trim().toLowerCase();
  return listFulfillmentResults(context, { ...filters, status: '' })
    .filter((item) => item.exceptionQty > 0 || item.fulfillmentStatus === 'EXCEPTION')
    .filter((item) => !keyword || [
      item.fulfillmentResultNo,
      item.deliveryNoticeNo,
      item.purchaseOrderNo,
      item.exceptionReason
    ].some((value) => String(value || '').toLowerCase().includes(keyword)));
}

export function listReconciliations(context, filters = {}) {
  const normalized = normalizeContext(context);
  const keyword = String(filters.keyword || filters.reconciliationNo || '').trim().toLowerCase();
  const status = String(filters.reconciliationStatus || filters.status || '').trim();

  return srmReconciliations
    .filter((item) => canSeeBusinessRow(item, normalized))
    .filter((item) => !status || item.reconciliationStatus === status)
    .filter((item) => !keyword || [
      item.reconciliationNo,
      item.supplierCode,
      item.supplierName,
      item.purchaseOrderNos,
      item.deliveryNoticeNos
    ].some((value) => String(value || '').toLowerCase().includes(keyword)))
    .map((item) => enrichReconciliation(item));
}

export function getReconciliationDetail(context, reconciliationId) {
  const normalized = normalizeContext(context);
  const reconciliation = srmReconciliations.find((item) => item.reconciliationId === reconciliationId);
  if (!reconciliation || !canSeeBusinessRow(reconciliation, normalized)) {
    return null;
  }
  return enrichReconciliation(reconciliation, true);
}

export function createReconciliation(context, payload = {}) {
  const normalized = normalizeContext(context);
  const candidates = listFulfillmentResults(normalized)
    .filter((item) => Number(item.confirmedQty || 0) > 0)
    .filter((item) => !srmReconciliationLines.some((line) => line.fulfillmentResultId === item.fulfillmentResultId));
  const target = candidates.find((item) => !payload.supplierId || item.supplierId === payload.supplierId) || candidates[0];
  if (!target) {
    throw Object.assign(new Error('No confirmed fulfillment result is available for reconciliation'), { status: 400 });
  }
  const result = srmFulfillmentResults.find((item) => item.fulfillmentResultId === target.fulfillmentResultId);
  const resultLines = srmFulfillmentResultLines.filter((line) => line.fulfillmentResultId === target.fulfillmentResultId && Number(line.confirmedQty || 0) > 0);
  const sequence = srmReconciliations.filter((item) => item.tenantId === target.tenantId).length + 1;
  const reconciliation = buildReconciliation(result, {
    status: 'DRAFT',
    sequence,
    operator: normalized.username || 'preview',
    remark: payload.remark || 'Preview 基于已确认履约结果生成对账单'
  });
  const lines = resultLines.map((line, index) => buildReconciliationLine(reconciliation, line, index));
  pushReconciliation(reconciliation, lines);
  return getReconciliationDetail(normalized, reconciliation.reconciliationId);
}

export function submitReconciliation(context, reconciliationId) {
  return updateReconciliationStatus(context, reconciliationId, 'PENDING_SUPPLIER_CONFIRM', '提交供应商确认');
}

export function supplierConfirmReconciliation(context, reconciliationId, payload = {}) {
  return updateReconciliationStatus(context, reconciliationId, 'CONFIRMED', payload.confirmRemark || '供应商确认对账无误');
}

export function rejectReconciliation(context, reconciliationId, payload = {}) {
  return updateReconciliationStatus(context, reconciliationId, 'REJECTED', payload.rejectReason || '供应商驳回对账，需采购复核');
}

export function closeReconciliation(context, reconciliationId) {
  return updateReconciliationStatus(context, reconciliationId, 'CLOSED', '关闭对账单');
}

export function listInvoices(context, filters = {}) {
  const normalized = normalizeContext(context);
  const keyword = String(filters.keyword || filters.invoiceNo || '').trim().toLowerCase();
  const status = String(filters.invoiceStatus || filters.status || '').trim();

  return srmInvoices
    .filter((item) => canSeeBusinessRow(item, normalized))
    .filter((item) => !status || item.invoiceStatus === status)
    .filter((item) => !keyword || [
      item.invoiceNo,
      item.reconciliationNo,
      item.supplierCode,
      item.supplierName
    ].some((value) => String(value || '').toLowerCase().includes(keyword)))
    .map((item) => enrichInvoice(item));
}

export function getInvoiceDetail(context, invoiceId) {
  const normalized = normalizeContext(context);
  const invoice = srmInvoices.find((item) => item.invoiceId === invoiceId);
  if (!invoice || !canSeeBusinessRow(invoice, normalized)) {
    return null;
  }
  return enrichInvoice(invoice, true);
}

export function createInvoice(context, payload = {}) {
  const normalized = normalizeContext(context);
  const candidates = listReconciliations(normalized)
    .filter((item) => ['CONFIRMED', 'INVOICED'].includes(item.reconciliationStatus));
  const reconciliation = candidates.find((item) => item.reconciliationId === payload.reconciliationId) || candidates[0];
  if (!reconciliation) {
    throw Object.assign(new Error('No confirmed reconciliation is available for invoice registration'), { status: 400 });
  }
  const sequence = srmInvoices.filter((item) => item.tenantId === reconciliation.tenantId).length + 1;
  const invoice = {
    invoiceId: `INV-${reconciliation.tenantId}-${Date.now()}`,
    tenantId: reconciliation.tenantId,
    invoiceNo: payload.invoiceNo || `INV-${tenantCode(reconciliation.tenantId)}-202607-${String(sequence).padStart(3, '0')}`,
    reconciliationId: reconciliation.reconciliationId,
    reconciliationNo: reconciliation.reconciliationNo,
    supplierId: reconciliation.supplierId,
    supplierCode: reconciliation.supplierCode,
    supplierName: reconciliation.supplierName,
    invoiceAmount: round(Number(payload.invoiceAmount || reconciliation.totalTaxIncludedAmount || 0)),
    invoiceDate: payload.invoiceDate || nowDate(),
    invoiceStatus: 'REGISTERED',
    attachmentFileId: payload.attachmentFileId || `FILE-${reconciliation.tenantId}-${sequence}`,
    erpInvoiceNo: payload.erpInvoiceNo || '',
    sapAccountingDocumentNo: payload.sapAccountingDocumentNo || '',
    registerBy: normalized.username || 'preview',
    registerTime: now(),
    createBy: normalized.username || 'preview',
    createTime: now(),
    updateBy: normalized.username || 'preview',
    updateTime: now(),
    delFlag: '0',
    remark: payload.remark || 'Preview 发票登记，附件字段预留接入平台文件中心'
  };
  srmInvoices.unshift(invoice);
  const mutable = srmReconciliations.find((item) => item.reconciliationId === reconciliation.reconciliationId);
  if (mutable) {
    mutable.reconciliationStatus = 'INVOICED';
    mutable.invoiceStatus = 'REGISTERED';
    mutable.updateBy = normalized.username || mutable.updateBy;
    mutable.updateTime = now();
  }
  return getInvoiceDetail(normalized, invoice.invoiceId);
}

export function updateInvoice(context, invoiceId, payload = {}) {
  const normalized = normalizeContext(context);
  const invoice = findMutableInvoice(normalized, invoiceId);
  Object.assign(invoice, {
    invoiceNo: payload.invoiceNo || invoice.invoiceNo,
    invoiceAmount: round(Number(payload.invoiceAmount || invoice.invoiceAmount)),
    invoiceDate: payload.invoiceDate || invoice.invoiceDate,
    attachmentFileId: payload.attachmentFileId || invoice.attachmentFileId,
    remark: payload.remark || invoice.remark,
    updateBy: normalized.username || invoice.updateBy,
    updateTime: now()
  });
  return getInvoiceDetail(normalized, invoiceId);
}

export function voidInvoice(context, invoiceId) {
  const normalized = normalizeContext(context);
  const invoice = findMutableInvoice(normalized, invoiceId);
  invoice.invoiceStatus = 'VOIDED';
  invoice.updateBy = normalized.username || invoice.updateBy;
  invoice.updateTime = now();
  return getInvoiceDetail(normalized, invoiceId);
}

function seedFulfillmentResults() {
  Object.entries(seedPlans).forEach(([tenantId, plans]) => {
    const notices = srmDeliveryNotices.filter((item) => item.tenantId === tenantId && item.purchaseOrderId);
    plans.forEach((plan, index) => {
      const notice = notices[(index + 2) % notices.length] || notices[index % notices.length];
      if (!notice) {
        return;
      }
      const result = buildFulfillmentResult(notice, {
        source: plan.source,
        status: plan.status,
        factor: plan.factor,
        resultNo: `FR-${tenantCode(tenantId)}-202607-${String(index + 1).padStart(3, '0')}`,
        sourceBusinessNo: `${plan.source}-${tenantCode(tenantId)}-${String(index + 1).padStart(3, '0')}`,
        operator: plan.source === 'SUPPLIER' ? supplierUserForTenant(tenantId) : notice.updateBy || notice.createBy,
        fulfillmentTime: `2026-07-${String(plan.day).padStart(2, '0')} 10:30:00`,
        remark: 'Preview 初始化履约结果，可来自手工、供应商、ERP、WMS、MES 或第三方系统'
      });
      const sourceLines = srmDeliveryNoticeLines.filter((line) => line.deliveryNoticeId === notice.deliveryNoticeId);
      const lines = sourceLines.map((line, lineIndex) => buildFulfillmentLine(result, line, {
        factor: plan.factor,
        status: plan.status,
        lineIndex
      }));
      pushFulfillment(result, lines, true);
    });
  });
}

function seedReconciliations() {
  const candidates = srmFulfillmentResults
    .filter((item) => item.fulfillmentStatus !== 'VOIDED')
    .filter((item) => fulfillmentLinesFor(item.fulfillmentResultId).some((line) => Number(line.confirmedQty || 0) > 0));
  candidates.slice(0, 8).forEach((result, index) => {
    const reconciliation = buildReconciliation(result, {
      status: reconciliationStatusSeeds[index % reconciliationStatusSeeds.length],
      sequence: index + 1,
      operator: result.createBy,
      remark: 'Preview 初始化：对账单基于履约结果生成'
    });
    const lines = fulfillmentLinesFor(result.fulfillmentResultId).map((line, lineIndex) => buildReconciliationLine(reconciliation, line, lineIndex));
    pushReconciliation(reconciliation, lines);
  });
}

function seedInvoices() {
  const invoiceable = srmReconciliations.filter((item) => ['CONFIRMED', 'INVOICED', 'CLOSED'].includes(item.reconciliationStatus));
  invoiceable.slice(0, 5).forEach((reconciliation, index) => {
    const invoiceStatus = index % 4 === 0 ? 'VERIFIED' : index % 4 === 1 ? 'REGISTERED' : index % 4 === 2 ? 'REJECTED' : 'VOIDED';
    const invoice = {
      invoiceId: `INV-${reconciliation.tenantId}-${String(index + 1).padStart(3, '0')}`,
      tenantId: reconciliation.tenantId,
      invoiceNo: `INV-${tenantCode(reconciliation.tenantId)}-202607-${String(index + 1).padStart(3, '0')}`,
      reconciliationId: reconciliation.reconciliationId,
      reconciliationNo: reconciliation.reconciliationNo,
      supplierId: reconciliation.supplierId,
      supplierCode: reconciliation.supplierCode,
      supplierName: reconciliation.supplierName,
      invoiceAmount: reconciliation.totalTaxIncludedAmount,
      invoiceDate: `2026-07-${String(23 + index).padStart(2, '0')}`,
      invoiceStatus,
      attachmentFileId: `FILE-${reconciliation.tenantId}-INV-${index + 1}`,
      erpInvoiceNo: invoiceStatus === 'VERIFIED' ? `ERP-INV-${index + 1}` : '',
      sapAccountingDocumentNo: invoiceStatus === 'VERIFIED' ? `SAP-ACC-${index + 1}` : '',
      registerBy: reconciliation.createBy,
      registerTime: `2026-07-${String(23 + index).padStart(2, '0')} 14:00:00`,
      createBy: reconciliation.createBy,
      createTime: `2026-07-${String(23 + index).padStart(2, '0')} 14:00:00`,
      updateBy: reconciliation.createBy,
      updateTime: `2026-07-${String(23 + index).padStart(2, '0')} 15:00:00`,
      delFlag: '0',
      remark: 'Preview 初始化发票登记，附件字段预留文件中心'
    };
    srmInvoices.push(invoice);
    if (invoiceStatus !== 'VOIDED' && reconciliation.reconciliationStatus === 'INVOICED') {
      reconciliation.reconciliationStatus = 'INVOICED';
      reconciliation.invoiceStatus = invoiceStatus;
    }
  });
}

function buildFulfillmentResult(notice, options) {
  const sequence = srmFulfillmentResults.filter((item) => item.tenantId === notice.tenantId).length + 1;
  const order = srmPurchaseOrders.find((item) => item.purchaseOrderId === notice.purchaseOrderId) || {};
  return {
    fulfillmentResultId: `FR-${notice.tenantId}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    tenantId: notice.tenantId,
    fulfillmentResultNo: options.resultNo || `FR-${tenantCode(notice.tenantId)}-PREVIEW-${String(sequence).padStart(3, '0')}`,
    fulfillmentSource: normalizeSource(options.source),
    sourceSystem: normalizeSource(options.source),
    sourceBusinessNo: options.sourceBusinessNo || '',
    deliveryNoticeId: notice.deliveryNoticeId,
    deliveryNoticeNo: notice.deliveryNoticeNo,
    purchaseOrderId: notice.purchaseOrderId,
    purchaseOrderNo: notice.purchaseOrderNo || order.poNo || '',
    supplierId: notice.supplierId,
    supplierCode: notice.supplierCode || order.supplierCode || '',
    supplierName: notice.supplierName || order.supplierName || '',
    fulfillmentStatus: options.status || 'CONFIRMED',
    fulfillmentTime: options.fulfillmentTime || now(),
    operator: options.operator || notice.updateBy || notice.createBy || 'preview',
    totalDeliveredQty: 0,
    totalConfirmedQty: 0,
    totalExceptionQty: 0,
    exceptionReason: '',
    createBy: options.operator || notice.updateBy || notice.createBy || 'preview',
    createTime: options.fulfillmentTime || now(),
    updateBy: options.operator || notice.updateBy || notice.createBy || 'preview',
    updateTime: options.fulfillmentTime || now(),
    delFlag: '0',
    remark: options.remark || ''
  };
}

function buildFulfillmentLine(result, sourceLine, options) {
  const poLine = srmPurchaseOrderLines.find((line) => line.purchaseOrderLineId === sourceLine.purchaseOrderLineId) || {};
  const deliveredQty = round(Number(options.override?.fulfilledQty ?? options.override?.deliveredQty ?? sourceLine.currentDeliveryQty ?? 0) * Number(options.factor || 1));
  const exceptionBase = options.status === 'EXCEPTION' ? Math.max(1, deliveredQty * 0.12) : 0;
  const exceptionQty = round(Number(options.override?.exceptionQty ?? exceptionBase));
  const confirmedQty = round(Number(options.override?.confirmedQty ?? Math.max(deliveredQty - exceptionQty, 0)));
  const unitPrice = Number(poLine.unitPrice || 0);
  const taxRate = Number(poLine.taxRate || 0.13);
  const untaxedAmount = round(confirmedQty * unitPrice);
  const taxAmount = round(untaxedAmount * taxRate);
  return {
    fulfillmentResultLineId: `${result.fulfillmentResultId}-L${options.lineIndex + 1}`,
    tenantId: result.tenantId,
    fulfillmentResultId: result.fulfillmentResultId,
    deliveryNoticeId: result.deliveryNoticeId,
    deliveryNoticeNo: result.deliveryNoticeNo,
    deliveryNoticeLineId: sourceLine.deliveryNoticeLineId,
    purchaseOrderId: result.purchaseOrderId,
    purchaseOrderNo: result.purchaseOrderNo,
    purchaseOrderLineId: sourceLine.purchaseOrderLineId,
    lineNo: sourceLine.lineNo,
    materialId: sourceLine.materialId,
    materialCode: sourceLine.materialCode,
    materialName: sourceLine.materialName,
    specification: sourceLine.specification || poLine.materialSpec || '',
    unitId: sourceLine.unitId,
    unitCode: sourceLine.unitCode,
    orderQty: sourceLine.orderQty,
    deliveryQty: sourceLine.currentDeliveryQty,
    fulfilledQty: deliveredQty,
    deliveredQty,
    confirmedQty,
    exceptionQty,
    exceptionReason: options.override?.exceptionReason || (exceptionQty > 0 ? '数量差异或质量待复核' : ''),
    unitPrice,
    taxRate,
    untaxedAmount,
    taxAmount,
    taxIncludedAmount: round(untaxedAmount + taxAmount),
    currency: poLine.currency || 'CNY',
    fulfillmentStatus: result.fulfillmentStatus,
    createBy: result.createBy,
    createTime: result.createTime,
    updateBy: result.updateBy,
    updateTime: result.updateTime,
    delFlag: '0',
    remark: ''
  };
}

function pushFulfillment(result, lines, seedMode = false) {
  const totals = lines.reduce((sum, line) => ({
    delivered: round(sum.delivered + Number(line.deliveredQty || 0)),
    confirmed: round(sum.confirmed + Number(line.confirmedQty || 0)),
    exception: round(sum.exception + Number(line.exceptionQty || 0))
  }), { delivered: 0, confirmed: 0, exception: 0 });
  result.totalDeliveredQty = totals.delivered;
  result.totalConfirmedQty = totals.confirmed;
  result.totalExceptionQty = totals.exception;
  result.exceptionReason = lines.find((line) => line.exceptionReason)?.exceptionReason || '';
  if (!seedMode) {
    result.fulfillmentResultId = `FR-${result.tenantId}-${Date.now()}`;
    lines.forEach((line, index) => {
      line.fulfillmentResultId = result.fulfillmentResultId;
      line.fulfillmentResultLineId = `${result.fulfillmentResultId}-L${index + 1}`;
    });
  }
  srmFulfillmentResults.unshift(result);
  srmFulfillmentResultLines.push(...lines);
  applyFulfillmentProgress(result, lines);
}

function buildReconciliation(result, options) {
  const lines = fulfillmentLinesFor(result.fulfillmentResultId);
  const totals = amountTotals(lines);
  const orderNos = unique(lines.map((line) => line.purchaseOrderNo));
  const noticeNos = unique(lines.map((line) => line.deliveryNoticeNo));
  return {
    reconciliationId: `REC-${result.tenantId}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    tenantId: result.tenantId,
    reconciliationNo: `REC-${tenantCode(result.tenantId)}-202607-${String(options.sequence || 1).padStart(3, '0')}`,
    supplierId: result.supplierId,
    supplierCode: result.supplierCode,
    supplierName: result.supplierName,
    fulfillmentResultIds: [result.fulfillmentResultId],
    purchaseOrderNos: orderNos.join(','),
    deliveryNoticeNos: noticeNos.join(','),
    reconciliationStatus: options.status || 'DRAFT',
    invoiceStatus: 'NOT_INVOICED',
    totalConfirmedQty: round(lines.reduce((sum, line) => sum + Number(line.confirmedQty || 0), 0)),
    totalUntaxedAmount: totals.untaxed,
    totalTaxAmount: totals.tax,
    totalTaxIncludedAmount: totals.taxIncluded,
    currency: lines[0]?.currency || 'CNY',
    supplierConfirmBy: options.status === 'CONFIRMED' ? supplierUserForTenant(result.tenantId) : '',
    supplierConfirmTime: options.status === 'CONFIRMED' ? now() : '',
    erpReconciliationNo: '',
    sapReconciliationNo: '',
    createBy: options.operator || result.createBy,
    createTime: now(),
    updateBy: options.operator || result.createBy,
    updateTime: now(),
    delFlag: '0',
    remark: options.remark || ''
  };
}

function buildReconciliationLine(reconciliation, fulfillmentLine, index) {
  return {
    reconciliationLineId: `${reconciliation.reconciliationId}-L${index + 1}`,
    tenantId: reconciliation.tenantId,
    reconciliationId: reconciliation.reconciliationId,
    fulfillmentResultId: fulfillmentLine.fulfillmentResultId,
    fulfillmentResultLineId: fulfillmentLine.fulfillmentResultLineId,
    deliveryNoticeId: fulfillmentLine.deliveryNoticeId,
    deliveryNoticeNo: fulfillmentLine.deliveryNoticeNo,
    deliveryNoticeLineId: fulfillmentLine.deliveryNoticeLineId,
    purchaseOrderId: fulfillmentLine.purchaseOrderId,
    purchaseOrderNo: fulfillmentLine.purchaseOrderNo,
    purchaseOrderLineId: fulfillmentLine.purchaseOrderLineId,
    lineNo: fulfillmentLine.lineNo,
    materialId: fulfillmentLine.materialId,
    materialCode: fulfillmentLine.materialCode,
    materialName: fulfillmentLine.materialName,
    unitCode: fulfillmentLine.unitCode,
    orderQty: fulfillmentLine.orderQty,
    deliveredQty: fulfillmentLine.deliveredQty,
    confirmedQty: fulfillmentLine.confirmedQty,
    unitPrice: fulfillmentLine.unitPrice,
    taxRate: fulfillmentLine.taxRate,
    untaxedAmount: fulfillmentLine.untaxedAmount,
    taxAmount: fulfillmentLine.taxAmount,
    taxIncludedAmount: fulfillmentLine.taxIncludedAmount,
    currency: fulfillmentLine.currency,
    createBy: reconciliation.createBy,
    createTime: reconciliation.createTime,
    updateBy: reconciliation.updateBy,
    updateTime: reconciliation.updateTime,
    delFlag: '0',
    remark: ''
  };
}

function pushReconciliation(reconciliation, lines) {
  const totals = amountTotals(lines);
  reconciliation.totalUntaxedAmount = totals.untaxed;
  reconciliation.totalTaxAmount = totals.tax;
  reconciliation.totalTaxIncludedAmount = totals.taxIncluded;
  reconciliation.totalConfirmedQty = round(lines.reduce((sum, line) => sum + Number(line.confirmedQty || 0), 0));
  srmReconciliations.unshift(reconciliation);
  srmReconciliationLines.push(...lines);
}

function updateReconciliationStatus(context, reconciliationId, status, remark) {
  const normalized = normalizeContext(context);
  const reconciliation = srmReconciliations.find((item) => item.reconciliationId === reconciliationId);
  if (!reconciliation || !canSeeBusinessRow(reconciliation, normalized)) {
    throw Object.assign(new Error('Reconciliation not found or access denied'), { status: 404 });
  }
  reconciliation.reconciliationStatus = status;
  reconciliation.updateBy = normalized.username || reconciliation.updateBy;
  reconciliation.updateTime = now();
  reconciliation.remark = remark || reconciliation.remark;
  if (status === 'CONFIRMED') {
    reconciliation.supplierConfirmBy = normalized.username || supplierUserForTenant(reconciliation.tenantId);
    reconciliation.supplierConfirmTime = now();
  }
  return getReconciliationDetail(normalized, reconciliationId);
}

function enrichFulfillmentResult(result, withChildren = false) {
  const lines = fulfillmentLinesFor(result.fulfillmentResultId);
  return {
    ...result,
    fulfillmentStatusName: fulfillmentStatusLabels[result.fulfillmentStatus] || result.fulfillmentStatus,
    fulfillmentSourceName: fulfillmentSourceLabels[result.fulfillmentSource] || result.fulfillmentSource,
    lineCount: lines.length,
    deliveredQty: result.totalDeliveredQty,
    confirmedQty: result.totalConfirmedQty,
    exceptionQty: result.totalExceptionQty,
    lines: withChildren ? lines : []
  };
}

function enrichReconciliation(reconciliation, withChildren = false) {
  const lines = srmReconciliationLines.filter((line) => line.reconciliationId === reconciliation.reconciliationId);
  const invoices = srmInvoices
    .filter((invoice) => invoice.reconciliationId === reconciliation.reconciliationId)
    .map((invoice) => enrichInvoice(invoice));
  return {
    ...reconciliation,
    reconciliationStatusName: reconciliationStatusLabels[reconciliation.reconciliationStatus] || reconciliation.reconciliationStatus,
    lineCount: lines.length,
    invoiceCount: invoices.length,
    lines: withChildren ? lines : [],
    invoices: withChildren ? invoices : []
  };
}

function enrichInvoice(invoice, withChildren = false) {
  const reconciliation = srmReconciliations.find((item) => item.reconciliationId === invoice.reconciliationId);
  return {
    ...invoice,
    invoiceStatusName: invoiceStatusLabels[invoice.invoiceStatus] || invoice.invoiceStatus,
    reconciliation: withChildren && reconciliation ? enrichReconciliation(reconciliation, false) : null
  };
}

function fulfillmentLinesFor(fulfillmentResultId) {
  return srmFulfillmentResultLines.filter((line) => line.fulfillmentResultId === fulfillmentResultId);
}

function findNoticeForFulfillment(context, payload = {}) {
  const deliveryNoticeId = payload.deliveryNoticeId || '';
  const deliveryNoticeNo = payload.deliveryNoticeNo || '';
  const purchaseOrderNo = payload.purchaseOrderNo || '';
  const notice = srmDeliveryNotices
    .filter((item) => canSeeBusinessRow(item, context))
    .find((item) => (deliveryNoticeId && item.deliveryNoticeId === deliveryNoticeId)
      || (deliveryNoticeNo && item.deliveryNoticeNo === deliveryNoticeNo)
      || (purchaseOrderNo && item.purchaseOrderNo === purchaseOrderNo))
    || srmDeliveryNotices.filter((item) => canSeeBusinessRow(item, context) && !['DRAFT', 'CANCELLED', 'CLOSED'].includes(item.deliveryStatus))[0]
    || srmDeliveryNotices.filter((item) => canSeeBusinessRow(item, context))[0];
  if (!notice) {
    throw Object.assign(new Error('No visible delivery notice is available for fulfillment result'), { status: 400 });
  }
  return notice;
}

function findMutableInvoice(context, invoiceId) {
  const invoice = srmInvoices.find((item) => item.invoiceId === invoiceId);
  if (!invoice || !canSeeBusinessRow(invoice, context)) {
    throw Object.assign(new Error('Invoice not found or access denied'), { status: 404 });
  }
  return invoice;
}

function applyFulfillmentProgress(result, lines) {
  const notice = srmDeliveryNotices.find((item) => item.deliveryNoticeId === result.deliveryNoticeId);
  if (notice) {
    notice.deliveryStatus = result.fulfillmentStatus === 'FULLY_FULFILLED' || result.fulfillmentStatus === 'CONFIRMED'
      ? 'FULFILLED'
      : result.fulfillmentStatus === 'EXCEPTION'
        ? 'PARTIAL_FULFILLED'
        : 'PARTIAL_FULFILLED';
    notice.updateBy = result.updateBy;
    notice.updateTime = result.updateTime;
  }
  lines.forEach((line) => {
    const noticeLine = srmDeliveryNoticeLines.find((item) => item.deliveryNoticeLineId === line.deliveryNoticeLineId);
    if (noticeLine) {
      noticeLine.completedQty = round(Math.max(Number(noticeLine.completedQty || 0), Number(line.confirmedQty || 0)));
      noticeLine.updateBy = result.updateBy;
      noticeLine.updateTime = result.updateTime;
    }
    const poLine = srmPurchaseOrderLines.find((item) => item.purchaseOrderLineId === line.purchaseOrderLineId);
    if (poLine) {
      poLine.completedDeliveryQty = round(Math.min(Number(poLine.confirmedQty || 0), Math.max(Number(poLine.completedDeliveryQty || 0), Number(line.confirmedQty || 0))));
      poLine.updateBy = result.updateBy;
      poLine.updateTime = result.updateTime;
    }
  });
  const order = srmPurchaseOrders.find((item) => item.purchaseOrderId === result.purchaseOrderId);
  if (order) {
    const orderLines = srmPurchaseOrderLines.filter((line) => line.purchaseOrderId === order.purchaseOrderId);
    const allCompleted = orderLines.length && orderLines.every((line) => Number(line.completedDeliveryQty || 0) >= Number(line.confirmedQty || 0));
    const anyCompleted = orderLines.some((line) => Number(line.completedDeliveryQty || 0) > 0);
    order.poStatus = allCompleted ? 'DELIVERED' : anyCompleted ? 'PARTIAL_DELIVERED' : order.poStatus;
    order.updateBy = result.updateBy;
    order.updateTime = result.updateTime;
  }
}

function amountTotals(lines) {
  return lines.reduce((sum, line) => ({
    untaxed: round(sum.untaxed + Number(line.untaxedAmount || 0)),
    tax: round(sum.tax + Number(line.taxAmount || 0)),
    taxIncluded: round(sum.taxIncluded + Number(line.taxIncludedAmount || 0))
  }), { untaxed: 0, tax: 0, taxIncluded: 0 });
}

function canSeeBusinessRow(row, context) {
  if (!canSeeTenant(row.tenantId, context)) {
    return false;
  }
  return !isSupplierUser(context) || supplierIdsForContext(context).includes(row.supplierId);
}

function canSeeTenant(tenantId, context) {
  return context.platformSuperAdmin || !context.tenantId || tenantId === context.tenantId;
}

function normalizeContext(context = {}) {
  if (context.user) {
    return contextFromSession(context);
  }
  const user = users.find((item) => item.username === context.username || item.userId === context.userId);
  return {
    tenantId: context.tenantId || user?.tenantId || '',
    tenantCode: context.tenantCode || user?.tenantCode || '',
    username: context.username || user?.username || '',
    userId: context.userId || user?.userId || '',
    roleCodes: context.roleCodes || user?.roleCodes || [],
    platformSuperAdmin: Boolean(context.platformSuperAdmin || user?.roleCodes?.includes('SUPER_ADMIN')),
    supplierOnly: Boolean(context.supplierOnly || user?.roleCodes?.includes('SUPPLIER'))
  };
}

function isSupplierUser(context) {
  return Boolean(context.supplierOnly || context.roleCodes.includes('SUPPLIER'));
}

function normalizeSource(source) {
  const value = String(source || 'MANUAL').trim().toUpperCase();
  if (value === 'THIRD_PARTY' || value === 'THIRD-PARTY') {
    return 'THIRD_PARTY';
  }
  return fulfillmentSourceLabels[value] ? value : 'MANUAL';
}

function supplierUserForTenant(tenantId) {
  return users.find((item) => item.tenantId === tenantId && item.roleCodes.includes('SUPPLIER'))?.username || 'supplier';
}

function tenantCode(tenantId) {
  return tenantId === 'T10002' ? 'B' : 'A';
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function nowDate() {
  return new Date().toISOString().slice(0, 10);
}

function now() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function round(value) {
  return Number(Number(value || 0).toFixed(2));
}
