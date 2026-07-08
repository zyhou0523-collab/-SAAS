import {
  cancelDeliveryNotice,
  closeDeliveryNotice,
  createDeliveryNotice,
  deliveryIntegrationStatusLabels,
  deliveryNoticeStatusLabels,
  emitDeliveryNoticeEvent,
  getDeliveryNoticeDetail,
  listDeliverableLines,
  listDeliverableOrders,
  listDeliveryChangeRecords,
  listDeliveryIntegrationRecords,
  listDeliveryNotices,
  retryDeliveryIntegration,
  submitDeliveryNotice
} from '../../adapters/srm/delivery-notice-data.js';
import { paginateRows, renderPagination } from '../../utils/pagination.js';

const selectedNotices = new Map();

export function renderDeliveryNoticePage(session) {
  const rows = listDeliveryNotices(session);
  const page = paginateRows('srm.deliveryNotices', rows);
  const deliverableOrders = listDeliverableOrders(session);
  const stats = deliveryStats(rows);

  return `
    ${pageHead('供应商送货通知 / ASN', 'SRM 独立履约协同对象，来源于已确认采购订单；仅记录交付计划、送货通知和标准交互事件，不执行收货、上架或库存处理。', session)}
    <section class="srm-metric-grid">
      ${metric('送货通知', stats.total, '当前账号可见范围')}
      ${metric('待提交/待交互', stats.pending, '供应商或集成中心待处理')}
      ${metric('发送失败', stats.failed, '可模拟重试成功')}
      ${metric('可交付订单', deliverableOrders.length, '已确认且仍有剩余可交付数量')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>新建送货通知</h3>
        <span>Preview Mode</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-delivery-action="new-notice">基于采购订单新建</button>
        <span class="muted-text">自动选择当前租户、当前供应商范围内第一张可交付采购订单，并带出物料、工厂、收货地点和剩余可交付数量。</span>
      </div>
      ${renderDeliverableOrders(deliverableOrders)}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>送货通知列表</h3>
        <span>${rows.length} 单</span>
      </div>
      ${toolbar(['通知单号', '采购订单', '供应商', '状态', '对外交互'])}
      ${table(['通知单号', '采购订单', '供应商', '预计到货', '数量', '状态', '对外交互', '操作'], page.rows.map((item) => [
        item.deliveryNoticeNo,
        item.purchaseOrderNo,
        item.supplierName,
        item.expectedArrivalDate,
        item.totalCurrentDeliveryQty,
        statusBadge(item.deliveryStatus, item.deliveryStatusName),
        statusBadge(item.integrationStatus, item.integrationStatusName),
        actionButtons([
          ['详情', 'select-notice', item.deliveryNoticeId],
          ['提交', 'submit-notice', item.deliveryNoticeId],
          ['发事件', 'emit-event', item.deliveryNoticeId],
          ['模拟失败', 'emit-failed-event', item.deliveryNoticeId],
          ['重试', 'retry-integration', item.deliveryNoticeId],
          ['取消', 'cancel-notice', item.deliveryNoticeId],
          ['关闭', 'close-notice', item.deliveryNoticeId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderDeliveryIntegrationPage(session) {
  const rows = listDeliveryNotices(session);
  const page = paginateRows('srm.deliveryIntegrationRecords', rows);

  return `
    ${pageHead('对外交互记录', '记录 SRM 送货通知标准事件的模拟发送、失败和重试结果；目标系统由集成中心或客户授权模块决定，不在 SRM 内写死。', session)}
    <section class="section-block">
      <div class="section-title">
        <h3>送货通知选择</h3>
        <span>${rows.length} 单</span>
      </div>
      ${table(['通知单号', '采购订单', '供应商', '状态', '交互状态', '操作'], page.rows.map((item) => [
        item.deliveryNoticeNo,
        item.purchaseOrderNo,
        item.supplierName,
        statusBadge(item.deliveryStatus, item.deliveryStatusName),
        statusBadge(item.integrationStatus, item.integrationStatusName),
        actionButtons([
          ['查看记录', 'select-notice', item.deliveryNoticeId],
          ['发事件', 'emit-event', item.deliveryNoticeId],
          ['重试', 'retry-integration', item.deliveryNoticeId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderDeliveryNoticeDetailPage(session, deliveryNoticeId) {
  const detail = getDeliveryNoticeDetail(session, deliveryNoticeId) || selectedNotice(session, listDeliveryNotices(session));
  return detail ? `
    ${pageHead('送货通知详情', '送货通知详情独立页面，列表页不再平铺送货明细。', session)}
    ${backAction('/srm/delivery-notices/list')}
    ${renderDeliveryNoticeDetail(detail, session)}
  ` : emptyBlock('送货通知详情', '当前账号暂无可见送货通知。');
}

export function renderDeliveryIntegrationDetailPage(session, deliveryNoticeId) {
  const detail = getDeliveryNoticeDetail(session, deliveryNoticeId) || selectedNotice(session, listDeliveryNotices(session));
  const records = detail ? listDeliveryIntegrationRecords(session, detail.deliveryNoticeId) : [];
  return detail ? `
    ${pageHead('对外交互记录详情', '对外交互记录独立页面，列表页不再平铺接口明细。', session)}
    ${backAction('/srm/delivery-integration-records/list')}
    <section class="section-block">
      <div class="section-title">
        <h3>${detail.deliveryNoticeNo} · 标准交互记录</h3>
        <span>${records.length} 条</span>
      </div>
      ${renderIntegrationRecords(records)}
    </section>
  ` : emptyBlock('对外交互记录详情', '当前账号暂无可见送货通知。');
}

export function handleSrmDeliveryNoticeAction(event, session) {
  const actionButton = event.target.closest('[data-srm-delivery-action]');
  if (!actionButton || !session) {
    return false;
  }

  const action = actionButton.dataset.srmDeliveryAction;
  const deliveryNoticeId = actionButton.dataset.deliveryNoticeId;

  try {
    if (action === 'new-notice') {
      const created = createDeliveryNotice(session);
      selectedNotices.set(session.user.username, created.deliveryNoticeId);
      return true;
    }
    if (action === 'select-notice') {
      selectedNotices.set(session.user.username, deliveryNoticeId);
      return true;
    }
    if (action === 'submit-notice') {
      selectedNotices.set(session.user.username, deliveryNoticeId);
      submitDeliveryNotice(session, deliveryNoticeId);
      return true;
    }
    if (action === 'emit-event') {
      selectedNotices.set(session.user.username, deliveryNoticeId);
      emitDeliveryNoticeEvent(session, deliveryNoticeId, { targetSystem: 'INTEGRATION_CENTER' });
      return true;
    }
    if (action === 'emit-failed-event') {
      selectedNotices.set(session.user.username, deliveryNoticeId);
      emitDeliveryNoticeEvent(session, deliveryNoticeId, { targetSystem: 'ERP_GATEWAY', forceFail: true });
      return true;
    }
    if (action === 'retry-integration') {
      selectedNotices.set(session.user.username, deliveryNoticeId);
      retryDeliveryIntegration(session, deliveryNoticeId);
      return true;
    }
    if (action === 'cancel-notice') {
      selectedNotices.set(session.user.username, deliveryNoticeId);
      cancelDeliveryNotice(session, deliveryNoticeId);
      return true;
    }
    if (action === 'close-notice') {
      selectedNotices.set(session.user.username, deliveryNoticeId);
      closeDeliveryNotice(session, deliveryNoticeId);
      return true;
    }
  } catch (error) {
    console.warn(error.message);
    return true;
  }

  return false;
}

function selectedNotice(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedNotices.get(session.user.username);
  const fallback = rows.find((item) => item.deliveryNoticeId === selectedId) || rows[0];
  return getDeliveryNoticeDetail(session, fallback.deliveryNoticeId);
}

function renderDeliverableOrders(rows) {
  return table(['采购订单', '供应商', '订单状态', '可交付行数', '剩余可交付数量', '预计交付日'], rows.slice(0, 4).map((item) => [
    item.poNo,
    item.supplierName,
    statusBadge(item.poStatus, item.poStatusName),
    item.deliverableLineCount,
    item.totalAvailableDeliveryQty,
    item.requiredDeliveryDate
  ]));
}

function renderDeliveryNoticeDetail(detail, session) {
  const deliverableLines = listDeliverableLines(session, detail.purchaseOrderId);
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>送货通知详情</h3>
        <span>${detail.deliveryNoticeNo}</span>
      </div>
      <div class="detail-grid">
        ${field('供应商', `${detail.supplierCode} ${detail.supplierName}`)}
        ${field('采购订单', detail.purchaseOrderNo)}
        ${field('预计到货', detail.expectedArrivalDate)}
        ${field('收货地点', `${detail.factoryCode} / ${detail.receivingLocationCode}`)}
        ${field('联系人', `${detail.contactName} ${detail.contactPhone}`)}
        ${field('车辆/物流', `${detail.vehicleNo} / ${detail.logisticsNo}`)}
        ${field('通知状态', statusBadge(detail.deliveryStatus, detail.deliveryStatusName))}
        ${field('对外交互', statusBadge(detail.integrationStatus, detail.integrationStatusName))}
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-delivery-action="submit-notice" data-delivery-notice-id="${detail.deliveryNoticeId}">提交送货通知</button>
        <button class="ghost-button" data-srm-delivery-action="emit-event" data-delivery-notice-id="${detail.deliveryNoticeId}">模拟发送标准事件</button>
        <button class="ghost-button" data-srm-delivery-action="retry-integration" data-delivery-notice-id="${detail.deliveryNoticeId}">失败重试</button>
      </div>
      ${table(['行号', '物料', '规格', '订单数量', '已确认', '剩余可交付', '本次交付', '批次', 'SN', '单位'], detail.lines.map((item) => [
        item.lineNo,
        `${item.materialCode}<br>${item.materialName}`,
        item.specification,
        item.orderQty,
        item.confirmedQty,
        item.availableDeliveryQty,
        item.currentDeliveryQty,
        item.batchNo || '-',
        item.manageSnFlag ? '是' : '否',
        item.unitCode
      ]))}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>当前采购订单剩余可交付行</h3>
        <span>${deliverableLines.length} 行</span>
      </div>
      ${table(['采购订单行', '物料', '已确认', '已计划交付', '剩余可交付', '交付日期'], deliverableLines.map((item) => [
        item.lineNo,
        item.materialName,
        item.confirmedQty,
        item.plannedDeliveryQty,
        item.availableDeliveryQty,
        item.deliveryDate
      ]))}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>送货通知变更记录</h3>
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
    <section class="section-block">
      <div class="section-title">
        <h3>对外交互记录</h3>
        <span>标准事件 DeliveryNoticeSubmitted</span>
      </div>
      ${renderIntegrationRecords(detail.integrationRecords)}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>打印预览占位</h3>
        <span>${detail.deliveryNoticeNo}</span>
      </div>
      <div class="placeholder-panel">
        <div class="placeholder-step active"><span>ASN</span><strong>${detail.deliveryNoticeNo}</strong><p>供应商、采购订单、物料、批次、预计到货和物流信息已经可展示。</p></div>
        <div class="placeholder-step"><span>PDF</span><strong>后续接文件中心</strong><p>正式后端可将打印模板、附件和导出文件统一托管到平台文件中心。</p></div>
      </div>
    </section>
  `;
}

function renderIntegrationRecords(records) {
  return table(['事件编码', '目标系统', '状态', '重试', '操作人', '时间', '错误信息'], records.map((item) => [
    item.eventCode,
    item.targetSystem,
    statusBadge(item.integrationStatus, item.integrationStatusName),
    item.retryCount,
    item.operatorName,
    item.integrationTime,
    item.errorMessage || '-'
  ]));
}

function deliveryStats(rows) {
  return {
    total: rows.length,
    pending: rows.filter((item) => ['DRAFT', 'SUBMITTED', 'PENDING_EXTERNAL_RECEIVE'].includes(item.deliveryStatus)).length,
    failed: rows.filter((item) => item.integrationStatus === 'SYNC_FAILED').length
  };
}

function pageHead(title, description, session) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">SRM Delivery Collaboration</p>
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
  return `<div class="table-actions">${actions.map(([label, action, id]) =>
    `<button class="table-action" data-srm-delivery-action="${action}" data-delivery-notice-id="${id}">${label}</button>`
  ).join('')}</div>`;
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

function statusBadge(status, label = status) {
  const normalized = String(status || '').toUpperCase();
  const ok = ['SENT_EXTERNAL', 'FULFILLED', 'SYNCED', 'RETRY_SUCCESS', 'NO_NEED', 'CLOSED'].includes(normalized);
  const warn = ['DRAFT', 'SUBMITTED', 'CHANGED', 'PENDING_EXTERNAL_RECEIVE', 'PENDING_SYNC', 'SYNCING', 'PARTIAL_FULFILLED', 'NOT_SYNCED'].includes(normalized);
  const off = ['CANCELLED', 'EXTERNAL_RECEIVE_FAILED', 'SYNC_FAILED'].includes(normalized);
  return `<span class="badge ${ok ? 'ok' : warn ? 'warn' : off ? 'off' : 'info'}">${label || status}</span>`;
}

export { deliveryNoticeStatusLabels, deliveryIntegrationStatusLabels };
