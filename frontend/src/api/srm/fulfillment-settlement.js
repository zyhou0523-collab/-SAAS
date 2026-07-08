const apiBase = window.__SRM_API_BASE_URL__ || 'http://127.0.0.1:8080/api/srm';

export function listFulfillmentResults(params = {}, options = {}) {
  return request('/fulfillment-results', { params, ...options });
}

export function getFulfillmentResult(id, options = {}) {
  return request(`/fulfillment-results/${encodeURIComponent(id)}`, options);
}

export function createFulfillmentResult(data, options = {}) {
  return request('/fulfillment-results', { method: 'POST', data, ...options });
}

export function mockExternalFulfillmentCallback(data, options = {}) {
  return request('/fulfillment-results/mock-external-callback', { method: 'POST', data, ...options });
}

export function externalFulfillmentCallback(data, options = {}) {
  return request('/fulfillment-results/external-callback', { method: 'POST', data, ...options });
}

export function listFulfillmentExceptions(params = {}, options = {}) {
  return request('/fulfillment-results/exceptions', { params, ...options });
}

export function listReconciliations(params = {}, options = {}) {
  return request('/reconciliations', { params, ...options });
}

export function getReconciliation(id, options = {}) {
  return request(`/reconciliations/${encodeURIComponent(id)}`, options);
}

export function createReconciliation(data, options = {}) {
  return request('/reconciliations', { method: 'POST', data, ...options });
}

export function submitReconciliation(id, data = {}, options = {}) {
  return request(`/reconciliations/${encodeURIComponent(id)}/submit`, { method: 'POST', data, ...options });
}

export function supplierConfirmReconciliation(id, data = {}, options = {}) {
  return request(`/reconciliations/${encodeURIComponent(id)}/supplier-confirm`, { method: 'POST', data, ...options });
}

export function rejectReconciliation(id, data = {}, options = {}) {
  return request(`/reconciliations/${encodeURIComponent(id)}/reject`, { method: 'POST', data, ...options });
}

export function closeReconciliation(id, data = {}, options = {}) {
  return request(`/reconciliations/${encodeURIComponent(id)}/close`, { method: 'POST', data, ...options });
}

export function listInvoices(params = {}, options = {}) {
  return request('/invoices', { params, ...options });
}

export function getInvoice(id, options = {}) {
  return request(`/invoices/${encodeURIComponent(id)}`, options);
}

export function createInvoice(data, options = {}) {
  return request('/invoices', { method: 'POST', data, ...options });
}

export function updateInvoice(id, data, options = {}) {
  return request(`/invoices/${encodeURIComponent(id)}`, { method: 'PUT', data, ...options });
}

export function voidInvoice(id, data = {}, options = {}) {
  return request(`/invoices/${encodeURIComponent(id)}/void`, { method: 'POST', data, ...options });
}

async function request(path, options = {}) {
  const url = new URL(`${apiBase}${path}`);
  Object.entries(options.params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: options.data ? JSON.stringify(options.data) : undefined
  });
  if (!response.ok) {
    throw new Error(`SRM fulfillment API failed: HTTP ${response.status}`);
  }
  return response.json();
}
