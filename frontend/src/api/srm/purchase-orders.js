import { query, request } from './client.js';

export function listPurchaseOrders(params = {}, headers = {}) {
  return request(`/purchase-orders${query(params)}`, { headers });
}

export function getPurchaseOrder(purchaseOrderId, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}`, { headers });
}

export function createPurchaseOrder(payload, headers = {}) {
  return request('/purchase-orders', { method: 'POST', headers, body: payload });
}

export function updatePurchaseOrder(purchaseOrderId, payload, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}`, { method: 'PUT', headers, body: payload });
}

export function publishPurchaseOrder(purchaseOrderId, payload = {}, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/publish`, { method: 'POST', headers, body: payload });
}

export function cancelPurchaseOrder(purchaseOrderId, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/cancel`, { method: 'POST', headers });
}

export function closePurchaseOrder(purchaseOrderId, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/close`, { method: 'POST', headers });
}

export function getPurchaseOrderSource(purchaseOrderId, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/source`, { headers });
}

export function getPurchaseOrderIntegrationRecords(purchaseOrderId, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/integration-records`, { headers });
}

export function listOrderConfirms(params = {}, headers = {}) {
  return request(`/order-confirms${query(params)}`, { headers });
}

export function getOrderConfirm(confirmId, headers = {}) {
  return request(`/order-confirms/${encodeURIComponent(confirmId)}`, { headers });
}

export function confirmPurchaseOrder(purchaseOrderId, payload, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/confirm`, { method: 'POST', headers, body: payload });
}

export function rejectPurchaseOrder(purchaseOrderId, payload = {}, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/reject`, { method: 'POST', headers, body: payload });
}

export function getPurchaseOrderConfirmRecords(purchaseOrderId, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/confirm-records`, { headers });
}

export function emitPurchaseOrderEvent(purchaseOrderId, payload = {}, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/emit-event`, { method: 'POST', headers, body: payload });
}

export function getPurchaseOrderEvents(purchaseOrderId, headers = {}) {
  return request(`/purchase-orders/${encodeURIComponent(purchaseOrderId)}/events`, { headers });
}
