import {
  cancelInquiry,
  closeInquiry,
  createInquiry,
  getInquiryDetail,
  getPriceCompare,
  getQuotationDetail,
  inquiryStatusLabels,
  listInquiries,
  listQuotations,
  publishInquiry,
  quotationStatusLabels,
  recommendPrice,
  submitQuotation,
  withdrawQuotation
} from '../../adapters/srm/sourcing-data.js';
import { paginateRows, renderPagination } from '../../utils/pagination.js';

const selectedInquiryByUser = new Map();
const selectedQuotationByUser = new Map();

export function renderInquiryListPage(session) {
  const rows = listInquiries(session);
  const page = paginateRows('srm.inquiries', rows);
  const stats = inquiryStats(rows);

  return `
    ${pageHead('询价单管理', '采购员创建询价单，选择 MDM 物料、单位、工厂、仓库，并邀请 SRM 已准入供应商参与报价。', session)}
    <section class="srm-metric-grid">
      ${metric('询价单', stats.total, '当前可见范围')}
      ${metric('报价中', stats.quoting, '供应商门户待报价')}
      ${metric('已核价', stats.priced, '可作为采购订单价格来源')}
      ${metric('已关闭', stats.closed, '流程已结束')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>新建询价单</h3>
        <span>Preview Mode</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-sourcing-action="new-inquiry">新建询价单</button>
        <span class="muted-text">自动带入当前租户的 2 行 MDM 物料、目标工厂、目标仓库和 3 个供应商。</span>
      </div>
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>询价单列表</h3>
        <span>${rows.length} 单</span>
      </div>
      ${toolbar(['询价单号/标题', '状态', '截止日期'])}
      ${table(['询价单号', '标题', '状态', '行数', '供应商', '已报价', '截止日期', '操作'], page.rows.map((item) => [
        item.inquiryNo,
        item.inquiryTitle,
        statusBadge(item.inquiryStatus, item.inquiryStatusName),
        item.lineCount,
        item.supplierCount,
        item.quotedSupplierCount,
        item.quoteDeadline,
        actionButtons([
          ['查看', 'select-inquiry', item.inquiryId],
          ['发布', 'publish-inquiry', item.inquiryId],
          ['关闭', 'close-inquiry', item.inquiryId],
          ['取消', 'cancel-inquiry', item.inquiryId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderQuotationListPage(session) {
  const rows = listQuotations(session);
  const page = paginateRows('srm.quotations', rows);
  const stats = quotationStats(rows);

  return `
    ${pageHead('报价单管理', '供应商按询价单和物料行提交报价，采购员可查看本租户所有报价，供应商用户只能查看自己的报价。', session)}
    <section class="srm-metric-grid">
      ${metric('报价单', stats.total, '当前可见范围')}
      ${metric('已提交', stats.submitted, '可进入价格对比')}
      ${metric('已采纳', stats.accepted, '后续可生成采购订单')}
      ${metric('草稿/撤回', stats.draft, '供应商待处理')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>报价单列表</h3>
        <span>${rows.length} 单</span>
      </div>
      ${table(['报价单号', '询价单号', '供应商', '状态', '含税金额', '提交时间', '操作'], page.rows.map((item) => [
        item.quotationNo,
        item.inquiryNo,
        item.supplierName,
        statusBadge(item.quotationStatus, item.quotationStatusName),
        money(item.totalTaxIncludedAmount),
        item.submitTime || '-',
        actionButtons([
          ['查看', 'select-quotation', item.quotationId],
          ['提交报价', 'submit-quotation', item.quotationId],
          ['撤回', 'withdraw-quotation', item.quotationId]
        ])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderPriceComparePage(session) {
  const rows = listInquiries(session).filter((item) => !['DRAFT', 'CANCELLED'].includes(item.inquiryStatus));
  const page = paginateRows('srm.priceCompare', rows);

  return `
    ${pageHead('价格对比', '采购员横向对比多个供应商报价，标记推荐供应商、推荐价格和推荐备注。', session)}
    <section class="section-block">
      <div class="section-title">
        <h3>可比价询价单</h3>
        <span>${rows.length} 单</span>
      </div>
      ${table(['询价单号', '标题', '状态', '供应商', '已报价', '操作'], page.rows.map((item) => [
        item.inquiryNo,
        item.inquiryTitle,
        statusBadge(item.inquiryStatus, item.inquiryStatusName),
        item.supplierCount,
        item.quotedSupplierCount,
        actionButtons([['比价', 'select-inquiry', item.inquiryId]])
      ]))}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderInquiryDetailPage(session, inquiryId) {
  const detail = getInquiryDetail(session, inquiryId) || selectedInquiry(session, listInquiries(session));
  return detail ? `
    ${pageHead('询价单详情', '询价单详情独立页面，列表页不再平铺询价明细。', session)}
    ${backAction('/srm/inquiries/list')}
    ${renderInquiryDetail(detail)}
  ` : emptyBlock('询价单详情', '当前账号暂无可见询价单。');
}

export function renderQuotationDetailPage(session, quotationId) {
  const detail = getQuotationDetail(session, quotationId) || selectedQuotation(session, listQuotations(session));
  return detail ? `
    ${pageHead('报价单详情', '报价单详情独立页面，供应商提交报价也通过独立路由承载。', session)}
    ${backAction('/srm/quotations/list')}
    ${renderQuotationDetail(detail, session)}
  ` : emptyBlock('报价单详情', '当前账号暂无可见报价单。');
}

export function renderPriceCompareDetailPage(session, inquiryId) {
  const rows = listInquiries(session).filter((item) => !['DRAFT', 'CANCELLED'].includes(item.inquiryStatus));
  const selected = rows.find((item) => item.inquiryId === inquiryId) || selectedInquiryForCompare(session, rows);
  const compare = selected ? getPriceCompare(session, selected.inquiryId) : null;
  return compare ? `
    ${pageHead('价格对比详情', '价格对比详情独立页面，推荐供应商操作在详情页完成。', session)}
    ${backAction('/srm/price-compare/list')}
    ${renderCompareMatrix(compare)}
  ` : emptyBlock('价格对比详情', '当前账号暂无可比价询价单。');
}

export function handleSrmSourcingAction(event, session) {
  const actionButton = event.target.closest('[data-srm-sourcing-action]');
  if (!actionButton || !session) {
    return false;
  }

  const action = actionButton.dataset.srmSourcingAction;
  const inquiryId = actionButton.dataset.inquiryId;
  const quotationId = actionButton.dataset.quotationId;
  const supplierId = actionButton.dataset.supplierId;
  const lineId = actionButton.dataset.lineId;

  try {
    if (action === 'new-inquiry') {
      const created = createInquiry(session);
      selectedInquiryByUser.set(session.user.username, created.inquiryId);
      return true;
    }
    if (action === 'select-inquiry') {
      selectedInquiryByUser.set(session.user.username, inquiryId);
      return true;
    }
    if (action === 'publish-inquiry') {
      selectedInquiryByUser.set(session.user.username, inquiryId);
      publishInquiry(session, inquiryId);
      return true;
    }
    if (action === 'close-inquiry') {
      selectedInquiryByUser.set(session.user.username, inquiryId);
      closeInquiry(session, inquiryId);
      return true;
    }
    if (action === 'cancel-inquiry') {
      selectedInquiryByUser.set(session.user.username, inquiryId);
      cancelInquiry(session, inquiryId);
      return true;
    }
    if (action === 'select-quotation') {
      selectedQuotationByUser.set(session.user.username, quotationId);
      return true;
    }
    if (action === 'submit-quotation') {
      selectedQuotationByUser.set(session.user.username, quotationId);
      submitQuotation(session, quotationId, { quoteRemark: 'Preview 供应商提交报价' });
      return true;
    }
    if (action === 'withdraw-quotation') {
      selectedQuotationByUser.set(session.user.username, quotationId);
      withdrawQuotation(session, quotationId);
      return true;
    }
    if (action === 'recommend-price') {
      selectedInquiryByUser.set(session.user.username, inquiryId);
      recommendPrice(session, inquiryId, {
        inquiryLineId: lineId,
        supplierId,
        recommendRemark: 'Preview 采购员推荐供应商'
      });
      return true;
    }
  } catch (error) {
    console.warn(error.message);
    return true;
  }

  return false;
}

function selectedInquiry(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedInquiryByUser.get(session.user.username);
  const fallback = rows.find((item) => item.inquiryId === selectedId) || rows[0];
  return getInquiryDetail(session, fallback.inquiryId);
}

function selectedInquiryForCompare(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedInquiryByUser.get(session.user.username);
  return rows.find((item) => item.inquiryId === selectedId)
    || rows.find((item) => item.inquiryStatus === 'PRICED')
    || rows.find((item) => item.quotedSupplierCount > 0)
    || rows[0];
}

function selectedQuotation(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedQuotationByUser.get(session.user.username);
  const fallback = rows.find((item) => item.quotationId === selectedId) || rows[0];
  return getQuotationDetail(session, fallback.quotationId);
}

function renderInquiryDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>询价单详情</h3>
        <span>${detail.inquiryNo}</span>
      </div>
      <div class="detail-grid">
        ${field('询价标题', detail.inquiryTitle)}
        ${field('状态', statusBadge(detail.inquiryStatus, detail.inquiryStatusName))}
        ${field('目标工厂', `${detail.targetPlantCode} ${detail.targetPlantName}`)}
        ${field('目标仓库', `${detail.targetWarehouseCode} ${detail.targetWarehouseName}`)}
        ${field('报价截止', detail.quoteDeadline)}
        ${field('采购订单预留', detail.poGenerationStatus)}
      </div>
      ${table(['行号', '物料编码', '物料名称', '数量', '单位', '需求日期', '目标价'], detail.lines.map((item) => [
        item.lineNo,
        item.materialCode,
        item.materialName,
        item.inquiryQty,
        item.unitCode,
        item.demandDate,
        money(item.targetPrice)
      ]))}
      <div class="section-title compact-title">
        <h3>参与供应商</h3>
        <span>${detail.suppliers.length} 家</span>
      </div>
      ${table(['供应商编码', '供应商名称', '邀请状态', '报价状态', '截止日期'], detail.suppliers.map((item) => [
        item.supplierCode,
        item.supplierName,
        item.invitationStatus,
        item.quoteStatus,
        item.quoteDeadline
      ]))}
    </section>
  `;
}

function renderQuotationDetail(detail, session) {
  const supplierMode = session.user.roleCodes.includes('SUPPLIER');
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>${supplierMode ? '供应商提交报价页面' : '报价单详情'}</h3>
        <span>${detail.quotationNo}</span>
      </div>
      <div class="detail-grid">
        ${field('询价单', `${detail.inquiryNo} ${detail.inquiryTitle}`)}
        ${field('供应商', detail.supplierName)}
        ${field('报价状态', statusBadge(detail.quotationStatus, detail.quotationStatusName))}
        ${field('币种', detail.currency)}
        ${field('未税金额', money(detail.totalUntaxedAmount))}
        ${field('含税金额', money(detail.totalTaxIncludedAmount))}
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-sourcing-action="submit-quotation" data-quotation-id="${detail.quotationId}">提交报价</button>
        <button class="ghost-button" data-srm-sourcing-action="withdraw-quotation" data-quotation-id="${detail.quotationId}">撤回报价</button>
      </div>
      ${table(['物料', '报价数量', '单价', '税率', '未税金额', '税额', '含税金额', '交期', '备注'], detail.lines.map((item) => [
        `${item.materialCode}<br>${item.materialName}`,
        item.quoteQty,
        money(item.unitPrice),
        `${Math.round(Number(item.taxRate || 0) * 100)}%`,
        money(item.untaxedAmount),
        money(item.taxAmount),
        money(item.taxIncludedAmount),
        item.deliveryDate,
        item.quoteRemark || '-'
      ]))}
    </section>
  `;
}

function renderCompareMatrix(compare) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>${compare.inquiry.inquiryNo} 价格对比</h3>
        <span>${compare.suppliers.length} 家供应商</span>
      </div>
      <div class="compare-grid">
        ${compare.matrix.map((line) => `
          <article class="compare-card">
            <div class="compare-head">
              <strong>${line.materialCode}</strong>
              <span>${line.materialName}</span>
            </div>
            ${table(['供应商', '报价状态', '单价', '含税金额', '交期', '推荐'], line.quotes.map((quote) => [
              quote.supplierName,
              statusBadge(quote.quotationStatus, quotationStatusLabels[quote.quotationStatus] || quote.quotationStatus),
              quote.unitPrice == null ? '-' : money(quote.unitPrice),
              quote.taxIncludedAmount == null ? '-' : money(quote.taxIncludedAmount),
              quote.deliveryDate || '-',
              quote.unitPrice == null ? '-' : `<button class="table-action" data-srm-sourcing-action="recommend-price" data-inquiry-id="${compare.inquiry.inquiryId}" data-line-id="${line.inquiryLineId}" data-supplier-id="${quote.supplierId}">推荐</button>`
            ]))}
          </article>
        `).join('')}
      </div>
      <div class="section-title compact-title">
        <h3>推荐结果</h3>
        <span>后续采购订单可引用 price_compare_id</span>
      </div>
      ${table(['物料行', '推荐供应商', '推荐单价', '推荐含税金额', '推荐人', '推荐备注'], compare.recommendations.map((item) => {
        const line = compare.lines.find((row) => row.inquiryLineId === item.inquiryLineId) || {};
        const supplier = compare.suppliers.find((row) => row.supplierId === item.recommendedSupplierId) || {};
        return [
          line.materialCode || item.inquiryLineId,
          supplier.supplierName || item.recommendedSupplierId,
          money(item.recommendedPrice),
          money(item.recommendedTaxIncludedPrice),
          item.recommendBy,
          item.recommendRemark
        ];
      }))}
    </section>
  `;
}

function pageHead(title, description, session) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">SRM Sourcing</p>
        <h2>${title}</h2>
        <p>${description}</p>
      </div>
      <div class="module-tag">SRM · ${session.user.tenantCode || 'PLATFORM'}</div>
    </section>
  `;
}

function inquiryStats(rows) {
  return {
    total: rows.length,
    quoting: rows.filter((item) => ['PUBLISHED', 'QUOTING'].includes(item.inquiryStatus)).length,
    priced: rows.filter((item) => item.inquiryStatus === 'PRICED').length,
    closed: rows.filter((item) => item.inquiryStatus === 'CLOSED').length
  };
}

function quotationStats(rows) {
  return {
    total: rows.length,
    submitted: rows.filter((item) => item.quotationStatus === 'SUBMITTED').length,
    accepted: rows.filter((item) => item.quotationStatus === 'ACCEPTED').length,
    draft: rows.filter((item) => ['DRAFT', 'WITHDRAWN'].includes(item.quotationStatus)).length
  };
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
      ${labels.map((label) => `<span>${label}</span>`).join('')}
      <button class="ghost-button">查询</button>
      <button class="ghost-button">重置</button>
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
    const key = action.includes('quotation') ? 'quotation-id' : 'inquiry-id';
    return `<button class="table-action" data-srm-sourcing-action="${action}" data-${key}="${id}">${label}</button>`;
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
      <div class="section-title">
        <h3>${title}</h3>
      </div>
      <div class="empty-state">${description}</div>
    </section>
  `;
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
  const ok = ['PRICED', 'CLOSED', 'ACCEPTED', 'SUBMITTED'].includes(normalized);
  const warn = ['DRAFT', 'PUBLISHED', 'QUOTING', 'DEADLINE'].includes(normalized);
  return `<span class="badge ${ok ? 'ok' : warn ? 'warn' : 'info'}">${label || status}</span>`;
}
