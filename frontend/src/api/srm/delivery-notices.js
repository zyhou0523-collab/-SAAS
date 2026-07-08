import { headersForSession } from '../../mock/foundation-data.js';

const apiBase = window.__SRM_API_BASE_URL__ || 'http://127.0.0.1:8080/api/srm';

export function listDeliveryNotices(session, params = {}) {
  return request(session, `/delivery-notices${query(params)}`);
}

export function getDeliveryNotice(session, id) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}`);
}

export function createDeliveryNotice(session, payload) {
  return request(session, '/delivery-notices', { method: 'POST', body: payload });
}

export function updateDeliveryNotice(session, id, payload) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}`, { method: 'PUT', body: payload });
}

export function submitDeliveryNotice(session, id, payload = {}) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}/submit`, { method: 'POST', body: payload });
}

export function cancelDeliveryNotice(session, id) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}/cancel`, { method: 'POST' });
}

export function closeDeliveryNotice(session, id) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}/close`, { method: 'POST' });
}

export function listDeliverablePurchaseOrders(session, params = {}) {
  return request(session, `/purchase-orders/deliverable${query(params)}`);
}

export function listDeliverablePurchaseOrderLines(session, purchaseOrderId) {
  return request(session, `/purchase-orders/${encodeURIComponent(purchaseOrderId)}/deliverable-lines`);
}

export function emitDeliveryNoticeEvent(session, id, payload = {}) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}/emit-event`, { method: 'POST', body: payload });
}

export function listDeliveryIntegrationRecords(session, id) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}/integration-records`);
}

export function retryDeliveryIntegration(session, id) {
  return request(session, `/delivery-notices/${encodeURIComponent(id)}/retry-integration`, { method: 'POST' });
}

async function request(session, path, options = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...headersForSession(session)
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  if (!response.ok) {
    throw new Error(`SRM delivery API failed: ${response.status}`);
  }
  return response.json();
}

function query(params) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });
  const text = search.toString();
  return text ? `?${text}` : '';
}
