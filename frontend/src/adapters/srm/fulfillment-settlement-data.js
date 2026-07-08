import * as mock from '../../mock/srm/fulfillment-settlement-data.js';
import { detailResource, pageResource } from './runtime.js';

export const fulfillmentStatusLabels = mock.fulfillmentStatusLabels;
export const fulfillmentSourceLabels = mock.fulfillmentSourceLabels;
export const reconciliationStatusLabels = mock.reconciliationStatusLabels;
export const invoiceStatusLabels = mock.invoiceStatusLabels;

export function listFulfillmentResults(session, filters = {}) {
  return pageResource(session, 'srm.fulfillmentResults', '/fulfillment-results', filters, mock.listFulfillmentResults(session, filters));
}

export function getFulfillmentResultDetail(session, id) {
  return detailResource(session, `/fulfillment-results/${encodeURIComponent(id)}`, mock.getFulfillmentResultDetail(session, id), withLines);
}

export function listFulfillmentExceptions(session, filters = {}) {
  return pageResource(session, 'srm.fulfillmentExceptions', '/fulfillment-results', { ...filters, fulfillmentStatus: 'EXCEPTION' }, mock.listFulfillmentExceptions(session, filters));
}

export function listReconciliations(session, filters = {}) {
  return pageResource(session, 'srm.reconciliations', '/reconciliations', filters, mock.listReconciliations(session, filters));
}

export function getReconciliationDetail(session, id) {
  return detailResource(session, `/reconciliations/${encodeURIComponent(id)}`, mock.getReconciliationDetail(session, id), withLines);
}

export function listInvoices(session, filters = {}) {
  return pageResource(session, 'srm.invoices', '/invoices', filters, mock.listInvoices(session, filters));
}

export function getInvoiceDetail(session, id) {
  return detailResource(session, `/invoices/${encodeURIComponent(id)}`, mock.getInvoiceDetail(session, id), (detail) => ({
    ...detail,
    reconciliation: detail?.reconciliation || null
  }));
}

export const createFulfillmentResult = mock.createFulfillmentResult;
export const mockExternalFulfillmentCallback = mock.mockExternalFulfillmentCallback;
export const externalFulfillmentCallback = mock.externalFulfillmentCallback;
export const createReconciliation = mock.createReconciliation;
export const submitReconciliation = mock.submitReconciliation;
export const supplierConfirmReconciliation = mock.supplierConfirmReconciliation;
export const rejectReconciliation = mock.rejectReconciliation;
export const closeReconciliation = mock.closeReconciliation;
export const createInvoice = mock.createInvoice;
export const updateInvoice = mock.updateInvoice;
export const voidInvoice = mock.voidInvoice;

function withLines(detail) {
  return {
    ...detail,
    lines: detail?.lines || []
  };
}
