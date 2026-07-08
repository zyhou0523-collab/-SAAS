import * as mock from '../../mock/srm/supplier-data.js';
import { detailResource, pageResource } from './runtime.js';

export const admissionStatusLabels = mock.admissionStatusLabels;
export const qualificationStatusLabels = mock.qualificationStatusLabels;
export const cooperationStatusLabels = mock.cooperationStatusLabels;

export function getSrmSuppliersForSession(session, filters = {}) {
  return pageResource(session, 'srm.suppliers', '/suppliers', filters, mock.getSrmSuppliersForSession(session, filters));
}

export function listSrmSuppliers(context, filters = {}) {
  return getSrmSuppliersForSession(context, filters);
}

export function getSrmSupplierDetailForSession(session, supplierId) {
  const fallback = mock.getSrmSupplierDetailForSession(session, supplierId);
  return detailResource(session, `/suppliers/${encodeURIComponent(supplierId)}`, fallback, normalizeSupplier);
}

export function getSrmSupplierDetail(context, supplierId) {
  return getSrmSupplierDetailForSession(context, supplierId);
}

export function listSupplierQualifications(context, supplierId) {
  return getSrmSupplierDetail(context, supplierId)?.qualifications || mock.listSupplierQualifications(context, supplierId);
}

export function listSupplierContacts(context, supplierId) {
  return getSrmSupplierDetail(context, supplierId)?.contacts || mock.listSupplierContacts(context, supplierId);
}

export function listSupplierUsers(context, supplierId) {
  return getSrmSupplierDetail(context, supplierId)?.users || mock.listSupplierUsers(context, supplierId);
}

export function listSupplierAdmissionRecords(context, supplierId) {
  return getSrmSupplierDetail(context, supplierId)?.admissionRecords || mock.listSupplierAdmissionRecords(context, supplierId);
}

export const saveSupplierProfile = mock.saveSupplierProfile;
export const submitAdmission = mock.submitAdmission;
export const approveAdmission = mock.approveAdmission;
export const rejectAdmission = mock.rejectAdmission;
export const enableSupplier = mock.enableSupplier;
export const disableSupplier = mock.disableSupplier;
export const addSupplierQualification = mock.addSupplierQualification;
export const addSupplierContact = mock.addSupplierContact;
export const bindSupplierUser = mock.bindSupplierUser;
export const contextFromSession = mock.contextFromSession;
export const supplierIdsForContext = mock.supplierIdsForContext;

function normalizeSupplier(detail) {
  return {
    ...detail,
    qualifications: detail?.qualifications || [],
    contacts: detail?.contacts || [],
    users: detail?.users || [],
    admissionRecords: detail?.admissionRecords || []
  };
}
