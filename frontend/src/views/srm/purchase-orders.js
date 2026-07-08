import {
  cancelPurchaseOrder,
  closePurchaseOrder,
  confirmPurchaseOrder,
  createPurchaseOrder,
  emitPurchaseOrderEvent,
  getPurchaseOrderDetail,
  integrationStatusLabels,
  listOrderChangeRecords,
  listOrderConfirms,
  listPurchaseOrders,
  orderConfirmStatusLabels,
  publishPurchaseOrder,
  purchaseOrderStatusLabels,
  rejectPurchaseOrder
} from '../../adapters/srm/purchase-order-data.js';
import { paginateRows, renderPagination } from '../../utils/pagination.js';

const selectedOrders = new Map();
const selectedConfirms = new Map();

export function renderPurchaseOrderPage(session) {
  const rows = listPurchaseOrders(session);
  const page = paginateRows('srm.purchaseOrders', rows);
  const stats = purchaseOrderStats(rows);

  return `
    ${pageHead('采购订单', 'SRM 独立采购订单对象，可由价格对比结果生成，也可手工创建；不依赖 WMS，不强制生成 WMS 单据。', session)}
    <section class="srm-metric-grid">
      ${metric('采购订单', stats.total, '当前可见范围')}
      ${metric('待确认', stats.pendingConfirm, '供应商门户待处理')}
      ${metric('已确认/部分', stats.confirmed, '可进入 SRM 交付协同')}
      ${metric('通用事件', stats.integrationPending, '集成中心待处理')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>新建采购订单</h3>
        <span>Preview Mode</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-po-action="new-order">新建采购订单</button>
        <span class="muted-text">自动选择当前租户已准入供应商、2 行 MDM 物料、目标工厂和收货仓库。</span>
      </div>
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>采购订单列表</h3>
        <span>${rows.length} 单</span>
      </div>
      ${toolbar(['订单号', '供应商', '订单状态', '交期', '创建时间', '订单来源'])}
      ${table(['订单号', '供应商', '来源', '状态', '确认', '交期', '含税金额', '交互', '操作'], page.rows.map((item) => [
        item.poNo,
        item.supplierName,
        sourceLabel(item.sourceType),
        statusBadge(item.poStatus, item.poStatusName),
        statusBadge(item.confirmStatus, item.confirmStatusName),
        item.requiredDeliveryDate,
        money(item.totalTaxIncludedAmount),
        statusBadge(item.integrationStatus, item.integrationStatusName),
        actionButtons([
          ['详情', 'select-order', item.purchaseOrderId],
          ['发布', 'publish-order', item.purchaseOrderId],
          ['取消', 'cancel-order', item.purchaseOrderId],
          ['关闭', 'close-order', item.purchaseOrderId],
          ['发事件', 'emit-event', item.purchaseOrderId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderOrderConfirmPage(session) {
  const rows = listOrderConfirms(session);
  const page = paginateRows('srm.orderConfirms', rows);
  const stats = confirmStats(rows);

  return `
    ${pageHead('供应商订单确认', '供应商用户只能查看和确认自己绑定 supplier_id 的采购订单；采购员可查看本租户确认结果。', session)}
    <section class="srm-metric-grid">
      ${metric('确认记录', stats.total, '当前可见范围')}
      ${metric('待确认', stats.pending, '供应商待处理')}
      ${metric('已接受', stats.accepted, '全部接受')}
      ${metric('部分/拒绝', stats.exception, '需采购关注')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>订单确认列表</h3>
        <span>${rows.length} 条</span>
      </div>
      ${table(['采购订单', '供应商', '订单状态', '确认状态', '确认数量', '预计交货', '确认人', '操作'], page.rows.map((item) => [
        item.poNo,
        item.supplierName,
        statusBadge(item.poStatus, item.poStatusName),
        statusBadge(item.confirmStatus, item.confirmStatusName),
        item.confirmedQty,
        item.expectedDeliveryDate,
        item.confirmBy || '-',
        actionButtons([
          ['查看', 'select-confirm', item.confirmId],
          ['接受', 'accept-order', item.purchaseOrderId],
          ['部分接受', 'partial-order', item.purchaseOrderId],
          ['拒绝', 'reject-order', item.purchaseOrderId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderOrderChangeRecordPage(session) {
  const orders = listPurchaseOrders(session);
  const rows = orders.flatMap((order) => listOrderChangeRecords(session, order.purchaseOrderId).map((record) => ({
    ...record,
    purchaseOrderId: order.purchaseOrderId,
    poNo: order.poNo,
    supplierName: order.supplierName,
    poStatusName: order.poStatusName
  })));
  const page = paginateRows('srm.orderChangeRecords', rows);

  return `
    ${pageHead('订单变更记录', '记录 SRM 采购订单创建、发布、确认、取消、关闭等关键动作，按 tenant_id 与 supplier_id 隔离。', session)}
    <section class="section-block">
      <div class="section-title">
        <h3>订单变更记录列表</h3>
        <span>${rows.length} 条</span>
      </div>
      ${table(['采购订单', '供应商', '订单状态', '动作', '变更前', '变更后', '操作人', '时间', '说明', '操作'], page.rows.map((item) => [
        item.poNo,
        item.supplierName,
        item.poStatusName,
        item.changeType,
        item.beforeValue || '-',
        item.afterValue || '-',
        item.operator,
        item.operateTime,
        item.remark || '-',
        actionButtons([['查看记录', 'select-order', item.purchaseOrderId]])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderPurchaseOrderDetailPage(session, purchaseOrderId) {
  const detail = getPurchaseOrderDetail(session, purchaseOrderId) || selectedOrder(session, listPurchaseOrders(session));
  return detail ? `
    ${pageHead('采购订单详情', '采购订单详情独立页面，列表页不再平铺订单明细。', session)}
    ${backAction('/srm/purchase-orders/list')}
    ${renderPurchaseOrderDetail(detail)}
  ` : emptyBlock('采购订单详情', '当前账号暂无可见采购订单。');
}

export function renderOrderConfirmDetailPage(session, confirmId) {
  const rows = listOrderConfirms(session);
  const confirm = rows.find((item) => item.confirmId === confirmId) || selectedConfirm(session, rows);
  return confirm ? `
    ${pageHead('订单确认详情', '供应商确认详情独立页面，列表页不再平铺确认详情。', session)}
    ${backAction('/srm/order-confirms/list')}
    ${renderConfirmDetail(confirm)}
  ` : emptyBlock('订单确认详情', '当前账号暂无可见确认记录。');
}

export function renderOrderChangeRecordDetailPage(session, purchaseOrderId) {
  const detail = getPurchaseOrderDetail(session, purchaseOrderId) || selectedOrder(session, listPurchaseOrders(session));
  const rows = detail ? listOrderChangeRecords(session, detail.purchaseOrderId) : [];
  return detail ? `
    ${pageHead('订单变更记录详情', '订单变更记录独立页面，展示操作记录与对外交互记录。', session)}
    ${backAction('/srm/order-change-records/list')}
    <section class="section-block">
      <div class="section-title">
        <h3>${detail.poNo} · 变更记录</h3>
        <span>${rows.length} 条</span>
      </div>
      ${table(['动作', '变更前', '变更后', '操作人', '时间', '说明'], rows.map((item) => [
        item.changeType,
        item.beforeValue || '-',
        item.afterValue || '-',
        item.operator,
        item.operateTime,
        item.remark || '-'
      ]))}
    </section>
    ${renderIntegrationSection(detail)}
  ` : emptyBlock('订单变更记录详情', '当前账号暂无可见采购订单。');
}

export function handleSrmPurchaseOrderAction(event, session) {
  const actionButton = event.target.closest('[data-srm-po-action]');
  if (!actionButton || !session) {
    return false;
  }

  const action = actionButton.dataset.srmPoAction;
  const purchaseOrderId = actionButton.dataset.purchaseOrderId;
  const confirmId = actionButton.dataset.confirmId;

  try {
    if (action === 'new-order') {
      const created = createPurchaseOrder(session);
      selectedOrders.set(session.user.username, created.purchaseOrderId);
      return true;
    }
    if (action === 'select-order') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      return true;
    }
    if (action === 'publish-order') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      publishPurchaseOrder(session, purchaseOrderId);
      return true;
    }
    if (action === 'cancel-order') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      cancelPurchaseOrder(session, purchaseOrderId);
      return true;
    }
    if (action === 'close-order') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      closePurchaseOrder(session, purchaseOrderId);
      return true;
    }
    if (action === 'emit-event') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      emitPurchaseOrderEvent(session, purchaseOrderId, {
        eventType: 'PurchaseOrderPublished',
        eventPayloadSummary: 'Preview 手动发出通用采购订单事件。'
      });
      return true;
    }
    if (action === 'select-confirm') {
      selectedConfirms.set(session.user.username, confirmId);
      return true;
    }
    if (action === 'accept-order') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      confirmPurchaseOrder(session, purchaseOrderId, { confirmStatus: 'ACCEPTED', confirmRemark: 'Preview 供应商接受全部订单。' });
      return true;
    }
    if (action === 'partial-order') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      confirmPurchaseOrder(session, purchaseOrderId, { confirmStatus: 'PARTIAL_ACCEPTED', confirmRemark: 'Preview 供应商部分接受。' });
      return true;
    }
    if (action === 'reject-order') {
      selectedOrders.set(session.user.username, purchaseOrderId);
      rejectPurchaseOrder(session, purchaseOrderId, { confirmRemark: 'Preview 供应商拒绝订单。' });
      return true;
    }
  } catch (error) {
    console.warn(error.message);
    return true;
  }

  return false;
}

function selectedOrder(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedOrders.get(session.user.username);
  const fallback = rows.find((item) => item.purchaseOrderId === selectedId) || rows[0];
  return getPurchaseOrderDetail(session, fallback.purchaseOrderId);
}

function selectedConfirm(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedConfirms.get(session.user.username);
  return rows.find((item) => item.confirmId === selectedId) || rows[0];
}

function renderPurchaseOrderDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>采购订单详情</h3>
        <span>${detail.poNo}</span>
      </div>
      <div class="detail-grid">
        ${field('供应商', `${detail.supplierCode} ${detail.supplierName}`)}
        ${field('订单状态', statusBadge(detail.poStatus, detail.poStatusName))}
        ${field('确认状态', statusBadge(detail.confirmStatus, detail.confirmStatusName))}
        ${field('订单来源', sourceLabel(detail.sourceType))}
        ${field('目标工厂', `${detail.targetPlantCode} ${detail.targetPlantName}`)}
        ${field('仓库/收货地点', `${detail.targetWarehouseCode} ${detail.targetWarehouseName}`)}
        ${field('收货地址', detail.receiveAddress)}
        ${field('对外交互', statusBadge(detail.integrationStatus, detail.integrationStatusName))}
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-po-action="publish-order" data-purchase-order-id="${detail.purchaseOrderId}">发布采购订单</button>
        <button class="ghost-button" data-srm-po-action="emit-event" data-purchase-order-id="${detail.purchaseOrderId}">发出通用事件</button>
      </div>
      ${table(['行号', '物料', '规格', '订单数量', '已确认', '已计划交付', '已完成交付', '单价', '税率', '含税金额', '交期'], detail.lines.map((item) => [
        item.lineNo,
        `${item.materialCode}<br>${item.materialName}`,
        item.materialSpec,
        item.orderQty,
        item.confirmedQty,
        item.plannedDeliveryQty,
        item.completedDeliveryQty,
        money(item.unitPrice),
        `${Math.round(Number(item.taxRate || 0) * 100)}%`,
        money(item.taxIncludedAmount),
        item.deliveryDate
      ]))}
    </section>
    ${renderSourceSection(detail)}
    ${renderConfirmRecords(detail)}
    ${renderChangeRecords(detail)}
    ${renderIntegrationSection(detail)}
  `;
}

function renderChangeRecords(detail) {
  return `
    <section class="section-block" id="change-records">
      <div class="section-title">
        <h3>变更记录</h3>
        <span>${detail.changeRecords.length} 条</span>
      </div>
      ${table(['动作', '变更前', '变更后', '操作人', '时间', '说明'], detail.changeRecords.map((item) => [
        item.changeType,
        item.beforeValue || '-',
        item.afterValue || '-',
        item.operator,
        item.operateTime,
        item.remark || '-'
      ]))}
    </section>
  `;
}

function renderSourceSection(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>来源追溯</h3>
        <span>${detail.source.sourceTypeName}</span>
      </div>
      ${table(['来源类型', '询价单', '报价单', '价格对比', '说明'], [[
        detail.source.sourceTypeName,
        detail.source.sourceInquiryNo || '-',
        detail.source.sourceQuotationId || '-',
        detail.source.sourcePriceCompareId || '-',
        detail.source.description
      ]])}
    </section>
  `;
}

function renderConfirmRecords(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>订单确认记录</h3>
        <span>${detail.confirmRecords.length} 条</span>
      </div>
      ${table(['供应商', '确认状态', '确认数量', '预计交货', '确认人', '确认时间', '备注'], detail.confirmRecords.map((item) => [
        item.supplierName,
        statusBadge(item.confirmStatus, item.confirmStatusName),
        item.confirmedQty,
        item.expectedDeliveryDate,
        item.confirmBy || '-',
        item.confirmTime || '-',
        item.confirmRemark || '-'
      ]))}
    </section>
  `;
}

function renderIntegrationSection(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>对外交互记录</h3>
        <span>通用事件，不绑定 WMS</span>
      </div>
      ${table(['事件类型', '目标系统', '状态', '发起人', '时间', '摘要'], detail.events.map((item) => [
        item.eventType,
        item.targetSystem,
        statusBadge(item.integrationStatus, integrationStatusLabels[item.integrationStatus]),
        item.emitBy,
        item.emitTime,
        item.eventPayloadSummary
      ]))}
    </section>
  `;
}

function renderConfirmDetail(confirm) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>供应商确认详情</h3>
        <span>${confirm.poNo}</span>
      </div>
      <div class="detail-grid">
        ${field('供应商', `${confirm.supplierCode} ${confirm.supplierName}`)}
        ${field('确认状态', statusBadge(confirm.confirmStatus, confirm.confirmStatusName))}
        ${field('确认数量', confirm.confirmedQty)}
        ${field('预计交货日期', confirm.expectedDeliveryDate)}
        ${field('确认人', confirm.confirmBy || '-')}
        ${field('确认备注', confirm.confirmRemark || '-')}
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-po-action="accept-order" data-purchase-order-id="${confirm.purchaseOrderId}">接受</button>
        <button class="ghost-button" data-srm-po-action="partial-order" data-purchase-order-id="${confirm.purchaseOrderId}">部分接受</button>
        <button class="ghost-button" data-srm-po-action="reject-order" data-purchase-order-id="${confirm.purchaseOrderId}">拒绝</button>
      </div>
    </section>
  `;
}

function purchaseOrderStats(rows) {
  return {
    total: rows.length,
    pendingConfirm: rows.filter((item) => item.poStatus === 'PENDING_CONFIRM').length,
    confirmed: rows.filter((item) => ['CONFIRMED', 'PARTIAL_CONFIRMED', 'PENDING_DELIVERY'].includes(item.poStatus)).length,
    integrationPending: rows.filter((item) => item.integrationStatus === 'PENDING_SYNC').length
  };
}

function confirmStats(rows) {
  return {
    total: rows.length,
    pending: rows.filter((item) => item.confirmStatus === 'PENDING').length,
    accepted: rows.filter((item) => item.confirmStatus === 'ACCEPTED').length,
    exception: rows.filter((item) => ['PARTIAL_ACCEPTED', 'REJECTED'].includes(item.confirmStatus)).length
  };
}

function pageHead(title, description, session) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">SRM Purchase Order</p>
        <h2>${title}</h2>
        <p>${description}</p>
      </div>
      <div class="module-tag">SRM · ${session.user.tenantCode || 'PLATFORM'}</div>
    </section>
  `;
}

function metric(label, value, hint) {
  return `
    <article class="module-card srm-metric-card">
      <span>${label}</span>
      <h3>${value}</h3>
      <p>${hint}</p>
    </article>
  `;
}

function toolbar(labels) {
  return `
    <div class="toolbar">
      ${labels.map((label) => `<label>${label}<input value="" placeholder="查询条件" /></label>`).join('')}
      <button class="ghost-button" type="button">查询</button>
      <button class="ghost-button" type="button">重置</button>
    </div>
  `;
}

function table(headers, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr></thead>
        <tbody>
          ${rows.length ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${headers.length}">暂无数据</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function actionButtons(actions) {
  return `<div class="table-actions">${actions.map(([label, action, id]) => {
    const key = action === 'select-confirm' ? 'confirm-id' : 'purchase-order-id';
    return `<button class="table-action" data-srm-po-action="${action}" data-${key}="${id}">${label}</button>`;
  }).join('')}</div>`;
}

function backAction(path) {
  return `<div class="action-row"><button class="ghost-button" data-route="${path}">返回列表</button></div>`;
}

function field(label, value) {
  return `
    <div class="detail-field">
      <span>${label}</span>
      <strong>${value || '-'}</strong>
    </div>
  `;
}

function emptyBlock(title, description) {
  return `
    <section class="section-block">
      <div class="section-title"><h3>${title}</h3></div>
      <div class="empty-state">${description}</div>
    </section>
  `;
}

function sourceLabel(sourceType) {
  return sourceType === 'PRICE_COMPARE' ? '价格对比生成' : '手工创建';
}

function money(value) {
  return Number(value || 0).toLocaleString('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 2
  });
}

function statusBadge(status, label = status) {
  const normalized = String(status || '').toUpperCase();
  const ok = ['CONFIRMED', 'PENDING_DELIVERY', 'ACCEPTED', 'SYNCED', 'NO_NEED', 'CLOSED'].includes(normalized);
  const warn = ['DRAFT', 'PUBLISHED', 'PENDING_CONFIRM', 'PARTIAL_CONFIRMED', 'PARTIAL_ACCEPTED', 'PENDING_SYNC', 'PARTIAL_DELIVERED'].includes(normalized);
  const off = ['REJECTED', 'CANCELLED', 'SYNC_FAILED'].includes(normalized);
  return `<span class="badge ${ok ? 'ok' : warn ? 'warn' : off ? 'off' : 'info'}">${label || status}</span>`;
}

export { purchaseOrderStatusLabels, orderConfirmStatusLabels };
