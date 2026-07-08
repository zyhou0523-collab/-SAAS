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
import {
  srmInquiries,
  srmPriceCompare,
  srmQuotations
} from './sourcing-data.js';

export const purchaseOrderStatusLabels = {
  DRAFT: '草稿',
  PUBLISHED: '已发布',
  PENDING_CONFIRM: '待供应商确认',
  CONFIRMED: '已确认',
  PARTIAL_CONFIRMED: '部分确认',
  REJECTED: '已拒绝',
  PENDING_DELIVERY: '待交付',
  PARTIAL_DELIVERED: '部分交付',
  DELIVERED: '已交付',
  PENDING_RECONCILIATION: '待对账',
  CLOSED: '已关闭',
  CANCELLED: '已取消'
};

export const orderConfirmStatusLabels = {
  PENDING: '待确认',
  ACCEPTED: '已接受',
  PARTIAL_ACCEPTED: '部分接受',
  REJECTED: '已拒绝'
};

export const integrationStatusLabels = {
  NOT_SYNCED: '未同步',
  PENDING_SYNC: '待同步',
  SYNCED: '已同步',
  SYNC_FAILED: '同步失败',
  NO_NEED: '无需同步'
};

const tenantConfigs = [
  {
    tenantId: 'T10001',
    code: 'A',
    buyer: 'alpha_buyer',
    manager: 'alpha_manager',
    supplierIds: ['111001', '111002', '111004'],
    materialIds: ['113001', '113002'],
    plantId: '114001',
    warehouseId: '115001',
    receiveAddress: '杭州制造工厂一号收货门'
  },
  {
    tenantId: 'T10002',
    code: 'B',
    buyer: 'beta_buyer',
    manager: 'beta_manager',
    supplierIds: ['121001', '121002', '121003'],
    materialIds: ['123001', '123002'],
    plantId: '124001',
    warehouseId: '125001',
    receiveAddress: '深圳制造工厂综合收货区'
  }
];

const orderScenarios = [
  { seq: '001', status: 'DRAFT', confirm: 'PENDING', integration: 'NO_NEED', source: 'MANUAL', supplierIndex: 0, amountSeed: 108 },
  { seq: '002', status: 'PENDING_CONFIRM', confirm: 'PENDING', integration: 'PENDING_SYNC', source: 'PRICE_COMPARE', supplierIndex: 0, amountSeed: 116 },
  { seq: '003', status: 'CONFIRMED', confirm: 'ACCEPTED', integration: 'SYNCED', source: 'PRICE_COMPARE', supplierIndex: 1, amountSeed: 125 },
  { seq: '004', status: 'PARTIAL_CONFIRMED', confirm: 'PARTIAL_ACCEPTED', integration: 'PENDING_SYNC', source: 'MANUAL', supplierIndex: 2, amountSeed: 132 },
  { seq: '005', status: 'REJECTED', confirm: 'REJECTED', integration: 'NO_NEED', source: 'MANUAL', supplierIndex: 0, amountSeed: 95 },
  { seq: '006', status: 'PENDING_DELIVERY', confirm: 'ACCEPTED', integration: 'SYNCED', source: 'PRICE_COMPARE', supplierIndex: 1, amountSeed: 142 },
  { seq: '007', status: 'PARTIAL_DELIVERED', confirm: 'ACCEPTED', integration: 'PENDING_SYNC', source: 'MANUAL', supplierIndex: 2, amountSeed: 151 },
  { seq: '008', status: 'CLOSED', confirm: 'ACCEPTED', integration: 'NO_NEED', source: 'MANUAL', supplierIndex: 0, amountSeed: 88 }
];

export const srmPurchaseOrders = tenantConfigs.flatMap((tenant) => orderScenarios.map((scenario, index) => {
  const supplierId = tenant.supplierIds[scenario.supplierIndex % tenant.supplierIds.length];
  const supplier = supplierById(supplierId, tenant.tenantId);
  const plant = mdmPlants.find((item) => item.plantId === tenant.plantId) || {};
  const warehouse = mdmWarehouses.find((item) => item.warehouseId === tenant.warehouseId) || {};
  const pricedInquiry = srmInquiries.find((item) => item.tenantId === tenant.tenantId && item.inquiryStatus === 'PRICED');
  const sourceCompare = srmPriceCompare.find((item) => item.tenantId === tenant.tenantId);
  const sourceQuotation = sourceCompare ? srmQuotations.find((item) => item.quotationId === sourceCompare.recommendedQuotationId) : null;

  return {
    purchaseOrderId: `PO-${tenant.tenantId}-${scenario.seq}`,
    tenantId: tenant.tenantId,
    poNo: `PO-${tenant.code}-202607-${scenario.seq}`,
    sourceType: scenario.source,
    sourceInquiryId: scenario.source === 'PRICE_COMPARE' ? pricedInquiry?.inquiryId || '' : '',
    sourceInquiryNo: scenario.source === 'PRICE_COMPARE' ? pricedInquiry?.inquiryNo || '' : '',
    sourceQuotationId: scenario.source === 'PRICE_COMPARE' ? sourceQuotation?.quotationId || '' : '',
    sourcePriceCompareId: scenario.source === 'PRICE_COMPARE' ? sourceCompare?.compareId || '' : '',
    supplierId,
    supplierCode: supplier.supplierCode,
    supplierName: supplier.supplierName,
    poStatus: scenario.status,
    confirmStatus: scenario.confirm,
    integrationStatus: scenario.integration,
    orderDate: `2026-07-${String(8 + index).padStart(2, '0')}`,
    requiredDeliveryDate: `2026-08-${String(12 + index).padStart(2, '0')}`,
    currency: 'CNY',
    targetPlantId: tenant.plantId,
    targetPlantCode: plant.plantCode || '',
    targetPlantName: plant.plantName || '',
    targetWarehouseId: tenant.warehouseId,
    targetWarehouseCode: warehouse.warehouseCode || '',
    targetWarehouseName: warehouse.warehouseName || '',
    receiveAddress: tenant.receiveAddress,
    owner: tenant.buyer,
    totalUntaxedAmount: 0,
    totalTaxAmount: 0,
    totalTaxIncludedAmount: 0,
    createBy: tenant.buyer,
    createTime: `2026-07-${String(8 + index).padStart(2, '0')} 09:00:00`,
    updateBy: tenant.buyer,
    updateTime: `2026-07-${String(8 + index).padStart(2, '0')} 10:00:00`,
    delFlag: '0',
    remark: scenario.source === 'PRICE_COMPARE' ? '由价格对比结果生成，仍为 SRM 独立采购订单。' : '手工创建采购订单。'
  };
}));

export const srmPurchaseOrderLines = srmPurchaseOrders.flatMap((order) => {
  const tenant = tenantConfigs.find((item) => item.tenantId === order.tenantId) || tenantConfigs[0];
  return tenant.materialIds.map((materialId, index) => {
    const material = mdmMaterials.find((item) => item.materialId === materialId) || {};
    const unit = mdmUnits.find((item) => item.tenantId === order.tenantId && item.unitCode === (material.unitCode || 'PCS')) || {};
    const orderQty = index === 0 ? 100 + Number(order.poNo.slice(-3)) * 2 : 60 + Number(order.poNo.slice(-3));
    const unitPrice = index === 0 ? 980 + Number(order.poNo.slice(-3)) * 3 : 420 + Number(order.poNo.slice(-3)) * 2;
    const taxRate = 0.13;
    const untaxedAmount = round(orderQty * unitPrice);
    const taxAmount = round(untaxedAmount * taxRate);
    const confirmedRatio = confirmRatio(order.confirmStatus);
    const confirmedQty = round(orderQty * confirmedRatio);
    const plannedDeliveryQty = ['PENDING_DELIVERY', 'PARTIAL_DELIVERED', 'DELIVERED', 'PENDING_RECONCILIATION', 'CLOSED'].includes(order.poStatus)
      ? confirmedQty
      : 0;
    const completedDeliveryQty = order.poStatus === 'PARTIAL_DELIVERED' ? round(confirmedQty * 0.45) : order.poStatus === 'DELIVERED' || order.poStatus === 'CLOSED' ? confirmedQty : 0;

    return {
      purchaseOrderLineId: `${order.purchaseOrderId}-L${index + 1}`,
      tenantId: order.tenantId,
      purchaseOrderId: order.purchaseOrderId,
      lineNo: (index + 1) * 10,
      materialId,
      materialCode: material.materialCode || materialId,
      materialName: material.materialName || materialId,
      materialSpec: index === 0 ? '标准量产规格' : '配套组件规格',
      unitId: unit.unitId || '',
      unitCode: material.unitCode || unit.unitCode || 'PCS',
      orderQty,
      confirmedQty,
      plannedDeliveryQty,
      completedDeliveryQty,
      unitPrice,
      taxRate,
      untaxedAmount,
      taxAmount,
      taxIncludedAmount: round(untaxedAmount + taxAmount),
      currency: order.currency,
      deliveryDate: index === 0 ? order.requiredDeliveryDate : addDays(order.requiredDeliveryDate, 5),
      targetPlantId: order.targetPlantId,
      targetPlantCode: order.targetPlantCode,
      targetWarehouseId: order.targetWarehouseId,
      targetWarehouseCode: order.targetWarehouseCode,
      receiveAddress: order.receiveAddress,
      createBy: order.createBy,
      createTime: order.createTime,
      updateBy: order.updateBy,
      updateTime: order.updateTime,
      delFlag: '0',
      remark: index === 0 ? '主料' : '配套物料'
    };
  });
});

export const srmOrderConfirms = srmPurchaseOrders
  .filter((order) => order.poStatus !== 'DRAFT')
  .map((order) => ({
    confirmId: `OC-${order.purchaseOrderId}`,
    tenantId: order.tenantId,
    purchaseOrderId: order.purchaseOrderId,
    poNo: order.poNo,
    supplierId: order.supplierId,
    supplierCode: order.supplierCode,
    supplierName: order.supplierName,
    confirmStatus: order.confirmStatus,
    confirmedQty: sumLines(order.purchaseOrderId, 'confirmedQty'),
    expectedDeliveryDate: order.requiredDeliveryDate,
    confirmRemark: confirmRemark(order.confirmStatus),
    confirmBy: supplierUserForTenant(order.tenantId),
    confirmTime: order.confirmStatus === 'PENDING' ? '' : `${order.orderDate} 15:20:00`,
    createBy: order.createBy,
    createTime: order.createTime,
    updateBy: supplierUserForTenant(order.tenantId),
    updateTime: order.updateTime,
    delFlag: '0',
    remark: ''
  }));

export const srmOrderChangeRecords = srmPurchaseOrders.flatMap((order) => {
  const base = [{
    changeRecordId: `CR-${order.purchaseOrderId}-01`,
    tenantId: order.tenantId,
    purchaseOrderId: order.purchaseOrderId,
    poNo: order.poNo,
    changeType: 'CREATE',
    beforeValue: '',
    afterValue: order.poStatus,
    operator: order.createBy,
    operateTime: order.createTime,
    createBy: order.createBy,
    createTime: order.createTime,
    updateBy: order.updateBy,
    updateTime: order.updateTime,
    delFlag: '0',
    remark: '采购员创建采购订单'
  }];
  if (order.poStatus !== 'DRAFT') {
    base.push({
      changeRecordId: `CR-${order.purchaseOrderId}-02`,
      tenantId: order.tenantId,
      purchaseOrderId: order.purchaseOrderId,
      poNo: order.poNo,
      changeType: 'PUBLISH',
      beforeValue: 'DRAFT',
      afterValue: 'PENDING_CONFIRM',
      operator: order.owner,
      operateTime: order.updateTime,
      createBy: order.owner,
      createTime: order.updateTime,
      updateBy: order.owner,
      updateTime: order.updateTime,
      delFlag: '0',
      remark: '发布后等待供应商确认'
    });
  }
  return base;
});

export const srmPurchaseOrderEvents = srmPurchaseOrders
  .filter((order) => order.poStatus !== 'DRAFT')
  .map((order, index) => ({
    eventId: `EV-${order.purchaseOrderId}`,
    tenantId: order.tenantId,
    purchaseOrderId: order.purchaseOrderId,
    poNo: order.poNo,
    eventType: order.confirmStatus === 'PENDING' ? 'PurchaseOrderPublished' : 'PurchaseOrderConfirmed',
    eventStatus: order.integrationStatus,
    integrationStatus: order.integrationStatus,
    targetSystem: index % 2 === 0 ? 'INTEGRATION_CENTER' : 'ERP_GATEWAY',
    eventPayloadSummary: '通用采购订单事件，仅包含 SRM 订单摘要，不绑定 WMS 单据。',
    emitBy: order.owner,
    emitTime: order.updateTime,
    createBy: order.owner,
    createTime: order.updateTime,
    updateBy: order.owner,
    updateTime: order.updateTime,
    delFlag: '0',
    remark: ''
  }));

recalculatePurchaseOrderTotals();

export function listPurchaseOrders(context, filters = {}) {
  const normalized = normalizeContext(context);
  const keyword = String(filters.keyword || filters.poNo || '').trim().toLowerCase();
  const status = String(filters.status || filters.poStatus || '').trim();
  const sourceType = String(filters.sourceType || '').trim();
  const supplierKeyword = String(filters.supplierName || filters.supplier || '').trim().toLowerCase();

  return srmPurchaseOrders
    .filter((item) => canSeeTenant(item.tenantId, normalized))
    .filter((item) => !isSupplierUser(normalized) || supplierIdsForContext(normalized).includes(item.supplierId))
    .filter((item) => !status || item.poStatus === status)
    .filter((item) => !sourceType || item.sourceType === sourceType)
    .filter((item) => !keyword || [item.poNo, item.supplierName, item.owner].some((value) => String(value || '').toLowerCase().includes(keyword)))
    .filter((item) => !supplierKeyword || item.supplierName.toLowerCase().includes(supplierKeyword) || item.supplierCode.toLowerCase().includes(supplierKeyword))
    .map(enrichPurchaseOrder);
}

export function getPurchaseOrderDetail(context, purchaseOrderId) {
  const normalized = normalizeContext(context);
  const order = srmPurchaseOrders.find((item) => item.purchaseOrderId === purchaseOrderId);
  if (!order || !canSeePurchaseOrder(order, normalized)) {
    return null;
  }
  return enrichPurchaseOrder(order, true);
}

export function createPurchaseOrder(context, payload = {}) {
  const normalized = normalizeContext(context);
  const tenantId = normalized.tenantId || payload.tenantId || 'T10001';
  const tenant = tenantConfigs.find((item) => item.tenantId === tenantId) || tenantConfigs[0];
  const supplierId = payload.supplierId || tenant.supplierIds[0];
  const supplier = supplierById(supplierId, tenant.tenantId);
  const plant = mdmPlants.find((item) => item.plantId === tenant.plantId) || {};
  const warehouse = mdmWarehouses.find((item) => item.warehouseId === tenant.warehouseId) || {};
  const next = srmPurchaseOrders.filter((item) => item.tenantId === tenant.tenantId).length + 1;
  const purchaseOrderId = `PO-${tenant.tenantId}-N${Date.now()}`;
  const order = {
    purchaseOrderId,
    tenantId: tenant.tenantId,
    poNo: payload.poNo || `PO-${tenant.code}-PREVIEW-${String(next).padStart(3, '0')}`,
    sourceType: payload.sourceType || 'MANUAL',
    sourceInquiryId: payload.sourceInquiryId || '',
    sourceInquiryNo: payload.sourceInquiryNo || '',
    sourceQuotationId: payload.sourceQuotationId || '',
    sourcePriceCompareId: payload.sourcePriceCompareId || '',
    supplierId,
    supplierCode: supplier.supplierCode,
    supplierName: supplier.supplierName,
    poStatus: 'DRAFT',
    confirmStatus: 'PENDING',
    integrationStatus: 'NO_NEED',
    orderDate: new Date().toISOString().slice(0, 10),
    requiredDeliveryDate: payload.requiredDeliveryDate || '2026-08-30',
    currency: payload.currency || 'CNY',
    targetPlantId: tenant.plantId,
    targetPlantCode: plant.plantCode || '',
    targetPlantName: plant.plantName || '',
    targetWarehouseId: tenant.warehouseId,
    targetWarehouseCode: warehouse.warehouseCode || '',
    targetWarehouseName: warehouse.warehouseName || '',
    receiveAddress: payload.receiveAddress || tenant.receiveAddress,
    owner: normalized.username || tenant.buyer,
    totalUntaxedAmount: 0,
    totalTaxAmount: 0,
    totalTaxIncludedAmount: 0,
    createBy: normalized.username || tenant.buyer,
    createTime: now(),
    updateBy: normalized.username || tenant.buyer,
    updateTime: now(),
    delFlag: '0',
    remark: payload.remark || 'Preview Mode 手工创建采购订单'
  };
  srmPurchaseOrders.unshift(order);
  tenant.materialIds.slice(0, 2).forEach((materialId, index) => addPurchaseOrderLine(order, materialId, index));
  addChangeRecord(order, 'CREATE', '', 'DRAFT', 'Preview Mode 新建采购订单');
  recalculatePurchaseOrderTotals();
  return getPurchaseOrderDetail(normalized, purchaseOrderId);
}

export function updatePurchaseOrder(context, purchaseOrderId, payload = {}) {
  const normalized = normalizeContext(context);
  const order = findMutablePurchaseOrder(normalized, purchaseOrderId, true);
  Object.assign(order, {
    requiredDeliveryDate: payload.requiredDeliveryDate || order.requiredDeliveryDate,
    receiveAddress: payload.receiveAddress || order.receiveAddress,
    remark: payload.remark || order.remark,
    updateBy: normalized.username || order.updateBy,
    updateTime: now()
  });
  addChangeRecord(order, 'UPDATE', '', order.poStatus, 'Preview Mode 更新采购订单表头');
  return getPurchaseOrderDetail(normalized, purchaseOrderId);
}

export function publishPurchaseOrder(context, purchaseOrderId) {
  const normalized = normalizeContext(context);
  const order = findMutablePurchaseOrder(normalized, purchaseOrderId, true);
  const before = order.poStatus;
  order.poStatus = 'PENDING_CONFIRM';
  order.confirmStatus = 'PENDING';
  order.integrationStatus = 'PENDING_SYNC';
  order.updateBy = normalized.username || order.updateBy;
  order.updateTime = now();
  ensureConfirm(order);
  addChangeRecord(order, 'PUBLISH', before, order.poStatus, '发布采购订单，等待供应商确认');
  emitPurchaseOrderEvent(normalized, purchaseOrderId, { eventType: 'PurchaseOrderPublished' });
  return getPurchaseOrderDetail(normalized, purchaseOrderId);
}

export function cancelPurchaseOrder(context, purchaseOrderId) {
  return updatePurchaseOrderStatus(context, purchaseOrderId, 'CANCELLED', 'CANCEL', '取消采购订单');
}

export function closePurchaseOrder(context, purchaseOrderId) {
  return updatePurchaseOrderStatus(context, purchaseOrderId, 'CLOSED', 'CLOSE', '关闭采购订单');
}

export function confirmPurchaseOrder(context, purchaseOrderId, payload = {}) {
  const normalized = normalizeContext(context);
  const order = findMutablePurchaseOrder(normalized, purchaseOrderId, false);
  const supplierScoped = isSupplierUser(normalized);
  if (supplierScoped && !supplierIdsForContext(normalized).includes(order.supplierId)) {
    throw Object.assign(new Error('Supplier purchase order scope denied'), { status: 403 });
  }
  const confirmStatus = payload.confirmStatus || 'ACCEPTED';
  const before = order.poStatus;
  order.confirmStatus = confirmStatus;
  order.poStatus = confirmStatus === 'PARTIAL_ACCEPTED' ? 'PARTIAL_CONFIRMED' : 'CONFIRMED';
  order.integrationStatus = 'PENDING_SYNC';
  order.updateBy = normalized.username || order.updateBy;
  order.updateTime = now();
  srmPurchaseOrderLines
    .filter((line) => line.purchaseOrderId === purchaseOrderId)
    .forEach((line) => {
      line.confirmedQty = confirmStatus === 'PARTIAL_ACCEPTED' ? round(line.orderQty * 0.7) : line.orderQty;
      line.updateBy = normalized.username || line.updateBy;
      line.updateTime = now();
    });
  upsertConfirm(order, confirmStatus, payload);
  addChangeRecord(order, 'CONFIRM', before, order.poStatus, payload.confirmRemark || '供应商确认采购订单');
  emitPurchaseOrderEvent(normalized, purchaseOrderId, { eventType: 'PurchaseOrderConfirmed' });
  recalculatePurchaseOrderTotals();
  return getPurchaseOrderDetail(normalized, purchaseOrderId);
}

export function rejectPurchaseOrder(context, purchaseOrderId, payload = {}) {
  const normalized = normalizeContext(context);
  const order = findMutablePurchaseOrder(normalized, purchaseOrderId, false);
  const before = order.poStatus;
  order.confirmStatus = 'REJECTED';
  order.poStatus = 'REJECTED';
  order.integrationStatus = 'NO_NEED';
  order.updateBy = normalized.username || order.updateBy;
  order.updateTime = now();
  srmPurchaseOrderLines
    .filter((line) => line.purchaseOrderId === purchaseOrderId)
    .forEach((line) => {
      line.confirmedQty = 0;
      line.updateBy = normalized.username || line.updateBy;
      line.updateTime = now();
    });
  upsertConfirm(order, 'REJECTED', { ...payload, confirmRemark: payload.confirmRemark || '供应商拒绝本次采购订单' });
  addChangeRecord(order, 'REJECT', before, order.poStatus, payload.confirmRemark || '供应商拒绝本次采购订单');
  recalculatePurchaseOrderTotals();
  return getPurchaseOrderDetail(normalized, purchaseOrderId);
}

export function listOrderConfirms(context, filters = {}) {
  const normalized = normalizeContext(context);
  const status = String(filters.confirmStatus || '').trim();
  return srmOrderConfirms
    .filter((item) => canSeeTenant(item.tenantId, normalized))
    .filter((item) => !isSupplierUser(normalized) || supplierIdsForContext(normalized).includes(item.supplierId))
    .filter((item) => !status || item.confirmStatus === status)
    .map(enrichConfirm);
}

export function getOrderConfirmDetail(context, confirmId) {
  const normalized = normalizeContext(context);
  const confirm = srmOrderConfirms.find((item) => item.confirmId === confirmId);
  if (!confirm || !canSeeTenant(confirm.tenantId, normalized) || (isSupplierUser(normalized) && !supplierIdsForContext(normalized).includes(confirm.supplierId))) {
    return null;
  }
  return enrichConfirm(confirm, true);
}

export function getPurchaseOrderSource(context, purchaseOrderId) {
  const detail = getPurchaseOrderDetail(context, purchaseOrderId);
  if (!detail) {
    return null;
  }
  return detail.source;
}

export function listConfirmRecords(context, purchaseOrderId) {
  const detail = getPurchaseOrderDetail(context, purchaseOrderId);
  return detail ? detail.confirmRecords : [];
}

export function listPurchaseOrderIntegrationRecords(context, purchaseOrderId) {
  const detail = getPurchaseOrderDetail(context, purchaseOrderId);
  return detail ? detail.integrationRecords : [];
}

export function listPurchaseOrderEvents(context, purchaseOrderId) {
  const detail = getPurchaseOrderDetail(context, purchaseOrderId);
  return detail ? detail.events : [];
}

export function emitPurchaseOrderEvent(context, purchaseOrderId, payload = {}) {
  const normalized = normalizeContext(context);
  const order = findMutablePurchaseOrder(normalized, purchaseOrderId, false);
  const event = {
    eventId: `EV-${purchaseOrderId}-${Date.now()}`,
    tenantId: order.tenantId,
    purchaseOrderId,
    poNo: order.poNo,
    eventType: payload.eventType || 'PurchaseOrderPublished',
    eventStatus: 'PENDING_SYNC',
    integrationStatus: 'PENDING_SYNC',
    targetSystem: payload.targetSystem || 'INTEGRATION_CENTER',
    eventPayloadSummary: payload.eventPayloadSummary || '通用采购订单事件，供集成中心或其他模块订阅。',
    emitBy: normalized.username || order.owner,
    emitTime: now(),
    createBy: normalized.username || order.owner,
    createTime: now(),
    updateBy: normalized.username || order.owner,
    updateTime: now(),
    delFlag: '0',
    remark: payload.remark || ''
  };
  srmPurchaseOrderEvents.unshift(event);
  order.integrationStatus = 'PENDING_SYNC';
  return event;
}

export function listOrderChangeRecords(context, purchaseOrderId = '') {
  const normalized = normalizeContext(context);
  return srmOrderChangeRecords
    .filter((item) => canSeeTenant(item.tenantId, normalized))
    .filter((item) => !purchaseOrderId || item.purchaseOrderId === purchaseOrderId)
    .filter((item) => {
      const order = srmPurchaseOrders.find((row) => row.purchaseOrderId === item.purchaseOrderId);
      return order && (!isSupplierUser(normalized) || supplierIdsForContext(normalized).includes(order.supplierId));
    });
}

function updatePurchaseOrderStatus(context, purchaseOrderId, status, action, remark) {
  const normalized = normalizeContext(context);
  const order = findMutablePurchaseOrder(normalized, purchaseOrderId, true);
  const before = order.poStatus;
  order.poStatus = status;
  order.updateBy = normalized.username || order.updateBy;
  order.updateTime = now();
  addChangeRecord(order, action, before, status, remark);
  return getPurchaseOrderDetail(normalized, purchaseOrderId);
}

function addPurchaseOrderLine(order, materialId, index) {
  const material = mdmMaterials.find((item) => item.materialId === materialId) || {};
  const unit = mdmUnits.find((item) => item.tenantId === order.tenantId && item.unitCode === (material.unitCode || 'PCS')) || {};
  const orderQty = index === 0 ? 100 : 60;
  const unitPrice = index === 0 ? 980 : 420;
  const untaxedAmount = round(orderQty * unitPrice);
  const taxAmount = round(untaxedAmount * 0.13);
  srmPurchaseOrderLines.push({
    purchaseOrderLineId: `${order.purchaseOrderId}-L${index + 1}`,
    tenantId: order.tenantId,
    purchaseOrderId: order.purchaseOrderId,
    lineNo: (index + 1) * 10,
    materialId,
    materialCode: material.materialCode || materialId,
    materialName: material.materialName || materialId,
    materialSpec: index === 0 ? '标准量产规格' : '配套组件规格',
    unitId: unit.unitId || '',
    unitCode: material.unitCode || unit.unitCode || 'PCS',
    orderQty,
    confirmedQty: 0,
    plannedDeliveryQty: 0,
    completedDeliveryQty: 0,
    unitPrice,
    taxRate: 0.13,
    untaxedAmount,
    taxAmount,
    taxIncludedAmount: round(untaxedAmount + taxAmount),
    currency: order.currency,
    deliveryDate: index === 0 ? order.requiredDeliveryDate : addDays(order.requiredDeliveryDate, 5),
    targetPlantId: order.targetPlantId,
    targetPlantCode: order.targetPlantCode,
    targetWarehouseId: order.targetWarehouseId,
    targetWarehouseCode: order.targetWarehouseCode,
    receiveAddress: order.receiveAddress,
    createBy: order.createBy,
    createTime: order.createTime,
    updateBy: order.updateBy,
    updateTime: order.updateTime,
    delFlag: '0',
    remark: ''
  });
}

function enrichPurchaseOrder(order, withChildren = false) {
  const lines = srmPurchaseOrderLines.filter((item) => item.purchaseOrderId === order.purchaseOrderId);
  const confirmRecords = srmOrderConfirms.filter((item) => item.purchaseOrderId === order.purchaseOrderId).map(enrichConfirm);
  const changeRecords = srmOrderChangeRecords.filter((item) => item.purchaseOrderId === order.purchaseOrderId);
  const events = srmPurchaseOrderEvents.filter((item) => item.purchaseOrderId === order.purchaseOrderId);
  return {
    ...order,
    poStatusName: purchaseOrderStatusLabels[order.poStatus] || order.poStatus,
    confirmStatusName: orderConfirmStatusLabels[order.confirmStatus] || order.confirmStatus,
    integrationStatusName: integrationStatusLabels[order.integrationStatus] || order.integrationStatus,
    lineCount: lines.length,
    totalOrderQty: round(lines.reduce((sum, line) => sum + Number(line.orderQty || 0), 0)),
    totalConfirmedQty: round(lines.reduce((sum, line) => sum + Number(line.confirmedQty || 0), 0)),
    totalPlannedDeliveryQty: round(lines.reduce((sum, line) => sum + Number(line.plannedDeliveryQty || 0), 0)),
    totalCompletedDeliveryQty: round(lines.reduce((sum, line) => sum + Number(line.completedDeliveryQty || 0), 0)),
    lines: withChildren ? lines : [],
    confirmRecords: withChildren ? confirmRecords : [],
    changeRecords: withChildren ? changeRecords : [],
    events: withChildren ? events : [],
    integrationRecords: withChildren ? events.map((item) => ({
      recordId: item.eventId,
      tenantId: item.tenantId,
      businessType: 'SRM_PURCHASE_ORDER',
      businessNo: item.poNo,
      targetSystem: item.targetSystem,
      integrationStatus: item.integrationStatus,
      integrationStatusName: integrationStatusLabels[item.integrationStatus] || item.integrationStatus,
      summary: item.eventPayloadSummary,
      operateTime: item.emitTime
    })) : [],
    source: withChildren ? sourceTrace(order) : null
  };
}

function enrichConfirm(confirm, withOrder = false) {
  const order = srmPurchaseOrders.find((item) => item.purchaseOrderId === confirm.purchaseOrderId) || {};
  return {
    ...confirm,
    poNo: order.poNo || confirm.poNo,
    poStatus: order.poStatus || '',
    poStatusName: purchaseOrderStatusLabels[order.poStatus] || order.poStatus || '',
    confirmStatusName: orderConfirmStatusLabels[confirm.confirmStatus] || confirm.confirmStatus,
    order: withOrder ? enrichPurchaseOrder(order, true) : null
  };
}

function sourceTrace(order) {
  return {
    sourceType: order.sourceType,
    sourceTypeName: order.sourceType === 'PRICE_COMPARE' ? '价格对比结果' : '手工创建',
    sourceInquiryId: order.sourceInquiryId,
    sourceInquiryNo: order.sourceInquiryNo,
    sourceQuotationId: order.sourceQuotationId,
    sourcePriceCompareId: order.sourcePriceCompareId,
    description: order.sourceType === 'PRICE_COMPARE'
      ? '采购订单可追溯到询价、报价与价格对比推荐结果，但订单本身仍属于 SRM 独立业务对象。'
      : '采购员手工创建采购订单，可独立运行，不依赖 WMS。'
  };
}

function ensureConfirm(order) {
  if (!srmOrderConfirms.some((item) => item.purchaseOrderId === order.purchaseOrderId)) {
    upsertConfirm(order, 'PENDING', { confirmRemark: '等待供应商确认' });
  }
}

function upsertConfirm(order, confirmStatus, payload = {}) {
  const existing = srmOrderConfirms.find((item) => item.purchaseOrderId === order.purchaseOrderId);
  const row = {
    confirmId: existing?.confirmId || `OC-${order.purchaseOrderId}`,
    tenantId: order.tenantId,
    purchaseOrderId: order.purchaseOrderId,
    poNo: order.poNo,
    supplierId: order.supplierId,
    supplierCode: order.supplierCode,
    supplierName: order.supplierName,
    confirmStatus,
    confirmedQty: sumLines(order.purchaseOrderId, 'confirmedQty'),
    expectedDeliveryDate: payload.expectedDeliveryDate || order.requiredDeliveryDate,
    confirmRemark: payload.confirmRemark || confirmRemark(confirmStatus),
    confirmBy: payload.confirmBy || supplierUserForTenant(order.tenantId),
    confirmTime: confirmStatus === 'PENDING' ? '' : now(),
    createBy: existing?.createBy || order.createBy,
    createTime: existing?.createTime || order.createTime,
    updateBy: payload.confirmBy || supplierUserForTenant(order.tenantId),
    updateTime: now(),
    delFlag: '0',
    remark: payload.remark || ''
  };
  if (existing) {
    Object.assign(existing, row);
  } else {
    srmOrderConfirms.push(row);
  }
}

function addChangeRecord(order, changeType, beforeValue, afterValue, remark) {
  srmOrderChangeRecords.unshift({
    changeRecordId: `CR-${order.purchaseOrderId}-${Date.now()}`,
    tenantId: order.tenantId,
    purchaseOrderId: order.purchaseOrderId,
    poNo: order.poNo,
    changeType,
    beforeValue,
    afterValue,
    operator: order.updateBy || order.owner,
    operateTime: now(),
    createBy: order.updateBy || order.owner,
    createTime: now(),
    updateBy: order.updateBy || order.owner,
    updateTime: now(),
    delFlag: '0',
    remark
  });
}

function recalculatePurchaseOrderTotals() {
  srmPurchaseOrders.forEach((order) => {
    const lines = srmPurchaseOrderLines.filter((line) => line.purchaseOrderId === order.purchaseOrderId);
    order.totalUntaxedAmount = round(lines.reduce((sum, line) => sum + Number(line.untaxedAmount || 0), 0));
    order.totalTaxAmount = round(lines.reduce((sum, line) => sum + Number(line.taxAmount || 0), 0));
    order.totalTaxIncludedAmount = round(lines.reduce((sum, line) => sum + Number(line.taxIncludedAmount || 0), 0));
  });
}

function findMutablePurchaseOrder(context, purchaseOrderId, buyerOnly) {
  const normalized = normalizeContext(context);
  const order = srmPurchaseOrders.find((item) => item.purchaseOrderId === purchaseOrderId);
  if (!order || !canSeePurchaseOrder(order, normalized)) {
    throw Object.assign(new Error('Purchase order not found or access denied'), { status: 404 });
  }
  if (buyerOnly && isSupplierUser(normalized)) {
    throw Object.assign(new Error('Supplier user cannot maintain purchase order'), { status: 403 });
  }
  return order;
}

function canSeePurchaseOrder(order, context) {
  if (!canSeeTenant(order.tenantId, context)) {
    return false;
  }
  return !isSupplierUser(context) || supplierIdsForContext(context).includes(order.supplierId);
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

function supplierById(supplierId, tenantId) {
  const supplier = listSrmSuppliers({ tenantId, platformSuperAdmin: true }, {}).find((item) => item.supplierId === supplierId) || {};
  return {
    supplierId,
    supplierCode: supplier.supplierCode || supplierId,
    supplierName: supplier.supplierName || supplierId
  };
}

function supplierUserForTenant(tenantId) {
  return users.find((item) => item.tenantId === tenantId && item.roleCodes.includes('SUPPLIER'))?.username || 'supplier';
}

function confirmRatio(confirmStatus) {
  if (confirmStatus === 'ACCEPTED') {
    return 1;
  }
  if (confirmStatus === 'PARTIAL_ACCEPTED') {
    return 0.7;
  }
  return 0;
}

function confirmRemark(confirmStatus) {
  return {
    PENDING: '等待供应商确认',
    ACCEPTED: '供应商接受全部订单行',
    PARTIAL_ACCEPTED: '供应商部分接受，数量和交期需采购员关注',
    REJECTED: '供应商拒绝本次采购订单'
  }[confirmStatus] || '';
}

function sumLines(purchaseOrderId, field) {
  return round(srmPurchaseOrderLines
    .filter((item) => item.purchaseOrderId === purchaseOrderId)
    .reduce((sum, item) => sum + Number(item[field] || 0), 0));
}

function addDays(dateText, days) {
  const date = new Date(`${dateText}T00:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function round(value) {
  return Number(Number(value || 0).toFixed(2));
}

function now() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}
