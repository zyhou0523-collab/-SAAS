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

export function previewWmsReceiptResult(data = {}, headers = {}) {
  return request('/srm-adapter/receipt-results/preview', { method: 'POST', data, headers });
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
