export const srmSupplierBindings = [
  { tenantId: 'T10001', username: 'alpha_supplier', supplierId: '111001' },
  { tenantId: 'T10001', username: 'alpha_supplier_qc', supplierId: '111001' },
  { tenantId: 'T10002', username: 'beta_supplier', supplierId: '121001' },
  { tenantId: 'T10002', username: 'beta_supplier_qc', supplierId: '121001' },
  { tenantId: 'T10002', username: 'beta_supplier_qc', supplierId: '121002' }
];

const summaryRows = [
  {
    tenantId: 'T10001',
    supplierId: null,
    pendingOrderConfirmCount: 8,
    pendingInquiryQuoteCount: 5,
    pendingDeliveryOrderCount: 12,
    pendingWmsSyncCount: 3,
    pendingReconciliationCount: 4,
    abnormalReceiptCount: 2,
    supplierCount: 38,
    monthlyPoAmount: 1285600.75
  },
  {
    tenantId: 'T10001',
    supplierId: '111001',
    pendingOrderConfirmCount: 3,
    pendingInquiryQuoteCount: 2,
    pendingDeliveryOrderCount: 4,
    pendingWmsSyncCount: 1,
    pendingReconciliationCount: 1,
    abnormalReceiptCount: 1,
    supplierCount: 1,
    monthlyPoAmount: 386000.5
  },
  {
    tenantId: 'T10002',
    supplierId: null,
    pendingOrderConfirmCount: 4,
    pendingInquiryQuoteCount: 2,
    pendingDeliveryOrderCount: 6,
    pendingWmsSyncCount: 1,
    pendingReconciliationCount: 2,
    abnormalReceiptCount: 1,
    supplierCount: 21,
    monthlyPoAmount: 745200
  },
  {
    tenantId: 'T10002',
    supplierId: '121001',
    pendingOrderConfirmCount: 1,
    pendingInquiryQuoteCount: 1,
    pendingDeliveryOrderCount: 2,
    pendingWmsSyncCount: 0,
    pendingReconciliationCount: 1,
    abnormalReceiptCount: 0,
    supplierCount: 1,
    monthlyPoAmount: 185600
  }
];

const orderStatusRows = [
  { tenantId: 'T10001', supplierId: null, statusCode: 'SUPPLIER_CONFIRMING', statusName: '待供应商确认', count: 8 },
  { tenantId: 'T10001', supplierId: null, statusCode: 'CONFIRMED', statusName: '已确认', count: 16 },
  { tenantId: 'T10001', supplierId: null, statusCode: 'DELIVERING', statusName: '送货中', count: 12 },
  { tenantId: 'T10001', supplierId: null, statusCode: 'RECEIVING', statusName: '收货中', count: 7 },
  { tenantId: 'T10001', supplierId: null, statusCode: 'COMPLETED', statusName: '已完成', count: 24 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'SUPPLIER_CONFIRMING', statusName: '待供应商确认', count: 3 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'CONFIRMED', statusName: '已确认', count: 5 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'DELIVERING', statusName: '送货中', count: 4 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'COMPLETED', statusName: '已完成', count: 9 },
  { tenantId: 'T10002', supplierId: null, statusCode: 'SUPPLIER_CONFIRMING', statusName: '待供应商确认', count: 4 },
  { tenantId: 'T10002', supplierId: null, statusCode: 'CONFIRMED', statusName: '已确认', count: 11 },
  { tenantId: 'T10002', supplierId: null, statusCode: 'DELIVERING', statusName: '送货中', count: 6 },
  { tenantId: 'T10002', supplierId: null, statusCode: 'COMPLETED', statusName: '已完成', count: 17 },
  { tenantId: 'T10002', supplierId: '121001', statusCode: 'SUPPLIER_CONFIRMING', statusName: '待供应商确认', count: 1 },
  { tenantId: 'T10002', supplierId: '121001', statusCode: 'DELIVERING', statusName: '送货中', count: 2 },
  { tenantId: 'T10002', supplierId: '121001', statusCode: 'COMPLETED', statusName: '已完成', count: 6 }
];

const deliveryStatusRows = [
  { tenantId: 'T10001', supplierId: null, statusCode: 'SUBMITTED', statusName: '已提交', count: 6 },
  { tenantId: 'T10001', supplierId: null, statusCode: 'SYNCING_WMS', statusName: '同步 WMS 中', count: 3 },
  { tenantId: 'T10001', supplierId: null, statusCode: 'SYNCED_WMS', statusName: '已同步 WMS', count: 9 },
  { tenantId: 'T10001', supplierId: null, statusCode: 'RECEIVED', statusName: '已收货', count: 18 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'SUBMITTED', statusName: '已提交', count: 2 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'SYNCING_WMS', statusName: '同步 WMS 中', count: 1 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'SYNCED_WMS', statusName: '已同步 WMS', count: 3 },
  { tenantId: 'T10001', supplierId: '111001', statusCode: 'RECEIVED', statusName: '已收货', count: 7 },
  { tenantId: 'T10002', supplierId: null, statusCode: 'SUBMITTED', statusName: '已提交', count: 3 },
  { tenantId: 'T10002', supplierId: null, statusCode: 'SYNCED_WMS', statusName: '已同步 WMS', count: 5 },
  { tenantId: 'T10002', supplierId: null, statusCode: 'RECEIVED', statusName: '已收货', count: 12 },
  { tenantId: 'T10002', supplierId: '121001', statusCode: 'SUBMITTED', statusName: '已提交', count: 1 },
  { tenantId: 'T10002', supplierId: '121001', statusCode: 'SYNCED_WMS', statusName: '已同步 WMS', count: 2 },
  { tenantId: 'T10002', supplierId: '121001', statusCode: 'RECEIVED', statusName: '已收货', count: 5 }
];

const recentOrders = [
  { tenantId: 'T10001', supplierId: '111001', orderNo: 'PO-A202607070001', supplierName: 'CATL 电芯供应商', amount: 186000.5, status: 'SUPPLIER_CONFIRMING', confirmStatus: 'PENDING', deliveryDate: '2026-07-12' },
  { tenantId: 'T10001', supplierId: '111002', orderNo: 'PO-A202607070002', supplierName: 'DHL 仓储物流', amount: 42800, status: 'CONFIRMED', confirmStatus: 'CONFIRMED', deliveryDate: '2026-07-10' },
  { tenantId: 'T10001', supplierId: '111001', orderNo: 'PO-A202607060021', supplierName: 'CATL 电芯供应商', amount: 200000, status: 'DELIVERING', confirmStatus: 'CONFIRMED', deliveryDate: '2026-07-09' },
  { tenantId: 'T10002', supplierId: '121001', orderNo: 'PO-B202607070008', supplierName: 'CATL 华南供应商', amount: 185600, status: 'SUPPLIER_CONFIRMING', confirmStatus: 'PENDING', deliveryDate: '2026-07-14' },
  { tenantId: 'T10002', supplierId: '121001', orderNo: 'PO-B202607060011', supplierName: 'CATL 华南供应商', amount: 96000, status: 'DELIVERING', confirmStatus: 'CONFIRMED', deliveryDate: '2026-07-11' }
];

const recentDeliveries = [
  { tenantId: 'T10001', supplierId: '111001', deliveryNo: 'ASN-A202607070001', orderNo: 'PO-A202607060021', supplierName: 'CATL 电芯供应商', expectedArrivalTime: '2026-07-09 09:30', status: 'SYNCING_WMS', wmsSyncStatus: 'FAILED' },
  { tenantId: 'T10001', supplierId: '111002', deliveryNo: 'ASN-A202607070002', orderNo: 'PO-A202607070002', supplierName: 'DHL 仓储物流', expectedArrivalTime: '2026-07-10 14:00', status: 'SYNCED_WMS', wmsSyncStatus: 'SUCCESS' },
  { tenantId: 'T10001', supplierId: '111001', deliveryNo: 'ASN-A202607060015', orderNo: 'PO-A202607050018', supplierName: 'CATL 电芯供应商', expectedArrivalTime: '2026-07-08 10:00', status: 'RECEIVED', wmsSyncStatus: 'SUCCESS' },
  { tenantId: 'T10002', supplierId: '121001', deliveryNo: 'ASN-B202607070006', orderNo: 'PO-B202607060011', supplierName: 'CATL 华南供应商', expectedArrivalTime: '2026-07-11 13:30', status: 'SYNCED_WMS', wmsSyncStatus: 'SUCCESS' },
  { tenantId: 'T10002', supplierId: '121001', deliveryNo: 'ASN-B202607060004', orderNo: 'PO-B202607050007', supplierName: 'CATL 华南供应商', expectedArrivalTime: '2026-07-08 15:20', status: 'RECEIVED', wmsSyncStatus: 'SUCCESS' }
];

const alerts = [
  { tenantId: 'T10001', supplierId: '111001', alertType: 'WMS_SYNC_FAILED', severity: 'HIGH', title: '送货单 ASN-A202607070001 同步 WMS 失败', owner: 'alpha_warehouse', createdAt: '2026-07-07 15:10' },
  { tenantId: 'T10001', supplierId: '111001', alertType: 'RECEIPT_EXCEPTION', severity: 'MEDIUM', title: 'PO-A202607060021 收货数量存在差异', owner: 'alpha_buyer', createdAt: '2026-07-07 11:35' },
  { tenantId: 'T10001', supplierId: '111002', alertType: 'QUALIFICATION_EXPIRE', severity: 'LOW', title: 'DHL 仓储物流道路运输资质 30 天内到期', owner: 'alpha_admin', createdAt: '2026-07-06 09:00' },
  { tenantId: 'T10002', supplierId: '121001', alertType: 'ORDER_CONFIRM_TIMEOUT', severity: 'MEDIUM', title: 'PO-B202607070008 已超过 24 小时未确认', owner: 'beta_buyer', createdAt: '2026-07-07 10:20' }
];

export function getSrmDashboardDataForSession(session) {
  return getSrmDashboardData({
    tenantId: session.user.tenantId,
    username: session.user.username,
    platformSuperAdmin: session.user.platformSuperAdmin || session.user.roleCodes.includes('SUPER_ADMIN'),
    supplierOnly: session.user.roleCodes.includes('SUPPLIER')
  });
}

export function getSrmDashboardData(context) {
  const tenantId = context.platformSuperAdmin && !context.tenantId ? 'T10001' : context.tenantId;
  const allowedSupplierIds = supplierIdsForContext({ ...context, tenantId });

  return {
    tenantId,
    supplierIds: allowedSupplierIds,
    summary: firstAggregateScoped(summaryRows, tenantId, allowedSupplierIds) || emptySummary(tenantId),
    orderStatus: aggregateScopedRows(orderStatusRows, tenantId, allowedSupplierIds),
    deliveryStatus: aggregateScopedRows(deliveryStatusRows, tenantId, allowedSupplierIds),
    recentOrders: scopedRows(recentOrders, tenantId, allowedSupplierIds),
    recentDeliveries: scopedRows(recentDeliveries, tenantId, allowedSupplierIds),
    alerts: scopedRows(alerts, tenantId, allowedSupplierIds)
  };
}

export function getSrmDashboardPart(part, context) {
  const dashboard = getSrmDashboardData(context);
  return dashboard[part];
}

function supplierIdsForContext(context) {
  if (!context.supplierOnly && !String(context.username || '').includes('_supplier')) {
    return [];
  }
  return srmSupplierBindings
    .filter((binding) => binding.tenantId === context.tenantId && binding.username === context.username)
    .map((binding) => binding.supplierId);
}

function scopedRows(rows, tenantId, supplierIds) {
  return rows.filter((row) => {
    const tenantMatched = !tenantId || row.tenantId === tenantId;
    const supplierMatched = !supplierIds.length || supplierIds.includes(row.supplierId);
    return tenantMatched && supplierMatched;
  });
}

function aggregateScopedRows(rows, tenantId, supplierIds) {
  return rows.filter((row) => {
    const tenantMatched = !tenantId || row.tenantId === tenantId;
    const supplierMatched = supplierIds.length ? supplierIds.includes(row.supplierId) : row.supplierId == null;
    return tenantMatched && supplierMatched;
  });
}

function firstAggregateScoped(rows, tenantId, supplierIds) {
  return aggregateScopedRows(rows, tenantId, supplierIds)[0];
}

function emptySummary(tenantId) {
  return {
    tenantId,
    supplierId: null,
    pendingOrderConfirmCount: 0,
    pendingInquiryQuoteCount: 0,
    pendingDeliveryOrderCount: 0,
    pendingWmsSyncCount: 0,
    pendingReconciliationCount: 0,
    abnormalReceiptCount: 0,
    supplierCount: 0,
    monthlyPoAmount: 0
  };
}
