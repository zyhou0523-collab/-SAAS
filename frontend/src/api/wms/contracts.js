import { normalizePageResult, request } from './client.js';

export function getWmsDashboardSummary(headers = {}) {
  return request('/dashboard/summary', { headers });
}

export function getWmsModuleLicense(headers = {}) {
  return request('/module-license/current', { headers });
}

export function listWmsResource(resource, params = {}, headers = {}) {
  return request(`/${resource}`, { params, headers }).then((payload) => normalizePageResult(payload, params));
}

export function getWmsResourceDetail(resource, id, headers = {}) {
  return request(`/${resource}/${id}`, { headers });
}

export function listWmsReferenceOptions(referenceType, params = {}, headers = {}) {
  return request(`/reference/options/${referenceType}`, { params, headers });
}

export function listWmsStatusOptions(resource, headers = {}) {
  return request(`/reference/status/${resource}`, { headers });
}

export function previewSrmInboundDraft(data = {}, headers = {}) {
  return request('/srm-adapter/inbound-drafts/preview', { method: 'POST', data, headers });
}

export function previewCreateInboundDraftFromSrm(data = {}, headers = {}) {
  return request('/adapters/srm/delivery-notices/preview-create-inbound-draft', { method: 'POST', data, headers });
}

export function previewWmsReceiptResult(data = {}, headers = {}) {
  return request('/srm-adapter/receipt-results/preview', { method: 'POST', data, headers });
}

export function createWmsWarehouse(data = {}, headers = {}) {
  return request('/warehouses', { method: 'POST', data, headers });
}

export function updateWmsWarehouse(id, data = {}, headers = {}) {
  return request(`/warehouses/${id}`, { method: 'PUT', data, headers });
}

export function enableWmsWarehouse(id, headers = {}) {
  return request(`/warehouses/${id}/enable`, { method: 'POST', headers });
}

export function disableWmsWarehouse(id, headers = {}) {
  return request(`/warehouses/${id}/disable`, { method: 'POST', headers });
}

export function createWmsArea(data = {}, headers = {}) {
  return request('/areas', { method: 'POST', data, headers });
}

export function updateWmsArea(id, data = {}, headers = {}) {
  return request(`/areas/${id}`, { method: 'PUT', data, headers });
}

export function enableWmsArea(id, headers = {}) {
  return request(`/areas/${id}/enable`, { method: 'POST', headers });
}

export function disableWmsArea(id, headers = {}) {
  return request(`/areas/${id}/disable`, { method: 'POST', headers });
}

export function createWmsLocation(data = {}, headers = {}) {
  return request('/locations', { method: 'POST', data, headers });
}

export function updateWmsLocation(id, data = {}, headers = {}) {
  return request(`/locations/${id}`, { method: 'PUT', data, headers });
}

export function enableWmsLocation(id, headers = {}) {
  return request(`/locations/${id}/enable`, { method: 'POST', headers });
}

export function disableWmsLocation(id, headers = {}) {
  return request(`/locations/${id}/disable`, { method: 'POST', headers });
}

export function createWmsInboundDraft(data = {}, headers = {}) {
  return request('/inbound-orders/drafts', { method: 'POST', data, headers });
}

export function updateWmsInboundDraft(id, data = {}, headers = {}) {
  return request(`/inbound-orders/${id}/draft`, { method: 'PUT', data, headers });
}

export function submitWmsInboundDraft(id, headers = {}) {
  return request(`/inbound-orders/${id}/submit`, { method: 'POST', headers });
}

export function cancelWmsInboundDraft(id, headers = {}) {
  return request(`/inbound-orders/${id}/cancel`, { method: 'POST', headers });
}

export function closeWmsInboundContract(id, headers = {}) {
  return request(`/inbound-orders/${id}/close-contract`, { method: 'POST', headers });
}

export const wmsReadModelQueryFields = [
  'keyword',
  'status',
  'warehouseId',
  'warehouseCode',
  'areaId',
  'locationId',
  'materialCode',
  'supplierCode',
  'customerCode',
  'dateFrom',
  'dateTo',
  'pageNum',
  'pageSize'
];

export const wmsBaseDataCommandResources = [
  'warehouses',
  'areas',
  'locations'
];

export const wmsInboundDraftActions = [
  'createDraft',
  'updateDraft',
  'submit',
  'cancel',
  'closeContract',
  'previewCreateFromSrm'
];

export const wmsReadModelResources = [
  'warehouses',
  'areas',
  'locations',
  'inventories',
  'inventory-transactions',
  'sns',
  'inbound-orders',
  'outbound-orders'
];
