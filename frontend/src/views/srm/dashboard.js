import { getSrmDashboardDataForSession } from '../../mock/srm/dashboard-data.js';

export function renderSrmDashboard(session) {
  const dashboard = getSrmDashboardDataForSession(session);
  const { summary } = dashboard;

  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">Supplier Relationship Management</p>
        <h2>SRM 工作台</h2>
        <p>当前为 Preview Mode，使用 mock-memory 数据展示供应商协同总览；真实后端将按同一 /api/srm/dashboard/** 契约接入。</p>
      </div>
      <div class="module-tag">SRM · ${session.user.tenantCode || 'PLATFORM'}</div>
    </section>

    <section class="srm-metric-grid">
      ${metric('待确认采购订单', summary.pendingOrderConfirmCount, '供应商门户待处理')}
      ${metric('待报价询价单', summary.pendingInquiryQuoteCount, '询价截止前需报价')}
      ${metric('待送货订单', summary.pendingDeliveryOrderCount, '已确认待发运')}
      ${metric('待同步 WMS', summary.pendingWmsSyncCount, '送货单同步预警')}
      ${metric('待对账', summary.pendingReconciliationCount, '收货后待确认')}
      ${metric('异常收货', summary.abnormalReceiptCount, '数量或质量差异')}
      ${metric('供应商数量', summary.supplierCount, '当前可见供应商')}
      ${metric('本月采购订单金额', money(summary.monthlyPoAmount), '租户内采购协同金额')}
    </section>

    <section class="srm-dashboard-grid">
      ${statusPanel('采购订单状态分布', dashboard.orderStatus)}
      ${statusPanel('送货单状态分布', dashboard.deliveryStatus)}
    </section>

    <section class="srm-dashboard-grid">
      <div class="section-block">
        <div class="section-title">
          <h3>最近采购订单</h3>
          <span>${dashboard.recentOrders.length} 条</span>
        </div>
        ${table(['采购订单号', '供应商', '金额', '订单状态', '确认状态', '交期'], dashboard.recentOrders.map((item) => [
          item.orderNo,
          item.supplierName,
          money(item.amount),
          statusBadge(item.status),
          statusBadge(item.confirmStatus),
          item.deliveryDate
        ]))}
      </div>
      <div class="section-block">
        <div class="section-title">
          <h3>最近送货单</h3>
          <span>${dashboard.recentDeliveries.length} 条</span>
        </div>
        ${table(['送货单号', '采购订单', '供应商', '预计到货', '状态', 'WMS'], dashboard.recentDeliveries.map((item) => [
          item.deliveryNo,
          item.orderNo,
          item.supplierName,
          item.expectedArrivalTime,
          statusBadge(item.status),
          statusBadge(item.wmsSyncStatus)
        ]))}
      </div>
    </section>

    <section class="section-block">
      <div class="section-title">
        <h3>异常提醒</h3>
        <span>按 tenant_id${dashboard.supplierIds.length ? ' + supplier_id' : ''} 隔离</span>
      </div>
      <div class="alert-list">
        ${dashboard.alerts.length ? dashboard.alerts.map((item) => `
          <article class="alert-item ${item.severity.toLowerCase()}">
            <strong>${item.title}</strong>
            <span>${item.alertType} · ${item.owner} · ${item.createdAt}</span>
          </article>
        `).join('') : '<div class="empty-state">暂无异常提醒</div>'}
      </div>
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

function statusPanel(title, rows) {
  const total = rows.reduce((sum, row) => sum + Number(row.count || 0), 0) || 1;
  return `
    <div class="section-block">
      <div class="section-title">
        <h3>${title}</h3>
        <span>${rows.reduce((sum, row) => sum + Number(row.count || 0), 0)} 单</span>
      </div>
      <div class="status-list">
        ${rows.map((row) => `
          <div class="status-row">
            <div>
              <strong>${row.statusName}</strong>
              <span>${row.statusCode}</span>
            </div>
            <div class="status-meter">
              <i style="width:${Math.max(8, Math.round((row.count / total) * 100))}%"></i>
            </div>
            <b>${row.count}</b>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function table(headers, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.length ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${headers.length}">暂无数据</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function money(value) {
  return Number(value || 0).toLocaleString('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 0
  });
}

function statusBadge(status) {
  const normalized = String(status || '').toUpperCase();
  const ok = ['CONFIRMED', 'SUCCESS', 'COMPLETED', 'RECEIVED', 'APPROVED'].includes(normalized);
  const warn = ['PENDING', 'SUPPLIER_CONFIRMING', 'SYNCING_WMS', 'FAILED', 'PART_CONFIRMED'].includes(normalized);
  return `<span class="badge ${ok ? 'ok' : warn ? 'warn' : 'info'}">${status}</span>`;
}
