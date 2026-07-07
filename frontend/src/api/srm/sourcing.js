const apiBase = window.__SRM_API_BASE_URL__ || 'http://127.0.0.1:8080/api/srm';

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

async function request(path, options = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const payload = await response.json();
  if (!response.ok || payload.code) {
    throw new Error(payload.message || `HTTP ${response.status}`);
  }
  return payload.data;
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
