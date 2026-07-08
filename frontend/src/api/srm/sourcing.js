import { query, request } from './client.js';

export function listInquiries(params = {}, headers = {}) {
  return request(`/inquiries${query(params)}`, { headers });
}

export function getInquiry(inquiryId, headers = {}) {
  return request(`/inquiries/${encodeURIComponent(inquiryId)}`, { headers });
}

export function createInquiry(payload, headers = {}) {
  return request('/inquiries', { method: 'POST', headers, body: payload });
}

export function updateInquiry(inquiryId, payload, headers = {}) {
  return request(`/inquiries/${encodeURIComponent(inquiryId)}`, { method: 'PUT', headers, body: payload });
}

export function publishInquiry(inquiryId, headers = {}) {
  return request(`/inquiries/${encodeURIComponent(inquiryId)}/publish`, { method: 'POST', headers });
}

export function closeInquiry(inquiryId, headers = {}) {
  return request(`/inquiries/${encodeURIComponent(inquiryId)}/close`, { method: 'POST', headers });
}

export function cancelInquiry(inquiryId, headers = {}) {
  return request(`/inquiries/${encodeURIComponent(inquiryId)}/cancel`, { method: 'POST', headers });
}

export function listInquirySuppliers(inquiryId, headers = {}) {
  return request(`/inquiries/${encodeURIComponent(inquiryId)}/suppliers`, { headers });
}

export function listQuotations(params = {}, headers = {}) {
  return request(`/quotations${query(params)}`, { headers });
}

export function getQuotation(quotationId, headers = {}) {
  return request(`/quotations/${encodeURIComponent(quotationId)}`, { headers });
}

export function createQuotation(payload, headers = {}) {
  return request('/quotations', { method: 'POST', headers, body: payload });
}

export function updateQuotation(quotationId, payload, headers = {}) {
  return request(`/quotations/${encodeURIComponent(quotationId)}`, { method: 'PUT', headers, body: payload });
}

export function submitQuotation(quotationId, payload = {}, headers = {}) {
  return request(`/quotations/${encodeURIComponent(quotationId)}/submit`, { method: 'POST', headers, body: payload });
}

export function withdrawQuotation(quotationId, headers = {}) {
  return request(`/quotations/${encodeURIComponent(quotationId)}/withdraw`, { method: 'POST', headers });
}

export function getPriceCompare(inquiryId, headers = {}) {
  return request(`/price-compare/${encodeURIComponent(inquiryId)}`, { headers });
}

export function recommendPrice(inquiryId, payload, headers = {}) {
  return request(`/price-compare/${encodeURIComponent(inquiryId)}/recommend`, { method: 'POST', headers, body: payload });
}
