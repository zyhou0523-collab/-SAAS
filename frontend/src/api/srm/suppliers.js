const apiBase = window.__SRM_API_BASE_URL__ || 'http://127.0.0.1:8080/api/srm';

async function request(path, options = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });
  if (!response.ok) {
    throw new Error(`SRM supplier API failed: ${response.status}`);
  }
  return response.json();
}

export function listSuppliers(params = {}) {
  const query = new URLSearchParams(params).toString();
  return request(`/suppliers${query ? `?${query}` : ''}`);
}

export function getSupplier(supplierId) {
  return request(`/suppliers/${supplierId}`);
}

export function createSupplierProfile(payload) {
  return request('/suppliers', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateSupplierProfile(supplierId, payload) {
  return request(`/suppliers/${supplierId}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function submitSupplierAdmission(supplierId) {
  return request(`/suppliers/${supplierId}/submit-admission`, { method: 'POST' });
}

export function approveSupplierAdmission(supplierId, payload = {}) {
  return request(`/suppliers/${supplierId}/approve`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function rejectSupplierAdmission(supplierId, payload = {}) {
  return request(`/suppliers/${supplierId}/reject`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function enableSupplier(supplierId) {
  return request(`/suppliers/${supplierId}/enable`, { method: 'POST' });
}

export function disableSupplier(supplierId) {
  return request(`/suppliers/${supplierId}/disable`, { method: 'POST' });
}

export function listSupplierQualifications(supplierId) {
  return request(`/suppliers/${supplierId}/qualifications`);
}

export function createSupplierQualification(supplierId, payload) {
  return request(`/suppliers/${supplierId}/qualifications`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function listSupplierContacts(supplierId) {
  return request(`/suppliers/${supplierId}/contacts`);
}

export function createSupplierContact(supplierId, payload) {
  return request(`/suppliers/${supplierId}/contacts`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function listSupplierUsers(supplierId) {
  return request(`/suppliers/${supplierId}/users`);
}

export function bindSupplierUser(supplierId, payload) {
  return request(`/suppliers/${supplierId}/bind-user`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}
