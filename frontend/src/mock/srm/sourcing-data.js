import {
  isSuperAdmin,
  mdmMaterials,
  mdmPlants,
  mdmUnits,
  mdmWarehouses,
  users
} from '../foundation-data.js';
import {
  contextFromSession,
  listSrmSuppliers,
  supplierIdsForContext
} from './supplier-data.js';

export const inquiryStatusLabels = {
  DRAFT: '草稿',
  PUBLISHED: '已发布',
  QUOTING: '报价中',
  DEADLINE: '已截止',
  PRICED: '已核价',
  CLOSED: '已关闭',
  CANCELLED: '已取消'
};

export const quotationStatusLabels = {
  DRAFT: '草稿',
  SUBMITTED: '已提交',
  WITHDRAWN: '已撤回',
  ACCEPTED: '已采纳',
  NOT_ACCEPTED: '未采纳',
  EXPIRED: '已过期'
};

const tenantConfigs = [
  {
    tenantId: 'T10001',
    code: 'A',
    owner: 'alpha_buyer',
    manager: 'alpha_manager',
    materialIds: ['113001', '113002'],
    plantId: '114001',
    warehouseId: '115001',
    supplierIds: ['111001', '111002', '111004']
  },
  {
    tenantId: 'T10002',
    code: 'B',
    owner: 'beta_buyer',
    manager: 'beta_manager',
    materialIds: ['123001', '123002'],
    plantId: '124001',
    warehouseId: '125001',
    supplierIds: ['121001', '121002', '121003']
  }
];

const inquiryScenarios = [
  { seq: '001', title: '储能核心物料季度询价', status: 'DRAFT', deadline: '2026-07-18', amountSeed: 102 },
  { seq: '002', title: '电控与线束补货询价', status: 'PUBLISHED', deadline: '2026-07-20', amountSeed: 116 },
  { seq: '003', title: '华东仓配紧急询价', status: 'QUOTING', deadline: '2026-07-22', amountSeed: 128 },
  { seq: '004', title: '新项目样件寻源询价', status: 'PRICED', deadline: '2026-07-25', amountSeed: 141 },
  { seq: '005', title: '月度替代料闭环询价', status: 'CLOSED', deadline: '2026-07-28', amountSeed: 155 }
];

export const srmInquiries = tenantConfigs.flatMap((tenant) => inquiryScenarios.map((scenario) => {
  const plant = mdmPlants.find((item) => item.plantId === tenant.plantId) || {};
  const warehouse = mdmWarehouses.find((item) => item.warehouseId === tenant.warehouseId) || {};
  return {
    inquiryId: `IQ-${tenant.tenantId}-${scenario.seq}`,
    tenantId: tenant.tenantId,
    inquiryNo: `RFQ-${tenant.code}-202607-${scenario.seq}`,
    inquiryTitle: scenario.title,
    inquiryStatus: scenario.status,
    quoteDeadline: scenario.deadline,
    currency: 'CNY',
    targetPlantId: tenant.plantId,
    targetPlantCode: plant.plantCode || '',
    targetPlantName: plant.plantName || '',
    targetWarehouseId: tenant.warehouseId,
    targetWarehouseCode: warehouse.warehouseCode || '',
    targetWarehouseName: warehouse.warehouseName || '',
    sourceDocumentNo: '',
    poGenerationStatus: scenario.status === 'PRICED' ? 'READY' : 'NONE',
    owner: tenant.owner,
    createBy: tenant.owner,
    createTime: '2026-07-07 09:00:00',
    updateBy: tenant.owner,
    updateTime: '2026-07-07 10:00:00',
    delFlag: '0',
    remark: 'Preview Mode sourcing demo'
  };
}));

export const srmInquiryLines = srmInquiries.flatMap((inquiry) => {
  const tenant = tenantConfigs.find((item) => item.tenantId === inquiry.tenantId);
  return tenant.materialIds.map((materialId, index) => {
    const material = mdmMaterials.find((item) => item.materialId === materialId) || {};
    const unit = mdmUnits.find((item) => item.tenantId === inquiry.tenantId && item.unitCode === (material.unitCode || 'PCS')) || {};
    const baseQty = index === 0 ? 120 : 80;
    return {
      inquiryLineId: `${inquiry.inquiryId}-L${index + 1}`,
      tenantId: inquiry.tenantId,
      inquiryId: inquiry.inquiryId,
      lineNo: (index + 1) * 10,
      materialId,
      materialCode: material.materialCode || materialId,
      materialName: material.materialName || materialId,
      unitId: unit.unitId || '',
      unitCode: material.unitCode || unit.unitCode || 'PCS',
      inquiryQty: baseQty + Number(inquiry.inquiryNo.slice(-3)) * 3,
      demandDate: index === 0 ? '2026-08-15' : '2026-08-25',
      targetPlantId: inquiry.targetPlantId,
      targetPlantCode: inquiry.targetPlantCode,
      targetWarehouseId: inquiry.targetWarehouseId,
      targetWarehouseCode: inquiry.targetWarehouseCode,
      targetPrice: index === 0 ? 980 : 420,
      remark: index === 0 ? '主料' : '配套物料'
    };
  });
});

export const srmInquirySuppliers = srmInquiries.flatMap((inquiry) => {
  const tenant = tenantConfigs.find((item) => item.tenantId === inquiry.tenantId);
  return tenant.supplierIds.map((supplierId) => ({
    inquirySupplierId: `${inquiry.inquiryId}-${supplierId}`,
    tenantId: inquiry.tenantId,
    inquiryId: inquiry.inquiryId,
    supplierId,
    invitationStatus: inquiry.inquiryStatus === 'DRAFT' ? 'SELECTED' : 'INVITED',
    quoteStatus: initialQuoteStatus(inquiry.inquiryStatus, supplierId),
    inviteTime: inquiry.inquiryStatus === 'DRAFT' ? '' : '2026-07-07 10:30:00',
    quoteDeadline: inquiry.quoteDeadline,
    createBy: inquiry.owner,
    createTime: inquiry.createTime,
    updateBy: inquiry.owner,
    updateTime: inquiry.updateTime,
    delFlag: '0',
    remark: ''
  }));
});

export const srmQuotations = srmInquirySuppliers
  .filter((item) => item.invitationStatus === 'INVITED')
  .map((item, index) => {
    const inquiry = srmInquiries.find((row) => row.inquiryId === item.inquiryId);
    const supplier = supplierById(item.supplierId, item.tenantId);
    const status = quotationStatusForInquiry(inquiry.inquiryStatus, index);
    return {
      quotationId: `QT-${item.inquiryId}-${item.supplierId}`,
      tenantId: item.tenantId,
      quotationNo: `QT-${inquiry.inquiryNo.replace('RFQ-', '')}-${String(index + 1).padStart(2, '0')}`,
      inquiryId: item.inquiryId,
      inquiryNo: inquiry.inquiryNo,
      supplierId: item.supplierId,
      supplierCode: supplier.supplierCode,
      supplierName: supplier.supplierName,
      quotationStatus: status,
      currency: inquiry.currency,
      taxRate: 0.13,
      totalUntaxedAmount: 0,
      totalTaxAmount: 0,
      totalTaxIncludedAmount: 0,
      submitTime: ['SUBMITTED', 'ACCEPTED', 'NOT_ACCEPTED'].includes(status) ? '2026-07-08 14:30:00' : '',
      acceptedFlag: status === 'ACCEPTED',
      createBy: supplier.username || 'supplier',
      createTime: '2026-07-08 09:00:00',
      updateBy: supplier.username || 'supplier',
      updateTime: '2026-07-08 14:30:00',
      delFlag: '0',
      remark: ''
    };
  });

export const srmQuotationLines = srmQuotations.flatMap((quotation, quotationIndex) => {
  const inquiryLines = srmInquiryLines.filter((line) => line.inquiryId === quotation.inquiryId);
  return inquiryLines.map((line, lineIndex) => {
    const unitPrice = Number((line.targetPrice * (0.92 + ((quotationIndex + lineIndex) % 5) * 0.035)).toFixed(2));
    const quoteQty = line.inquiryQty;
    const untaxedAmount = Number((quoteQty * unitPrice).toFixed(2));
    const taxAmount = Number((untaxedAmount * quotation.taxRate).toFixed(2));
    return {
      quotationLineId: `${quotation.quotationId}-L${lineIndex + 1}`,
      tenantId: quotation.tenantId,
      quotationId: quotation.quotationId,
      inquiryId: quotation.inquiryId,
      inquiryLineId: line.inquiryLineId,
      materialId: line.materialId,
      materialCode: line.materialCode,
      materialName: line.materialName,
      quoteQty,
      unitCode: line.unitCode,
      unitPrice,
      taxRate: quotation.taxRate,
      untaxedAmount,
      taxAmount,
      taxIncludedAmount: Number((untaxedAmount + taxAmount).toFixed(2)),
      deliveryDate: lineIndex === 0 ? '2026-08-12' : '2026-08-20',
      currency: quotation.currency,
      quoteRemark: quotation.quotationStatus === 'DRAFT' ? '待供应商确认' : '含税含运费'
    };
  });
});

export const srmPriceCompare = srmInquiries
  .filter((inquiry) => inquiry.inquiryStatus === 'PRICED')
  .flatMap((inquiry) => srmInquiryLines
    .filter((line) => line.inquiryId === inquiry.inquiryId)
    .map((line) => {
      const best = bestQuoteLine(inquiry.inquiryId, line.inquiryLineId);
      return {
        compareId: `PC-${line.inquiryLineId}`,
        tenantId: inquiry.tenantId,
        inquiryId: inquiry.inquiryId,
        inquiryLineId: line.inquiryLineId,
        recommendedSupplierId: best?.supplierId || '',
        recommendedQuotationId: best?.quotationId || '',
        recommendedQuotationLineId: best?.quotationLineId || '',
        recommendedPrice: best?.unitPrice || 0,
        recommendedTaxIncludedPrice: best?.taxIncludedAmount || 0,
        currency: inquiry.currency,
        recommendBy: inquiry.owner,
        recommendTime: '2026-07-09 16:00:00',
        recommendRemark: '系统预览推荐最低有效报价',
        compareStatus: 'RECOMMENDED',
        poSourceFlag: '0',
        createBy: inquiry.owner,
        createTime: '2026-07-09 16:00:00',
        updateBy: inquiry.owner,
        updateTime: '2026-07-09 16:00:00',
        delFlag: '0',
        remark: ''
      };
    }));

recalculateQuotationTotals();

export function listInquiries(context, filters = {}) {
  const normalized = normalizeContext(context);
  const visibleIds = visibleInquiryIds(normalized);
  const keyword = String(filters.keyword || '').trim().toLowerCase();
  const status = String(filters.status || filters.inquiryStatus || '').trim();

  return srmInquiries
    .filter((item) => canSeeTenant(item.tenantId, normalized))
    .filter((item) => !isSupplierUser(normalized) || visibleIds.includes(item.inquiryId))
    .filter((item) => !status || item.inquiryStatus === status)
    .filter((item) => !keyword || [item.inquiryNo, item.inquiryTitle, item.owner].some((value) => String(value || '').toLowerCase().includes(keyword)))
    .map(enrichInquiry);
}

export function getInquiryDetail(context, inquiryId) {
  const normalized = normalizeContext(context);
  const inquiry = srmInquiries.find((item) => item.inquiryId === inquiryId);
  if (!inquiry || !canSeeInquiry(inquiry, normalized)) {
    return null;
  }
  return enrichInquiry(inquiry, true);
}

export function createInquiry(context, payload = {}) {
  const normalized = normalizeContext(context);
  const tenantId = normalized.tenantId || payload.tenantId || 'T10001';
  const tenant = tenantConfigs.find((item) => item.tenantId === tenantId) || tenantConfigs[0];
  const next = srmInquiries.filter((item) => item.tenantId === tenant.tenantId).length + 1;
  const inquiryId = `IQ-${tenant.tenantId}-N${Date.now()}`;
  const inquiry = {
    inquiryId,
    tenantId: tenant.tenantId,
    inquiryNo: payload.inquiryNo || `RFQ-${tenant.code}-PREVIEW-${String(next).padStart(3, '0')}`,
    inquiryTitle: payload.inquiryTitle || 'Preview 新建询价单',
    inquiryStatus: 'DRAFT',
    quoteDeadline: payload.quoteDeadline || '2026-08-10',
    currency: payload.currency || 'CNY',
    targetPlantId: tenant.plantId,
    targetPlantCode: mdmPlants.find((item) => item.plantId === tenant.plantId)?.plantCode || '',
    targetPlantName: mdmPlants.find((item) => item.plantId === tenant.plantId)?.plantName || '',
    targetWarehouseId: tenant.warehouseId,
    targetWarehouseCode: mdmWarehouses.find((item) => item.warehouseId === tenant.warehouseId)?.warehouseCode || '',
    targetWarehouseName: mdmWarehouses.find((item) => item.warehouseId === tenant.warehouseId)?.warehouseName || '',
    sourceDocumentNo: '',
    poGenerationStatus: 'NONE',
    owner: normalized.username || tenant.owner,
    createBy: normalized.username || tenant.owner,
    createTime: now(),
    updateBy: normalized.username || tenant.owner,
    updateTime: now(),
    delFlag: '0',
    remark: payload.remark || 'Preview Mode 创建'
  };
  srmInquiries.unshift(inquiry);

  tenant.materialIds.slice(0, 2).forEach((materialId, index) => addInquiryLine(inquiry, materialId, index));
  selectableSuppliers(normalized, tenant.tenantId).slice(0, 3).forEach((supplier) => {
    srmInquirySuppliers.push({
      inquirySupplierId: `${inquiryId}-${supplier.supplierId}`,
      tenantId: tenant.tenantId,
      inquiryId,
      supplierId: supplier.supplierId,
      invitationStatus: 'SELECTED',
      quoteStatus: 'NOT_STARTED',
      inviteTime: '',
      quoteDeadline: inquiry.quoteDeadline,
      createBy: inquiry.createBy,
      createTime: inquiry.createTime,
      updateBy: inquiry.updateBy,
      updateTime: inquiry.updateTime,
      delFlag: '0',
      remark: ''
    });
  });
  return getInquiryDetail(normalized, inquiryId);
}

export function updateInquiry(context, inquiryId, payload = {}) {
  const inquiry = findMutableInquiry(context, inquiryId);
  Object.assign(inquiry, {
    inquiryTitle: payload.inquiryTitle || inquiry.inquiryTitle,
    quoteDeadline: payload.quoteDeadline || inquiry.quoteDeadline,
    updateBy: normalizeContext(context).username || inquiry.updateBy,
    updateTime: now(),
    remark: payload.remark || inquiry.remark
  });
  return getInquiryDetail(context, inquiryId);
}

export function publishInquiry(context, inquiryId) {
  const inquiry = findMutableInquiry(context, inquiryId);
  inquiry.inquiryStatus = 'QUOTING';
  inquiry.updateBy = normalizeContext(context).username || inquiry.updateBy;
  inquiry.updateTime = now();
  srmInquirySuppliers
    .filter((item) => item.inquiryId === inquiryId)
    .forEach((item) => {
      item.invitationStatus = 'INVITED';
      item.quoteStatus = 'WAITING_QUOTE';
      item.inviteTime = now();
      item.updateTime = now();
    });
  return getInquiryDetail(context, inquiryId);
}

export function closeInquiry(context, inquiryId) {
  const inquiry = findMutableInquiry(context, inquiryId);
  inquiry.inquiryStatus = 'CLOSED';
  inquiry.updateBy = normalizeContext(context).username || inquiry.updateBy;
  inquiry.updateTime = now();
  return getInquiryDetail(context, inquiryId);
}

export function cancelInquiry(context, inquiryId) {
  const inquiry = findMutableInquiry(context, inquiryId);
  inquiry.inquiryStatus = 'CANCELLED';
  inquiry.updateBy = normalizeContext(context).username || inquiry.updateBy;
  inquiry.updateTime = now();
  return getInquiryDetail(context, inquiryId);
}

export function listInquirySuppliers(context, inquiryId) {
  const detail = getInquiryDetail(context, inquiryId);
  return detail ? detail.suppliers : [];
}

export function listQuotations(context, filters = {}) {
  const normalized = normalizeContext(context);
  const visibleIds = visibleInquiryIds(normalized);
  const supplierIds = supplierIdsForContext(normalized);
  const status = String(filters.status || filters.quotationStatus || '').trim();
  const inquiryId = String(filters.inquiryId || '').trim();

  return srmQuotations
    .filter((item) => canSeeTenant(item.tenantId, normalized))
    .filter((item) => !isSupplierUser(normalized) || supplierIds.includes(item.supplierId))
    .filter((item) => !isSupplierUser(normalized) || visibleIds.includes(item.inquiryId))
    .filter((item) => !inquiryId || item.inquiryId === inquiryId)
    .filter((item) => !status || item.quotationStatus === status)
    .map(enrichQuotation);
}

export function getQuotationDetail(context, quotationId) {
  const normalized = normalizeContext(context);
  const quotation = srmQuotations.find((item) => item.quotationId === quotationId);
  if (!quotation || !canSeeQuotation(quotation, normalized)) {
    return null;
  }
  return enrichQuotation(quotation, true);
}

export function saveQuotation(context, payload = {}, quotationId = '') {
  const normalized = normalizeContext(context);
  if (quotationId) {
    const quotation = findMutableQuotation(normalized, quotationId);
    quotation.remark = payload.remark || quotation.remark;
    quotation.updateBy = normalized.username || quotation.updateBy;
    quotation.updateTime = now();
    return getQuotationDetail(normalized, quotationId);
  }

  const inquiryId = payload.inquiryId;
  const supplierId = payload.supplierId || supplierIdsForContext(normalized)[0];
  const inquiry = srmInquiries.find((item) => item.inquiryId === inquiryId);
  if (!inquiry || !canSeeInquiry(inquiry, normalized) || !canQuoteSupplier(normalized, inquiryId, supplierId)) {
    throw Object.assign(new Error('Inquiry or supplier is not visible'), { status: 403 });
  }
  const quotation = createQuotationFromInquiry(inquiry, supplierId, normalized.username || 'supplier');
  return enrichQuotation(quotation, true);
}

export function submitQuotation(context, quotationId, payload = {}) {
  const normalized = normalizeContext(context);
  const quotation = findMutableQuotation(normalized, quotationId);
  quotation.quotationStatus = 'SUBMITTED';
  quotation.submitTime = now();
  quotation.updateBy = normalized.username || quotation.updateBy;
  quotation.updateTime = now();
  srmQuotationLines
    .filter((line) => line.quotationId === quotationId)
    .forEach((line) => {
      if (payload.unitPrice) {
        line.unitPrice = Number(payload.unitPrice);
        line.untaxedAmount = Number((line.quoteQty * line.unitPrice).toFixed(2));
        line.taxAmount = Number((line.untaxedAmount * line.taxRate).toFixed(2));
        line.taxIncludedAmount = Number((line.untaxedAmount + line.taxAmount).toFixed(2));
      }
      line.quoteRemark = payload.quoteRemark || 'Preview 供应商提交报价';
    });
  updateInquirySupplierQuoteStatus(quotation.inquiryId, quotation.supplierId, 'QUOTED');
  recalculateQuotationTotals();
  return getQuotationDetail(normalized, quotationId);
}

export function withdrawQuotation(context, quotationId) {
  const normalized = normalizeContext(context);
  const quotation = findMutableQuotation(normalized, quotationId);
  quotation.quotationStatus = 'WITHDRAWN';
  quotation.updateBy = normalized.username || quotation.updateBy;
  quotation.updateTime = now();
  updateInquirySupplierQuoteStatus(quotation.inquiryId, quotation.supplierId, 'WITHDRAWN');
  return getQuotationDetail(normalized, quotationId);
}

export function getPriceCompare(context, inquiryId) {
  const normalized = normalizeContext(context);
  if (isSupplierUser(normalized)) {
    throw Object.assign(new Error('Supplier user cannot access price comparison'), { status: 403 });
  }
  const inquiry = getInquiryDetail(normalized, inquiryId);
  if (!inquiry) {
    return null;
  }
  const quotationRows = listQuotations(normalized, { inquiryId });
  const recommendations = srmPriceCompare.filter((item) => item.inquiryId === inquiryId);
  return {
    inquiry,
    lines: inquiry.lines,
    suppliers: inquiry.suppliers,
    quotations: quotationRows,
    recommendations,
    matrix: inquiry.lines.map((line) => ({
      ...line,
      quotes: quotationRows.map((quotation) => {
        const quoteLine = quotation.lines.find((item) => item.inquiryLineId === line.inquiryLineId);
        return {
          supplierId: quotation.supplierId,
          supplierName: quotation.supplierName,
          quotationId: quotation.quotationId,
          quotationStatus: quotation.quotationStatus,
          unitPrice: quoteLine?.unitPrice || null,
          taxIncludedAmount: quoteLine?.taxIncludedAmount || null,
          deliveryDate: quoteLine?.deliveryDate || ''
        };
      })
    }))
  };
}

export function recommendPrice(context, inquiryId, payload = {}) {
  const normalized = normalizeContext(context);
  if (isSupplierUser(normalized)) {
    throw Object.assign(new Error('Supplier user cannot recommend price'), { status: 403 });
  }
  const compare = getPriceCompare(normalized, inquiryId);
  if (!compare) {
    throw Object.assign(new Error('Inquiry not found'), { status: 404 });
  }
  const line = compare.lines.find((item) => item.inquiryLineId === payload.inquiryLineId) || compare.lines[0];
  const quote = bestQuoteLine(inquiryId, line.inquiryLineId, payload.supplierId);
  if (!quote) {
    throw Object.assign(new Error('No quotation line can be recommended'), { status: 400 });
  }
  const existing = srmPriceCompare.find((item) => item.inquiryId === inquiryId && item.inquiryLineId === line.inquiryLineId);
  const row = {
    compareId: existing?.compareId || `PC-${line.inquiryLineId}-${Date.now()}`,
    tenantId: compare.inquiry.tenantId,
    inquiryId,
    inquiryLineId: line.inquiryLineId,
    recommendedSupplierId: quote.supplierId,
    recommendedQuotationId: quote.quotationId,
    recommendedQuotationLineId: quote.quotationLineId,
    recommendedPrice: quote.unitPrice,
    recommendedTaxIncludedPrice: quote.taxIncludedAmount,
    currency: quote.currency,
    recommendBy: normalized.username || compare.inquiry.owner,
    recommendTime: now(),
    recommendRemark: payload.recommendRemark || 'Preview 推荐最低报价供应商',
    compareStatus: 'RECOMMENDED',
    poSourceFlag: '0',
    createBy: normalized.username || compare.inquiry.owner,
    createTime: now(),
    updateBy: normalized.username || compare.inquiry.owner,
    updateTime: now(),
    delFlag: '0',
    remark: ''
  };
  if (existing) {
    Object.assign(existing, row);
  } else {
    srmPriceCompare.push(row);
  }
  const inquiry = findMutableInquiry(normalized, inquiryId);
  inquiry.inquiryStatus = 'PRICED';
  inquiry.poGenerationStatus = 'READY';
  markQuotationAcceptance(inquiryId, quote.supplierId);
  return getPriceCompare(normalized, inquiryId);
}

function addInquiryLine(inquiry, materialId, index) {
  const material = mdmMaterials.find((item) => item.materialId === materialId) || {};
  const unit = mdmUnits.find((item) => item.tenantId === inquiry.tenantId && item.unitCode === (material.unitCode || 'PCS')) || {};
  srmInquiryLines.push({
    inquiryLineId: `${inquiry.inquiryId}-L${index + 1}`,
    tenantId: inquiry.tenantId,
    inquiryId: inquiry.inquiryId,
    lineNo: (index + 1) * 10,
    materialId,
    materialCode: material.materialCode || materialId,
    materialName: material.materialName || materialId,
    unitId: unit.unitId || '',
    unitCode: material.unitCode || 'PCS',
    inquiryQty: index === 0 ? 100 : 60,
    demandDate: index === 0 ? '2026-08-18' : '2026-08-28',
    targetPlantId: inquiry.targetPlantId,
    targetPlantCode: inquiry.targetPlantCode,
    targetWarehouseId: inquiry.targetWarehouseId,
    targetWarehouseCode: inquiry.targetWarehouseCode,
    targetPrice: index === 0 ? 980 : 420,
    remark: ''
  });
}

function enrichInquiry(inquiry, withChildren = false) {
  const suppliers = srmInquirySuppliers
    .filter((item) => item.inquiryId === inquiry.inquiryId)
    .map((item) => ({ ...item, ...supplierById(item.supplierId, item.tenantId) }));
  const lines = srmInquiryLines.filter((item) => item.inquiryId === inquiry.inquiryId);
  const quotations = srmQuotations.filter((item) => item.inquiryId === inquiry.inquiryId).map(enrichQuotation);
  return {
    ...inquiry,
    inquiryStatusName: inquiryStatusLabels[inquiry.inquiryStatus] || inquiry.inquiryStatus,
    supplierCount: suppliers.length,
    quotedSupplierCount: quotations.filter((item) => ['SUBMITTED', 'ACCEPTED', 'NOT_ACCEPTED'].includes(item.quotationStatus)).length,
    lineCount: lines.length,
    suppliers: withChildren ? suppliers : suppliers.slice(0, 3),
    lines: withChildren ? lines : [],
    quotations: withChildren ? quotations : []
  };
}

function enrichQuotation(quotation, withChildren = false) {
  const inquiry = srmInquiries.find((item) => item.inquiryId === quotation.inquiryId) || {};
  const supplier = supplierById(quotation.supplierId, quotation.tenantId);
  const lines = srmQuotationLines.filter((item) => item.quotationId === quotation.quotationId);
  return {
    ...quotation,
    inquiryNo: inquiry.inquiryNo || quotation.inquiryNo,
    inquiryTitle: inquiry.inquiryTitle || '',
    supplierCode: supplier.supplierCode,
    supplierName: supplier.supplierName,
    quotationStatusName: quotationStatusLabels[quotation.quotationStatus] || quotation.quotationStatus,
    lines: withChildren ? lines : []
  };
}

function normalizeContext(context = {}) {
  if (context.user) {
    return contextFromSession(context);
  }
  const user = users.find((item) => item.username === context.username || item.userId === context.userId);
  return {
    tenantId: context.tenantId || user?.tenantId || '',
    tenantCode: context.tenantCode || user?.tenantCode || '',
    username: context.username || user?.username || '',
    userId: context.userId || user?.userId || '',
    roleCodes: context.roleCodes || user?.roleCodes || [],
    platformSuperAdmin: Boolean(context.platformSuperAdmin || isSuperAdmin(user || {})),
    supplierOnly: Boolean(context.supplierOnly || user?.roleCodes?.includes('SUPPLIER'))
  };
}

function canSeeTenant(tenantId, context) {
  return context.platformSuperAdmin || !context.tenantId || tenantId === context.tenantId;
}

function isSupplierUser(context) {
  return Boolean(context.supplierOnly || context.roleCodes.includes('SUPPLIER'));
}

function visibleInquiryIds(context) {
  if (!isSupplierUser(context)) {
    return srmInquiries.filter((item) => canSeeTenant(item.tenantId, context)).map((item) => item.inquiryId);
  }
  const supplierIds = supplierIdsForContext(context);
  return srmInquirySuppliers
    .filter((item) => item.tenantId === context.tenantId && supplierIds.includes(item.supplierId))
    .map((item) => item.inquiryId);
}

function canSeeInquiry(inquiry, context) {
  if (!canSeeTenant(inquiry.tenantId, context)) {
    return false;
  }
  return !isSupplierUser(context) || visibleInquiryIds(context).includes(inquiry.inquiryId);
}

function canSeeQuotation(quotation, context) {
  if (!canSeeTenant(quotation.tenantId, context)) {
    return false;
  }
  return !isSupplierUser(context) || supplierIdsForContext(context).includes(quotation.supplierId);
}

function canQuoteSupplier(context, inquiryId, supplierId) {
  const invited = srmInquirySuppliers.some((item) => item.inquiryId === inquiryId && item.supplierId === supplierId);
  if (!invited) {
    return false;
  }
  return !isSupplierUser(context) || supplierIdsForContext(context).includes(supplierId);
}

function selectableSuppliers(context, tenantId) {
  const rows = listSrmSuppliers({ ...context, tenantId }, {});
  const admitted = rows.filter((item) => item.admissionStatus === 'ADMITTED' && item.status !== 'DISABLED');
  return (admitted.length >= 3 ? admitted : rows.filter((item) => item.status !== 'DISABLED')).slice(0, 3);
}

function supplierById(supplierId, tenantId) {
  const supplier = listSrmSuppliers({ tenantId, platformSuperAdmin: true }, {}).find((item) => item.supplierId === supplierId) || {};
  const bindingUser = users.find((item) => item.tenantId === tenantId && item.roleCodes.includes('SUPPLIER'));
  return {
    supplierId,
    supplierCode: supplier.supplierCode || supplierId,
    supplierName: supplier.supplierName || supplierId,
    username: bindingUser?.username || ''
  };
}

function findMutableInquiry(context, inquiryId) {
  const normalized = normalizeContext(context);
  const inquiry = srmInquiries.find((item) => item.inquiryId === inquiryId);
  if (!inquiry || !canSeeInquiry(inquiry, normalized) || isSupplierUser(normalized)) {
    throw Object.assign(new Error('Inquiry not found or access denied'), { status: 404 });
  }
  return inquiry;
}

function findMutableQuotation(context, quotationId) {
  const normalized = normalizeContext(context);
  const quotation = srmQuotations.find((item) => item.quotationId === quotationId);
  if (!quotation || !canSeeQuotation(quotation, normalized)) {
    throw Object.assign(new Error('Quotation not found or access denied'), { status: 404 });
  }
  return quotation;
}

function createQuotationFromInquiry(inquiry, supplierId, operator) {
  const quotation = {
    quotationId: `QT-${inquiry.inquiryId}-${supplierId}-${Date.now()}`,
    tenantId: inquiry.tenantId,
    quotationNo: `QT-${inquiry.inquiryNo.replace('RFQ-', '')}-${Date.now().toString().slice(-4)}`,
    inquiryId: inquiry.inquiryId,
    inquiryNo: inquiry.inquiryNo,
    supplierId,
    quotationStatus: 'DRAFT',
    currency: inquiry.currency,
    taxRate: 0.13,
    totalUntaxedAmount: 0,
    totalTaxAmount: 0,
    totalTaxIncludedAmount: 0,
    submitTime: '',
    acceptedFlag: false,
    createBy: operator,
    createTime: now(),
    updateBy: operator,
    updateTime: now(),
    delFlag: '0',
    remark: ''
  };
  srmQuotations.push(quotation);
  srmInquiryLines.filter((line) => line.inquiryId === inquiry.inquiryId).forEach((line, index) => {
    const unitPrice = Number((line.targetPrice * (0.98 + index * 0.02)).toFixed(2));
    const untaxedAmount = Number((line.inquiryQty * unitPrice).toFixed(2));
    const taxAmount = Number((untaxedAmount * quotation.taxRate).toFixed(2));
    srmQuotationLines.push({
      quotationLineId: `${quotation.quotationId}-L${index + 1}`,
      tenantId: quotation.tenantId,
      quotationId: quotation.quotationId,
      inquiryId: inquiry.inquiryId,
      inquiryLineId: line.inquiryLineId,
      materialId: line.materialId,
      materialCode: line.materialCode,
      materialName: line.materialName,
      quoteQty: line.inquiryQty,
      unitCode: line.unitCode,
      unitPrice,
      taxRate: quotation.taxRate,
      untaxedAmount,
      taxAmount,
      taxIncludedAmount: Number((untaxedAmount + taxAmount).toFixed(2)),
      deliveryDate: line.demandDate,
      currency: quotation.currency,
      quoteRemark: 'Preview 草稿报价'
    });
  });
  recalculateQuotationTotals();
  return quotation;
}

function bestQuoteLine(inquiryId, inquiryLineId, preferredSupplierId = '') {
  const candidates = srmQuotationLines
    .filter((line) => line.inquiryId === inquiryId && line.inquiryLineId === inquiryLineId)
    .map((line) => ({ ...line, ...srmQuotations.find((quotation) => quotation.quotationId === line.quotationId) }))
    .filter((line) => ['SUBMITTED', 'ACCEPTED', 'NOT_ACCEPTED'].includes(line.quotationStatus))
    .filter((line) => !preferredSupplierId || line.supplierId === preferredSupplierId)
    .sort((left, right) => Number(left.unitPrice) - Number(right.unitPrice));
  return candidates[0] || null;
}

function markQuotationAcceptance(inquiryId, supplierId) {
  srmQuotations
    .filter((quotation) => quotation.inquiryId === inquiryId)
    .forEach((quotation) => {
      if (quotation.supplierId === supplierId) {
        quotation.quotationStatus = 'ACCEPTED';
        quotation.acceptedFlag = true;
      } else if (quotation.quotationStatus === 'SUBMITTED') {
        quotation.quotationStatus = 'NOT_ACCEPTED';
        quotation.acceptedFlag = false;
      }
    });
}

function updateInquirySupplierQuoteStatus(inquiryId, supplierId, quoteStatus) {
  const row = srmInquirySuppliers.find((item) => item.inquiryId === inquiryId && item.supplierId === supplierId);
  if (row) {
    row.quoteStatus = quoteStatus;
    row.updateTime = now();
  }
}

function recalculateQuotationTotals() {
  srmQuotations.forEach((quotation) => {
    const lines = srmQuotationLines.filter((line) => line.quotationId === quotation.quotationId);
    quotation.totalUntaxedAmount = round(lines.reduce((sum, line) => sum + Number(line.untaxedAmount || 0), 0));
    quotation.totalTaxAmount = round(lines.reduce((sum, line) => sum + Number(line.taxAmount || 0), 0));
    quotation.totalTaxIncludedAmount = round(lines.reduce((sum, line) => sum + Number(line.taxIncludedAmount || 0), 0));
  });
}

function quotationStatusForInquiry(inquiryStatus, index) {
  if (inquiryStatus === 'PUBLISHED') {
    return index % 2 === 0 ? 'DRAFT' : 'SUBMITTED';
  }
  if (inquiryStatus === 'QUOTING') {
    return index % 3 === 0 ? 'DRAFT' : 'SUBMITTED';
  }
  if (inquiryStatus === 'PRICED') {
    return index % 3 === 0 ? 'ACCEPTED' : 'NOT_ACCEPTED';
  }
  if (inquiryStatus === 'CLOSED') {
    return index % 2 === 0 ? 'EXPIRED' : 'NOT_ACCEPTED';
  }
  return 'DRAFT';
}

function initialQuoteStatus(inquiryStatus, supplierId) {
  if (inquiryStatus === 'DRAFT') {
    return 'NOT_STARTED';
  }
  if (inquiryStatus === 'PRICED') {
    return supplierId.endsWith('1') ? 'ACCEPTED' : 'NOT_ACCEPTED';
  }
  if (inquiryStatus === 'CLOSED') {
    return 'CLOSED';
  }
  return supplierId.endsWith('1') ? 'QUOTED' : 'WAITING_QUOTE';
}

function round(value) {
  return Number(Number(value || 0).toFixed(2));
}

function now() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}
