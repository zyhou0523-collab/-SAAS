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
