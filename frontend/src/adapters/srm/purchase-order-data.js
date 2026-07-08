import * as mock from '../../mock/srm/purchase-order-data.js';
import { detailResource, pageResource } from './runtime.js';

export const purchaseOrderStatusLabels = mock.purchaseOrderStatusLabels;
export const orderConfirmStatusLabels = mock.orderConfirmStatusLabels;
export const integrationStatusLabels = mock.integrationStatusLabels;

export function listPurchaseOrders(session, filters = {}) {
  return pageResource(session, 'srm.purchaseOrders', '/purchase-orders', filters, mock.listPurchaseOrders(session, filters));
}

export function getPurchaseOrderDetail(session, purchaseOrderId) {
  return detailResource(
    session,
    `/purchase-orders/${encodeURIComponent(purchaseOrderId)}`,
    mock.getPurchaseOrderDetail(session, purchaseOrderId),
    normalizePurchaseOrder
  );
}

export function listOrderConfirms(session, filters = {}) {
  return pageResource(session, 'srm.orderConfirms', '/order-confirms', filters, mock.listOrderConfirms(session, filters));
}

export function getOrderConfirmDetail(session, confirmId) {
  const rows = listOrderConfirms(session);
  return rows.find((item) => String(item.confirmId) === String(confirmId)) || mock.getOrderConfirmDetail(session, confirmId);
}

export function listOrderChangeRecords(session, purchaseOrderId = '') {
  if (purchaseOrderId) {
    return getPurchaseOrderDetail(session, purchaseOrderId)?.changeRecords || mock.listOrderChangeRecords(session, purchaseOrderId);
  }
  return mock.listOrderChangeRecords(session, purchaseOrderId);
}

export function getPurchaseOrderSource(session, purchaseOrderId) {
  return getPurchaseOrderDetail(session, purchaseOrderId)?.source || mock.getPurchaseOrderSource(session, purchaseOrderId);
}

export function listConfirmRecords(session, purchaseOrderId) {
  return getPurchaseOrderDetail(session, purchaseOrderId)?.confirmRecords || mock.listConfirmRecords(session, purchaseOrderId);
}

export function listPurchaseOrderIntegrationRecords(session, purchaseOrderId) {
  return getPurchaseOrderDetail(session, purchaseOrderId)?.events || mock.listPurchaseOrderIntegrationRecords(session, purchaseOrderId);
}

export function listPurchaseOrderEvents(session, purchaseOrderId) {
  return getPurchaseOrderDetail(session, purchaseOrderId)?.events || mock.listPurchaseOrderEvents(session, purchaseOrderId);
}

export const createPurchaseOrder = mock.createPurchaseOrder;
export const updatePurchaseOrder = mock.updatePurchaseOrder;
export const publishPurchaseOrder = mock.publishPurchaseOrder;
export const cancelPurchaseOrder = mock.cancelPurchaseOrder;
export const closePurchaseOrder = mock.closePurchaseOrder;
export const confirmPurchaseOrder = mock.confirmPurchaseOrder;
export const rejectPurchaseOrder = mock.rejectPurchaseOrder;
export const emitPurchaseOrderEvent = mock.emitPurchaseOrderEvent;

function normalizePurchaseOrder(detail) {
  return {
    ...detail,
    lines: detail?.lines || [],
    confirmRecords: detail?.confirmRecords || [],
    changeRecords: detail?.changeRecords || [],
    events: detail?.events || [],
    source: {
      sourceTypeName: sourceTypeName(detail?.sourceType),
      sourceInquiryNo: detail?.sourceInquiryId || '-',
      sourceQuotationId: detail?.sourceQuotationId || '-',
      sourcePriceCompareId: detail?.sourcePriceCompareId || '-',
      description: detail?.sourceType === 'PRICE_COMPARE' ? 'Real Backend price compare source' : 'Manual purchase order'
    }
  };
}

function sourceTypeName(type) {
  return type === 'PRICE_COMPARE' ? '价格对比生成' : '手工创建';
}
