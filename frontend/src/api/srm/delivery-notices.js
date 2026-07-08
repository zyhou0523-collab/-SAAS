import { headersForSession } from '../../mock/foundation-data.js?v=5613c';
import { query, request as srmRequest } from './client.js';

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
  return srmRequest(path, {
    method: options.method,
    headers: headersForSession(session),
    body: options.body
  });
}
