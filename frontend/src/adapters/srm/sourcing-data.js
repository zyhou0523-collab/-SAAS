import * as mock from '../../mock/srm/sourcing-data.js';
import { detailResource, pageResource } from './runtime.js';

export const inquiryStatusLabels = mock.inquiryStatusLabels;
export const quotationStatusLabels = mock.quotationStatusLabels;

export function listInquiries(session, filters = {}) {
  return pageResource(session, 'srm.inquiries', '/inquiries', filters, mock.listInquiries(session, filters));
}

export function getInquiryDetail(session, inquiryId) {
  return detailResource(
    session,
    `/inquiries/${encodeURIComponent(inquiryId)}`,
    mock.getInquiryDetail(session, inquiryId),
    normalizeInquiry
  );
}

export function listQuotations(session, filters = {}) {
  return pageResource(session, 'srm.quotations', '/quotations', filters, mock.listQuotations(session, filters));
}

export function getQuotationDetail(session, quotationId) {
  return detailResource(
    session,
    `/quotations/${encodeURIComponent(quotationId)}`,
    mock.getQuotationDetail(session, quotationId),
    normalizeQuotation
  );
}

export function getPriceCompare(session, inquiryId) {
  return detailResource(
    session,
    `/price-compare/${encodeURIComponent(inquiryId)}`,
    mock.getPriceCompare(session, inquiryId),
    normalizePriceCompare
  );
}

export const createInquiry = mock.createInquiry;
export const updateInquiry = mock.updateInquiry;
export const publishInquiry = mock.publishInquiry;
export const closeInquiry = mock.closeInquiry;
export const cancelInquiry = mock.cancelInquiry;
export const listInquirySuppliers = mock.listInquirySuppliers;
export const saveQuotation = mock.saveQuotation;
export const submitQuotation = mock.submitQuotation;
export const withdrawQuotation = mock.withdrawQuotation;
export const recommendPrice = mock.recommendPrice;

function normalizeInquiry(detail) {
  return {
    ...detail,
    lines: detail?.lines || [],
    suppliers: detail?.suppliers || []
  };
}

function normalizeQuotation(detail) {
  return {
    ...detail,
    lines: detail?.lines || []
  };
}

function normalizePriceCompare(compare) {
  if (!compare) {
    return null;
  }
  const inquiry = {
    inquiryId: compare.inquiryId,
    inquiryNo: compare.inquiryNo,
    inquiryTitle: compare.inquiryTitle
  };
  const lines = compare.inquiryLines || [];
  const suppliers = uniqueSuppliers(compare.quotations || []);
  const recommendations = (compare.recommendations || []).map((item) => ({
    ...item,
    recommendedSupplierId: item.recommendedSupplierId || item.supplierId
  }));
  const matrix = lines.map((line) => ({
    ...line,
    quotes: suppliers.map((supplier) => {
      const recommendation = recommendations.find((item) =>
        String(item.inquiryLineId) === String(line.inquiryLineId)
        && String(item.recommendedSupplierId) === String(supplier.supplierId)
      );
      return {
        supplierId: supplier.supplierId,
        supplierName: supplier.supplierName,
        quotationStatus: recommendation ? 'RECOMMENDED' : 'SUBMITTED',
        unitPrice: recommendation?.recommendedPrice ?? null,
        taxIncludedAmount: recommendation?.recommendedTaxIncludedPrice ?? null,
        deliveryDate: '-'
      };
    })
  }));
  return {
    inquiry,
    lines,
    suppliers,
    matrix,
    recommendations
  };
}

function uniqueSuppliers(quotations) {
  const items = new Map();
  quotations.forEach((item) => {
    if (item.supplierId && !items.has(item.supplierId)) {
      items.set(item.supplierId, {
        supplierId: item.supplierId,
        supplierCode: item.supplierCode,
        supplierName: item.supplierName
      });
    }
  });
  return [...items.values()];
}
