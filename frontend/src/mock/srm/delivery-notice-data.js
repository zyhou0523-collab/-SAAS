import { users } from '../foundation-data.js';
import { contextFromSession, supplierIdsForContext } from './supplier-data.js';
import {
  getPurchaseOrderDetail,
  listPurchaseOrders,
  srmPurchaseOrderLines,
  srmPurchaseOrders
} from './purchase-order-data.js';

export const deliveryNoticeStatusLabels = {
  DRAFT: '草稿',
  SUBMITTED: '已提交',
  CANCELLED: '已取消',
  CHANGED: '已变更',
  PENDING_EXTERNAL_RECEIVE: '待外部系统接收',
  SENT_EXTERNAL: '已发送外部系统',
  EXTERNAL_RECEIVE_FAILED: '外部系统接收失败',
  PARTIAL_FULFILLED: '部分履约',
  FULFILLED: '已履约',
  CLOSED: '已关闭'
};

export const deliveryIntegrationStatusLabels = {
  NO_NEED: '无需同步',
  NOT_SYNCED: '未同步',
  PENDING_SYNC: '待同步',
  SYNCING: '同步中',
  SYNCED: '已同步',
  SYNC_FAILED: '同步失败',
  RETRY_SUCCESS: '已重试成功'
};

const tenantConfigs = [
  { tenantId: 'T10001', code: 'A', contact: '王交付', phone: '13810001001', carrierPrefix: '浙A' },
  { tenantId: 'T10002', code: 'B', contact: '陈交付', phone: '13810002001', carrierPrefix: '粤B' }
];

const seedStatuses = [
  'DRAFT',
  'SUBMITTED',
  'PENDING_EXTERNAL_RECEIVE',
  'SENT_EXTERNAL',
  'EXTERNAL_RECEIVE_FAILED',
  'FULFILLED',
  'CHANGED',
  'CLOSED'
];

export const srmDeliveryNotices = [];
export const srmDeliveryNoticeLines = [];
export const srmDeliveryIntegrationLogs = [];
export const srmDeliveryChangeRecords = [];

tenantConfigs.forEach((tenant) => {
  seedStatuses.forEach((status, index) => seedDeliveryNotice(tenant, status, index));
});

export function listDeliveryNotices(context, filters = {}) {
  const normalized = normalizeContext(context);
  const keyword = String(filters.keyword || filters.deliveryNoticeNo || '').trim().toLowerCase();
  const status = String(filters.deliveryStatus || filters.status || '').trim();
  const integrationStatus = String(filters.integrationStatus || '').trim();

  return srmDeliveryNotices
    .filter((item) => canSeeNotice(item, normalized))
    .filter((item) => !status || item.deliveryStatus === status)
    .filter((item) => !integrationStatus || item.integrationStatus === integrationStatus)
    .filter((item) => !keyword || [
      item.deliveryNoticeNo,
      item.purchaseOrderNo,
      item.supplierCode,
      item.supplierName,
      item.logisticsNo
    ].some((value) => String(value || '').toLowerCase().includes(keyword)))
    .map(enrichDeliveryNotice);
}

export function getDeliveryNoticeDetail(context, deliveryNoticeId) {
  const normalized = normalizeContext(context);
  const notice = srmDeliveryNotices.find((item) => item.deliveryNoticeId === deliveryNoticeId);
  if (!notice || !canSeeNotice(notice, normalized)) {
    return null;
  }
  return enrichDeliveryNotice(notice, true);
}

export function createDeliveryNotice(context, payload = {}) {
  const normalized = normalizeContext(context);
  const sourceOrder = listDeliverableOrders(normalized, { purchaseOrderId: payload.purchaseOrderId })[0];
  if (!sourceOrder) {
    throw Object.assign(new Error('No deliverable purchase order is available for current scope'), { status: 400 });
  }

  const deliverableLines = listDeliverableLines(normalized, sourceOrder.purchaseOrderId);
  if (!deliverableLines.length) {
    throw Object.assign(new Error('No deliverable purchase order line is available'), { status: 400 });
  }

  const tenant = tenantConfigs.find((item) => item.tenantId === sourceOrder.tenantId) || tenantConfigs[0];
  const next = srmDeliveryNotices.filter((item) => item.tenantId === sourceOrder.tenantId).length + 1;
  const deliveryNoticeId = `DN-${sourceOrder.tenantId}-N${Date.now()}`;
  const notice = {
    deliveryNoticeId,
    tenantId: sourceOrder.tenantId,
    deliveryNoticeNo: payload.deliveryNoticeNo || `ASN-${tenant.code}-PREVIEW-${String(next).padStart(3, '0')}`,
    supplierId: sourceOrder.supplierId,
    supplierCode: sourceOrder.supplierCode,
    supplierName: sourceOrder.supplierName,
    purchaseOrderId: sourceOrder.purchaseOrderId,
    purchaseOrderNo: sourceOrder.poNo,
    factoryId: sourceOrder.targetPlantId,
    factoryCode: sourceOrder.targetPlantCode,
    receivingLocationId: sourceOrder.targetWarehouseId,
    receivingLocationCode: sourceOrder.targetWarehouseCode,
    expectedArrivalDate: payload.expectedArrivalDate || sourceOrder.requiredDeliveryDate,
    contactName: payload.contactName || tenant.contact,
    contactPhone: payload.contactPhone || tenant.phone,
    vehicleNo: payload.vehicleNo || `${tenant.carrierPrefix}${String(next).padStart(5, '0')}`,
    logisticsNo: payload.logisticsNo || `LOG-${tenant.code}-${Date.now().toString().slice(-6)}`,
    attachmentFileId: payload.attachmentFileId || '',
    deliveryStatus: 'DRAFT',
    integrationStatus: 'NO_NEED',
    externalSystemCode: payload.externalSystemCode || 'INTEGRATION_CENTER',
    externalBusinessId: '',
    sourceModule: 'SRM_PURCHASE_ORDER',
    sourceOrderId: sourceOrder.purchaseOrderId,
    sourceOrderNo: sourceOrder.poNo,
    createBy: normalized.username || 'preview',
    createTime: now(),
    updateBy: normalized.username || 'preview',
    updateTime: now(),
    delFlag: '0',
    remark: payload.remark || 'Preview Mode 新建 SRM 送货通知草稿'
  };

  srmDeliveryNotices.unshift(notice);
  deliverableLines.slice(0, 2).forEach((line, index) => {
    const requested = payload.lines?.[index]?.currentDeliveryQty;
    const currentDeliveryQty = round(Math.min(Number(requested || 0) || defaultDeliveryQty(line.availableDeliveryQty, index), line.availableDeliveryQty));
    srmDeliveryNoticeLines.push({
      deliveryNoticeLineId: `${deliveryNoticeId}-L${index + 1}`,
      tenantId: notice.tenantId,
      deliveryNoticeId,
      purchaseOrderLineId: line.purchaseOrderLineId,
      lineNo: line.lineNo,
      materialId: line.materialId,
      materialCode: line.materialCode,
      materialName: line.materialName,
      specification: line.materialSpec,
      unitId: line.unitId,
      unitCode: line.unitCode,
      orderQty: line.orderQty,
      confirmedQty: line.confirmedQty,
      availableDeliveryQty: line.availableDeliveryQty,
      currentDeliveryQty,
      completedQty: 0,
      batchNo: payload.lines?.[index]?.batchNo || `BATCH-${notice.deliveryNoticeNo}-${index + 1}`,
      manageSnFlag: index === 0,
      createBy: notice.createBy,
      createTime: notice.createTime,
      updateBy: notice.updateBy,
      updateTime: notice.updateTime,
      delFlag: '0',
      remark: ''
    });
  });
  addChangeRecord(notice, 'CREATE', '', 'DRAFT', '创建送货通知草稿');
  return getDeliveryNoticeDetail(normalized, deliveryNoticeId);
}

export function updateDeliveryNotice(context, deliveryNoticeId, payload = {}) {
  const normalized = normalizeContext(context);
  const notice = findMutableNotice(normalized, deliveryNoticeId);
  const before = notice.deliveryStatus;
  Object.assign(notice, {
    expectedArrivalDate: payload.expectedArrivalDate || notice.expectedArrivalDate,
    contactName: payload.contactName || notice.contactName,
    contactPhone: payload.contactPhone || notice.contactPhone,
    vehicleNo: payload.vehicleNo || notice.vehicleNo,
    logisticsNo: payload.logisticsNo || notice.logisticsNo,
    remark: payload.remark || notice.remark,
    deliveryStatus: before === 'DRAFT' ? 'DRAFT' : 'CHANGED',
    updateBy: normalized.username || notice.updateBy,
    updateTime: now()
  });
  addChangeRecord(notice, 'UPDATE', before, notice.deliveryStatus, '更新送货通知基础信息');
  return getDeliveryNoticeDetail(normalized, deliveryNoticeId);
}

export function submitDeliveryNotice(context, deliveryNoticeId, payload = {}) {
  const normalized = normalizeContext(context);
  const notice = findMutableNotice(normalized, deliveryNoticeId);
  const before = notice.deliveryStatus;
  notice.deliveryStatus = 'SUBMITTED';
  notice.integrationStatus = 'PENDING_SYNC';
  notice.updateBy = normalized.username || notice.updateBy;
  notice.updateTime = now();
  applyPlannedDeliveryQty(notice);
  addChangeRecord(notice, 'SUBMIT', before, notice.deliveryStatus, payload.submitRemark || '提交 SRM 送货通知');
  return getDeliveryNoticeDetail(normalized, deliveryNoticeId);
}

export function cancelDeliveryNotice(context, deliveryNoticeId) {
  return updateDeliveryNoticeStatus(context, deliveryNoticeId, 'CANCELLED', 'CANCEL', '取消送货通知');
}

export function closeDeliveryNotice(context, deliveryNoticeId) {
  return updateDeliveryNoticeStatus(context, deliveryNoticeId, 'CLOSED', 'CLOSE', '关闭送货通知');
}

export function listDeliverableOrders(context, filters = {}) {
  const normalized = normalizeContext(context);
  const purchaseOrderId = String(filters.purchaseOrderId || '').trim();
  return listPurchaseOrders(normalized)
    .filter((order) => !purchaseOrderId || order.purchaseOrderId === purchaseOrderId)
    .filter((order) => ['CONFIRMED', 'PARTIAL_CONFIRMED', 'PENDING_DELIVERY', 'PARTIAL_DELIVERED'].includes(order.poStatus))
    .map((order) => {
      const lines = listDeliverableLines(normalized, order.purchaseOrderId);
      return {
        ...order,
        deliverableLineCount: lines.length,
        totalAvailableDeliveryQty: round(lines.reduce((sum, line) => sum + Number(line.availableDeliveryQty || 0), 0))
      };
    })
    .filter((order) => order.totalAvailableDeliveryQty > 0);
}

export function listDeliverableLines(context, purchaseOrderId) {
  const normalized = normalizeContext(context);
  const detail = getPurchaseOrderDetail(normalized, purchaseOrderId);
  if (!detail) {
    return [];
  }
  return srmPurchaseOrderLines
    .filter((line) => line.purchaseOrderId === purchaseOrderId)
    .map((line) => ({
      ...line,
      availableDeliveryQty: round(Math.max(Number(line.confirmedQty || 0) - Number(line.plannedDeliveryQty || 0), 0))
    }))
    .filter((line) => line.availableDeliveryQty > 0);
}

export function emitDeliveryNoticeEvent(context, deliveryNoticeId, payload = {}) {
  const normalized = normalizeContext(context);
  const notice = findMutableNotice(normalized, deliveryNoticeId);
  const forceFail = Boolean(payload.forceFail);
  const status = forceFail ? 'SYNC_FAILED' : 'SYNCED';
  const record = {
    integrationLogId: `DIL-${deliveryNoticeId}-${Date.now()}`,
    tenantId: notice.tenantId,
    businessType: 'SRM_DELIVERY_NOTICE',
    businessId: deliveryNoticeId,
    businessNo: notice.deliveryNoticeNo,
    targetSystem: payload.targetSystem || notice.externalSystemCode || 'INTEGRATION_CENTER',
    eventCode: payload.eventCode || 'DeliveryNoticeSubmitted',
    eventName: payload.eventName || '送货通知已提交',
    integrationStatus: status,
    requestPayload: JSON.stringify(buildDeliveryEventPayload(notice)),
    responsePayload: forceFail ? '' : JSON.stringify({ accepted: true, externalBusinessId: `EXT-${Date.now()}` }),
    errorMessage: forceFail ? 'Preview 模拟外部系统临时不可用' : '',
    retryCount: 0,
    integrationTime: now(),
    operatorId: normalized.userId || '',
    operatorName: normalized.username || 'preview',
    createBy: normalized.username || 'preview',
    createTime: now(),
    updateBy: normalized.username || 'preview',
    updateTime: now(),
    delFlag: '0',
    remark: payload.remark || '标准事件模拟发送记录'
  };
  srmDeliveryIntegrationLogs.unshift(record);
  notice.integrationStatus = status;
  notice.deliveryStatus = forceFail ? 'EXTERNAL_RECEIVE_FAILED' : 'SENT_EXTERNAL';
  notice.externalBusinessId = forceFail ? notice.externalBusinessId : `EXT-${notice.deliveryNoticeNo}`;
  notice.updateBy = normalized.username || notice.updateBy;
  notice.updateTime = now();
  addChangeRecord(notice, 'EMIT_EVENT', '', notice.deliveryStatus, forceFail ? '事件发送失败' : '事件发送成功');
  return enrichIntegrationLog(record);
}

export function listDeliveryIntegrationRecords(context, deliveryNoticeId) {
  const detail = getDeliveryNoticeDetail(context, deliveryNoticeId);
  return detail ? detail.integrationRecords : [];
}

export function retryDeliveryIntegration(context, deliveryNoticeId) {
  const normalized = normalizeContext(context);
  const notice = findMutableNotice(normalized, deliveryNoticeId);
  const failed = srmDeliveryIntegrationLogs.find((item) => item.businessId === deliveryNoticeId && item.integrationStatus === 'SYNC_FAILED');
  const retryCount = Number(failed?.retryCount || 0) + 1;
  const record = {
    integrationLogId: `DIL-${deliveryNoticeId}-RETRY-${Date.now()}`,
    tenantId: notice.tenantId,
    businessType: 'SRM_DELIVERY_NOTICE',
    businessId: deliveryNoticeId,
    businessNo: notice.deliveryNoticeNo,
    targetSystem: failed?.targetSystem || notice.externalSystemCode || 'INTEGRATION_CENTER',
    eventCode: 'DeliveryNoticeSubmitted',
    eventName: '送货通知已提交',
    integrationStatus: 'RETRY_SUCCESS',
    requestPayload: JSON.stringify(buildDeliveryEventPayload(notice)),
    responsePayload: JSON.stringify({ accepted: true, retry: true, externalBusinessId: `EXT-RETRY-${Date.now()}` }),
    errorMessage: '',
    retryCount,
    integrationTime: now(),
    operatorId: normalized.userId || '',
    operatorName: normalized.username || 'preview',
    createBy: normalized.username || 'preview',
    createTime: now(),
    updateBy: normalized.username || 'preview',
    updateTime: now(),
    delFlag: '0',
    remark: 'Preview Mode 模拟失败后重试成功'
  };
  srmDeliveryIntegrationLogs.unshift(record);
  notice.integrationStatus = 'RETRY_SUCCESS';
  notice.deliveryStatus = 'SENT_EXTERNAL';
  notice.externalBusinessId = `EXT-RETRY-${notice.deliveryNoticeNo}`;
  notice.updateBy = normalized.username || notice.updateBy;
  notice.updateTime = now();
  addChangeRecord(notice, 'RETRY_EVENT', 'SYNC_FAILED', 'RETRY_SUCCESS', '标准交互事件重试成功');
  return enrichIntegrationLog(record);
}

export function listDeliveryChangeRecords(context, deliveryNoticeId = '') {
  const normalized = normalizeContext(context);
  return srmDeliveryChangeRecords
    .filter((item) => canSeeTenant(item.tenantId, normalized))
    .filter((item) => !deliveryNoticeId || item.deliveryNoticeId === deliveryNoticeId)
    .filter((item) => {
      const notice = srmDeliveryNotices.find((row) => row.deliveryNoticeId === item.deliveryNoticeId);
      return notice && canSeeNotice(notice, normalized);
    });
}

function seedDeliveryNotice(tenant, status, index) {
  const orders = srmPurchaseOrders.filter((order) =>
    order.tenantId === tenant.tenantId &&
    ['CONFIRMED', 'PARTIAL_CONFIRMED', 'PENDING_DELIVERY', 'PARTIAL_DELIVERED'].includes(order.poStatus)
  );
  const order = orders[index < 2 ? 0 : index % orders.length] || srmPurchaseOrders.find((item) => item.tenantId === tenant.tenantId);
  if (!order) {
    return;
  }
  const deliveryNoticeId = `DN-${tenant.tenantId}-${String(index + 1).padStart(3, '0')}`;
  const deliveryNoticeNo = `ASN-${tenant.code}-202607-${String(index + 1).padStart(3, '0')}`;
  const integrationStatus = integrationStatusForDelivery(status, index);
  const notice = {
    deliveryNoticeId,
    tenantId: tenant.tenantId,
    deliveryNoticeNo,
    supplierId: order.supplierId,
    supplierCode: order.supplierCode,
    supplierName: order.supplierName,
    purchaseOrderId: order.purchaseOrderId,
    purchaseOrderNo: order.poNo,
    factoryId: order.targetPlantId,
    factoryCode: order.targetPlantCode,
    receivingLocationId: order.targetWarehouseId,
    receivingLocationCode: order.targetWarehouseCode,
    expectedArrivalDate: addDays(order.requiredDeliveryDate, index),
    contactName: tenant.contact,
    contactPhone: tenant.phone,
    vehicleNo: `${tenant.carrierPrefix}${String(60000 + index)}`,
    logisticsNo: `LOG-${tenant.code}-202607-${String(index + 1).padStart(3, '0')}`,
    attachmentFileId: index % 3 === 0 ? `F-${tenant.code}-ASN-${index + 1}` : '',
    deliveryStatus: status,
    integrationStatus,
    externalSystemCode: index % 2 === 0 ? 'INTEGRATION_CENTER' : 'ERP_GATEWAY',
    externalBusinessId: ['SENT_EXTERNAL', 'FULFILLED'].includes(status) ? `EXT-${deliveryNoticeNo}` : '',
    sourceModule: 'SRM_PURCHASE_ORDER',
    sourceOrderId: order.purchaseOrderId,
    sourceOrderNo: order.poNo,
    createBy: supplierUserForTenant(tenant.tenantId),
    createTime: `2026-07-${String(16 + index).padStart(2, '0')} 09:20:00`,
    updateBy: supplierUserForTenant(tenant.tenantId),
    updateTime: `2026-07-${String(16 + index).padStart(2, '0')} 10:20:00`,
    delFlag: '0',
    remark: index < 2 ? '同一采购订单拆分多次交付演示' : 'SRM 独立送货通知演示数据'
  };
  srmDeliveryNotices.push(notice);

  srmPurchaseOrderLines
    .filter((line) => line.purchaseOrderId === order.purchaseOrderId)
    .slice(0, index === 3 ? 2 : 1)
    .forEach((line, lineIndex) => {
      const availableDeliveryQty = round(Math.max(Number(line.confirmedQty || 0) - Number(line.completedDeliveryQty || 0), 30));
      const currentDeliveryQty = round(Math.min(defaultDeliveryQty(availableDeliveryQty, lineIndex), availableDeliveryQty));
      srmDeliveryNoticeLines.push({
        deliveryNoticeLineId: `${deliveryNoticeId}-L${lineIndex + 1}`,
        tenantId: notice.tenantId,
        deliveryNoticeId,
        purchaseOrderLineId: line.purchaseOrderLineId,
        lineNo: line.lineNo,
        materialId: line.materialId,
        materialCode: line.materialCode,
        materialName: line.materialName,
        specification: line.materialSpec,
        unitId: line.unitId,
        unitCode: line.unitCode,
        orderQty: line.orderQty,
        confirmedQty: line.confirmedQty,
        availableDeliveryQty,
        currentDeliveryQty,
        completedQty: ['FULFILLED', 'PARTIAL_FULFILLED'].includes(status) ? currentDeliveryQty : 0,
        batchNo: `BATCH-${tenant.code}-${String(index + 1).padStart(3, '0')}-${lineIndex + 1}`,
        manageSnFlag: Boolean(lineIndex === 0),
        createBy: notice.createBy,
        createTime: notice.createTime,
        updateBy: notice.updateBy,
        updateTime: notice.updateTime,
        delFlag: '0',
        remark: ''
      });
    });
  addChangeRecord(notice, 'CREATE', '', 'DRAFT', '初始化送货通知演示数据');
  if (status !== 'DRAFT') {
    addChangeRecord(notice, 'SUBMIT', 'DRAFT', status, '初始化状态流演示数据');
    seedIntegrationLog(notice, integrationStatus, index);
  }
}

function seedIntegrationLog(notice, integrationStatus, index) {
  if (integrationStatus === 'NO_NEED') {
    return;
  }
  if (integrationStatus === 'RETRY_SUCCESS') {
    srmDeliveryIntegrationLogs.push({
      ...baseIntegrationLog(notice, 'SYNC_FAILED', index),
      integrationLogId: `DIL-${notice.deliveryNoticeId}-FAIL`,
      errorMessage: 'Preview 初始化：第一次模拟发送失败',
      retryCount: 0
    });
  }
  srmDeliveryIntegrationLogs.push(baseIntegrationLog(notice, integrationStatus, index));
}

function baseIntegrationLog(notice, integrationStatus, index) {
  return {
    integrationLogId: `DIL-${notice.deliveryNoticeId}-${integrationStatus}`,
    tenantId: notice.tenantId,
    businessType: 'SRM_DELIVERY_NOTICE',
    businessId: notice.deliveryNoticeId,
    businessNo: notice.deliveryNoticeNo,
    targetSystem: notice.externalSystemCode,
    eventCode: 'DeliveryNoticeSubmitted',
    eventName: '送货通知已提交',
    integrationStatus,
    requestPayload: JSON.stringify(buildDeliveryEventPayload(notice)),
    responsePayload: ['SYNCED', 'RETRY_SUCCESS'].includes(integrationStatus) ? JSON.stringify({ accepted: true }) : '',
    errorMessage: integrationStatus === 'SYNC_FAILED' ? 'Preview 模拟外部系统接收失败' : '',
    retryCount: integrationStatus === 'RETRY_SUCCESS' ? 1 : 0,
    integrationTime: `2026-07-${String(16 + index).padStart(2, '0')} 11:00:00`,
    operatorId: '',
    operatorName: notice.updateBy,
    createBy: notice.updateBy,
    createTime: notice.updateTime,
    updateBy: notice.updateBy,
    updateTime: notice.updateTime,
    delFlag: '0',
    remark: '标准事件模拟发送记录'
  };
}

function enrichDeliveryNotice(notice, withChildren = false) {
  const lines = srmDeliveryNoticeLines.filter((item) => item.deliveryNoticeId === notice.deliveryNoticeId);
  const integrationRecords = srmDeliveryIntegrationLogs
    .filter((item) => item.businessId === notice.deliveryNoticeId)
    .map(enrichIntegrationLog);
  const changeRecords = srmDeliveryChangeRecords.filter((item) => item.deliveryNoticeId === notice.deliveryNoticeId);
  return {
    ...notice,
    deliveryStatusName: deliveryNoticeStatusLabels[notice.deliveryStatus] || notice.deliveryStatus,
    integrationStatusName: deliveryIntegrationStatusLabels[notice.integrationStatus] || notice.integrationStatus,
    lineCount: lines.length,
    totalCurrentDeliveryQty: round(lines.reduce((sum, line) => sum + Number(line.currentDeliveryQty || 0), 0)),
    totalCompletedQty: round(lines.reduce((sum, line) => sum + Number(line.completedQty || 0), 0)),
    lines: withChildren ? lines : [],
    integrationRecords: withChildren ? integrationRecords : [],
    changeRecords: withChildren ? changeRecords : []
  };
}

function enrichIntegrationLog(log) {
  return {
    ...log,
    integrationStatusName: deliveryIntegrationStatusLabels[log.integrationStatus] || log.integrationStatus
  };
}

function updateDeliveryNoticeStatus(context, deliveryNoticeId, status, action, remark) {
  const normalized = normalizeContext(context);
  const notice = findMutableNotice(normalized, deliveryNoticeId);
  const before = notice.deliveryStatus;
  notice.deliveryStatus = status;
  notice.updateBy = normalized.username || notice.updateBy;
  notice.updateTime = now();
  addChangeRecord(notice, action, before, status, remark);
  return getDeliveryNoticeDetail(normalized, deliveryNoticeId);
}

function findMutableNotice(context, deliveryNoticeId) {
  const normalized = normalizeContext(context);
  const notice = srmDeliveryNotices.find((item) => item.deliveryNoticeId === deliveryNoticeId);
  if (!notice || !canSeeNotice(notice, normalized)) {
    throw Object.assign(new Error('Delivery notice not found or access denied'), { status: 404 });
  }
  return notice;
}

function applyPlannedDeliveryQty(notice) {
  srmDeliveryNoticeLines
    .filter((line) => line.deliveryNoticeId === notice.deliveryNoticeId)
    .forEach((noticeLine) => {
      const poLine = srmPurchaseOrderLines.find((line) => line.purchaseOrderLineId === noticeLine.purchaseOrderLineId);
      if (poLine) {
        poLine.plannedDeliveryQty = round(Math.min(Number(poLine.confirmedQty || 0), Number(poLine.plannedDeliveryQty || 0) + Number(noticeLine.currentDeliveryQty || 0)));
        poLine.updateBy = notice.updateBy;
        poLine.updateTime = notice.updateTime;
      }
    });
}

function addChangeRecord(notice, changeType, beforeValue, afterValue, remark) {
  srmDeliveryChangeRecords.unshift({
    changeRecordId: `DNCR-${notice.deliveryNoticeId}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    tenantId: notice.tenantId,
    deliveryNoticeId: notice.deliveryNoticeId,
    deliveryNoticeNo: notice.deliveryNoticeNo,
    changeType,
    beforeValue,
    afterValue,
    operator: notice.updateBy || notice.createBy,
    operateTime: now(),
    createBy: notice.updateBy || notice.createBy,
    createTime: now(),
    updateBy: notice.updateBy || notice.createBy,
    updateTime: now(),
    delFlag: '0',
    remark
  });
}

function buildDeliveryEventPayload(notice) {
  const lines = srmDeliveryNoticeLines.filter((line) => line.deliveryNoticeId === notice.deliveryNoticeId);
  return {
    tenant_id: notice.tenantId,
    delivery_notice_no: notice.deliveryNoticeNo,
    purchase_order_no: notice.purchaseOrderNo,
    supplier_code: notice.supplierCode,
    supplier_name: notice.supplierName,
    factory_code: notice.factoryCode,
    receiving_location_code: notice.receivingLocationCode,
    expected_arrival_date: notice.expectedArrivalDate,
    lines: lines.map((line) => ({
      material_code: line.materialCode,
      material_name: line.materialName,
      specification: line.specification,
      delivery_qty: line.currentDeliveryQty,
      unit_code: line.unitCode,
      batch_no: line.batchNo,
      manage_sn_flag: line.manageSnFlag
    }))
  };
}

function integrationStatusForDelivery(status, index) {
  if (status === 'DRAFT' || status === 'CANCELLED' || status === 'CLOSED') {
    return 'NO_NEED';
  }
  if (status === 'SUBMITTED' || status === 'CHANGED' || status === 'PENDING_EXTERNAL_RECEIVE') {
    return 'PENDING_SYNC';
  }
  if (status === 'EXTERNAL_RECEIVE_FAILED') {
    return 'SYNC_FAILED';
  }
  if (status === 'SENT_EXTERNAL' && index === 3) {
    return 'RETRY_SUCCESS';
  }
  return 'SYNCED';
}

function canSeeNotice(notice, context) {
  if (!canSeeTenant(notice.tenantId, context)) {
    return false;
  }
  return !isSupplierUser(context) || supplierIdsForContext(context).includes(notice.supplierId);
}

function canSeeTenant(tenantId, context) {
  return context.platformSuperAdmin || !context.tenantId || tenantId === context.tenantId;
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
    platformSuperAdmin: Boolean(context.platformSuperAdmin || user?.roleCodes?.includes('SUPER_ADMIN')),
    supplierOnly: Boolean(context.supplierOnly || user?.roleCodes?.includes('SUPPLIER'))
  };
}

function isSupplierUser(context) {
  return Boolean(context.supplierOnly || context.roleCodes.includes('SUPPLIER'));
}

function supplierUserForTenant(tenantId) {
  return users.find((item) => item.tenantId === tenantId && item.roleCodes.includes('SUPPLIER'))?.username || 'supplier';
}

function defaultDeliveryQty(availableDeliveryQty, index) {
  return Math.min(Number(availableDeliveryQty || 0), index === 0 ? 24 : 12);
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
