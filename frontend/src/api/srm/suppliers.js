import { query, request } from './client.js';

export function listSuppliers(params = {}) {
  return request(`/suppliers${query(params)}`);
}

export function getSupplier(supplierId) {
  return request(`/suppliers/${supplierId}`);
}

export function createSupplierProfile(payload) {
  return request('/suppliers', {
    method: 'POST',
    body: payload
  });
}

export function updateSupplierProfile(supplierId, payload) {
  return request(`/suppliers/${supplierId}`, {
    method: 'PUT',
    body: payload
  });
}

export function submitSupplierAdmission(supplierId) {
  return request(`/suppliers/${supplierId}/submit-admission`, { method: 'POST' });
}

export function approveSupplierAdmission(supplierId, payload = {}) {
  return request(`/suppliers/${supplierId}/approve`, {
    method: 'POST',
    body: payload
  });
}

export function rejectSupplierAdmission(supplierId, payload = {}) {
  return request(`/suppliers/${supplierId}/reject`, {
    method: 'POST',
    body: payload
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
    body: payload
  });
}

export function listSupplierContacts(supplierId) {
  return request(`/suppliers/${supplierId}/contacts`);
}

export function createSupplierContact(supplierId, payload) {
  return request(`/suppliers/${supplierId}/contacts`, {
    method: 'POST',
    body: payload
  });
}

export function listSupplierUsers(supplierId) {
  return request(`/suppliers/${supplierId}/users`);
}

export function bindSupplierUser(supplierId, payload) {
  return request(`/suppliers/${supplierId}/bind-user`, {
    method: 'POST',
    body: payload
  });
}
