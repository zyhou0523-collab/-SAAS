import {
  addSupplierContact,
  addSupplierQualification,
  admissionStatusLabels,
  approveAdmission,
  bindSupplierUser,
  disableSupplier,
  enableSupplier,
  getSrmSupplierDetailForSession,
  getSrmSuppliersForSession,
  qualificationStatusLabels,
  rejectAdmission,
  saveSupplierProfile,
  submitAdmission
} from '../../adapters/srm/supplier-data.js';
import { paginateRows, renderPagination } from '../../utils/pagination.js';

const selectedSuppliers = new Map();

export function renderSupplierProfilePage(session) {
  const rows = getSrmSuppliersForSession(session);
  const page = paginateRows('srm.suppliers', rows);
  const stats = supplierStats(rows);

  return `
    ${supplierPageHead('供应商档案', '引用 MDM 供应商主数据，仅维护 SRM 业务扩展信息、准入状态、合作范围和风险等级。', session)}
    ${supplierStatsPanel(stats)}
    <section class="section-block">
      <div class="section-title">
        <h3>供应商档案列表</h3>
        <span>${rows.length} 家</span>
      </div>
      ${toolbar(['供应商编码/名称', '准入状态', '风险等级'])}
      ${supplierTable(page.rows, { showActions: true })}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderSupplierAdmissionPage(session) {
  const rows = getSrmSuppliersForSession(session);
  const page = paginateRows('srm.supplierAdmission', rows);
  const pendingRows = rows.filter((item) => item.admissionStatus === 'PENDING_REVIEW');

  return `
    ${supplierPageHead('供应商准入', '采购员提交准入申请，采购经理或租户管理员审核；Preview Mode 中可直接演示提交、通过和驳回。', session)}
    <section class="srm-metric-grid">
      ${metric('草稿', rows.filter((item) => item.admissionStatus === 'DRAFT').length, '待补充资料')}
      ${metric('待审核', pendingRows.length, '采购经理处理')}
      ${metric('已准入', rows.filter((item) => item.admissionStatus === 'ADMITTED').length, '可参与协同')}
      ${metric('风险冻结', rows.filter((item) => ['SUSPENDED', 'BLACKLIST'].includes(item.admissionStatus)).length, '暂停或黑名单')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>准入申请与审核</h3>
        <span>状态流：草稿 -> 待审核 -> 已准入/已驳回</span>
      </div>
      ${supplierTable(page.rows, { admissionActions: true })}
      ${renderPagination(page)}
    </section>
  `;
}

export function renderSupplierQualificationPage(session) {
  const rows = getSrmSuppliersForSession(session);
  const page = paginateRows('srm.supplierQualifications', rows);
  return `
    ${supplierPageHead('供应商资质', '资质附件与联系人在详情页维护，列表页仅展示供应商资质状态。', session)}
    <section class="section-block">
      <div class="section-title">
        <h3>供应商资质列表</h3>
        <span>${rows.length} 家</span>
      </div>
      ${supplierTable(page.rows, {})}
      ${renderPagination(page)}
    </section>
  `;
  const detail = selectedDetail(session, rows);

  return `
    ${supplierPageHead('供应商资质与联系人', '资质附件接入平台文件中心字段，联系人归属 SRM 供应商扩展，不重复维护 MDM 主数据。', session)}
    ${detail ? `
      <section class="section-block">
        <div class="section-title">
          <h3>${detail.supplierName} · 资质管理</h3>
          <span>${detail.qualificationStatusName}</span>
        </div>
        <div class="action-row">
          <button class="ghost-button" data-srm-supplier-action="add-qualification" data-supplier-id="${detail.supplierId}">上传资质附件</button>
        </div>
        ${table(['资质名称', '状态', '附件', '有效期', '审核人', '备注'], detail.qualifications.map((item) => [
          item.qualificationName,
          statusBadge(item.qualificationStatus, qualificationStatusLabels[item.qualificationStatus]),
          item.fileName,
          item.expireDate,
          item.reviewer || '-',
          item.remark || '-'
        ]))}
      </section>
      <section class="section-block">
        <div class="section-title">
          <h3>供应商联系人</h3>
          <span>${detail.contacts.length} 人</span>
        </div>
        <div class="action-row">
          <button class="ghost-button" data-srm-supplier-action="add-contact" data-supplier-id="${detail.supplierId}">新增联系人</button>
        </div>
        ${table(['姓名', '职位', '电话', '邮箱', '主联系人', '状态'], detail.contacts.map((item) => [
          item.contactName,
          item.position,
          item.contactPhone,
          item.contactEmail,
          item.primaryFlag ? '是' : '否',
          statusBadge(item.status, item.status === 'ENABLED' ? '启用' : '停用')
        ]))}
      </section>
    ` : emptyBlock('资质管理', '当前账号暂无可见供应商。')}
  `;
}

export function renderSupplierUserBindingPage(session) {
  const rows = getSrmSuppliersForSession(session);
  const page = paginateRows('srm.supplierUsers', rows);
  return `
    ${supplierPageHead('供应商用户绑定', '供应商用户绑定关系在详情页维护，列表页仅展示供应商范围。', session)}
    <section class="section-block">
      <div class="section-title">
        <h3>供应商绑定列表</h3>
        <span>${rows.length} 家</span>
      </div>
      ${supplierTable(page.rows, {})}
      ${renderPagination(page)}
    </section>
  `;
  const detail = selectedDetail(session, rows);

  return `
    ${supplierPageHead('供应商用户绑定', '租户管理员维护供应商与平台用户的绑定关系；供应商用户后续按 supplier_id 访问自己的数据。', session)}
    ${detail ? `
      <section class="section-block">
        <div class="section-title">
          <h3>${detail.supplierName} · 已绑定用户</h3>
          <span>${detail.users.length} 个账号</span>
        </div>
        <div class="action-row">
          <button class="ghost-button" data-srm-supplier-action="bind-user" data-supplier-id="${detail.supplierId}">绑定供应商用户</button>
        </div>
        ${table(['用户账号', '姓名', '绑定状态', '绑定时间', '说明'], detail.users.map((item) => [
          item.username,
          item.displayName,
          statusBadge(item.status, item.status === 'ENABLED' ? '启用' : '停用'),
          item.bindTime,
          item.remark || '-'
        ]))}
      </section>
      <section class="section-block">
        <div class="section-title">
          <h3>供应商可见范围预览</h3>
          <span>tenant_id + supplier_id</span>
        </div>
        ${table(['隔离对象', '当前值', '后续真实后端要求'], [
          ['tenant_id', detail.tenantId, '从 token/租户上下文解析，不允许前端自传覆盖'],
          ['supplier_id', detail.supplierId, '从 srm_supplier_user 绑定关系解析'],
          ['可见数据', detail.supplierName, '所有 SRM 业务表追加 tenant_id 和 supplier_id 条件']
        ])}
      </section>
    ` : emptyBlock('供应商用户绑定', '当前账号暂无可见供应商。')}
  `;
}

export function renderSupplierProfileDetailPage(session, supplierId) {
  const detail = getSrmSupplierDetailForSession(session, supplierId) || selectedDetail(session, getSrmSuppliersForSession(session));
  return detail ? `
    ${supplierPageHead('供应商档案详情', '供应商档案详情独立页面，列表页不再平铺供应商详情。', session)}
    ${backAction('/srm/suppliers/list')}
    ${renderSupplierDetail(detail)}
  ` : emptyBlock('供应商档案详情', '当前账号暂无可见供应商。');
}

export function renderSupplierAdmissionDetailPage(session, supplierId) {
  const detail = getSrmSupplierDetailForSession(session, supplierId) || selectedDetail(session, getSrmSuppliersForSession(session));
  return detail ? `
    ${supplierPageHead('供应商准入详情', '准入记录独立页面，列表页不再平铺审核记录。', session)}
    ${backAction('/srm/supplier-admission/list')}
    ${renderSupplierDetail(detail)}
    ${renderAdmissionRecords(detail)}
  ` : emptyBlock('供应商准入详情', '当前账号暂无可见供应商。');
}

export function renderSupplierQualificationDetailPage(session, supplierId) {
  const detail = getSrmSupplierDetailForSession(session, supplierId) || selectedDetail(session, getSrmSuppliersForSession(session));
  return detail ? `
    ${supplierPageHead('供应商资质详情', '资质附件与联系人独立页面，列表页不再平铺明细。', session)}
    ${backAction('/srm/supplier-qualifications/list')}
    ${renderQualificationDetail(detail)}
  ` : emptyBlock('供应商资质详情', '当前账号暂无可见供应商。');
}

export function renderSupplierUserBindingDetailPage(session, supplierId) {
  const detail = getSrmSupplierDetailForSession(session, supplierId) || selectedDetail(session, getSrmSuppliersForSession(session));
  return detail ? `
    ${supplierPageHead('供应商用户绑定详情', '供应商用户绑定独立页面，展示 supplier_id 数据隔离关系。', session)}
    ${backAction('/srm/supplier-users/list')}
    ${renderSupplierUserBindingDetail(detail)}
  ` : emptyBlock('供应商用户绑定详情', '当前账号暂无可见供应商。');
}

export function handleSrmSupplierAction(event, session) {
  const actionButton = event.target.closest('[data-srm-supplier-action]');
  if (!actionButton || !session) {
    return false;
  }

  const supplierId = actionButton.dataset.supplierId;
  const action = actionButton.dataset.srmSupplierAction;
  if (supplierId) {
    selectedSuppliers.set(session.user.username, supplierId);
  }

  if (action === 'view') {
    return true;
  }
  if (action === 'update-profile') {
    saveSupplierProfile(session, { riskLevel: 'LOW', paymentTerm: '月结 60 天', remark: 'Preview Mode 模拟维护扩展信息。' }, supplierId);
    return true;
  }
  if (action === 'submit') {
    submitAdmission(session, supplierId);
    return true;
  }
  if (action === 'approve') {
    approveAdmission(session, supplierId);
    return true;
  }
  if (action === 'reject') {
    rejectAdmission(session, supplierId, 'Preview Mode 模拟审核驳回。');
    return true;
  }
  if (action === 'enable') {
    enableSupplier(session, supplierId);
    return true;
  }
  if (action === 'disable') {
    disableSupplier(session, supplierId);
    return true;
  }
  if (action === 'add-qualification') {
    addSupplierQualification(session, supplierId);
    return true;
  }
  if (action === 'add-contact') {
    addSupplierContact(session, supplierId, { primaryFlag: false });
    return true;
  }
  if (action === 'bind-user') {
    bindSupplierUser(session, supplierId);
    return true;
  }
  return false;
}

function selectedDetail(session, rows) {
  if (!rows.length) {
    return null;
  }
  const selectedId = selectedSuppliers.get(session.user.username);
  const fallback = rows.find((item) => item.supplierId === selectedId) || rows[0];
  return getSrmSupplierDetailForSession(session, fallback.supplierId);
}

function supplierPageHead(title, description, session) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">SRM Supplier Management</p>
        <h2>${title}</h2>
        <p>${description}</p>
      </div>
      <div class="module-tag">SRM · ${session.user.tenantCode || 'PLATFORM'}</div>
    </section>
  `;
}

function supplierStats(rows) {
  return {
    total: rows.length,
    admitted: rows.filter((item) => item.admissionStatus === 'ADMITTED').length,
    pending: rows.filter((item) => item.admissionStatus === 'PENDING_REVIEW').length,
    risk: rows.filter((item) => ['HIGH', 'CRITICAL'].includes(item.riskLevel)).length
  };
}

function supplierStatsPanel(stats) {
  return `
    <section class="srm-metric-grid">
      ${metric('可见供应商', stats.total, '由 tenant_id 和 supplier_id 决定')}
      ${metric('已准入', stats.admitted, '可参与采购协同')}
      ${metric('待审核准入', stats.pending, '采购经理处理')}
      ${metric('高风险供应商', stats.risk, '需关注资质与合作状态')}
    </section>
  `;
}

function renderSupplierDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>供应商档案详情</h3>
        <span>${detail.supplierCode}</span>
      </div>
      <div class="detail-grid">
        ${field('供应商名称', detail.supplierName)}
        ${field('MDM supplier_id', detail.supplierId)}
        ${field('供应商分类', detail.supplierCategory)}
        ${field('采购品类', detail.purchaseCategory)}
        ${field('准入状态', statusBadge(detail.admissionStatus, detail.admissionStatusName))}
        ${field('合作状态', statusBadge(detail.cooperationStatus, detail.cooperationStatusName))}
        ${field('资质状态', statusBadge(detail.qualificationStatus, detail.qualificationStatusName))}
        ${field('风险等级', statusBadge(detail.riskLevel, detail.riskLevel))}
        ${field('账期', detail.paymentTerm)}
        ${field('付款方式', detail.paymentMethod)}
        ${field('合作范围', detail.cooperationScope)}
        ${field('WMS 兼容编码', detail.legacyWmsCode || '-')}
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-supplier-action="update-profile" data-supplier-id="${detail.supplierId}">编辑扩展信息</button>
        ${detail.status === 'ENABLED'
          ? `<button class="ghost-button" data-srm-supplier-action="disable" data-supplier-id="${detail.supplierId}">停用</button>`
          : `<button class="ghost-button" data-srm-supplier-action="enable" data-supplier-id="${detail.supplierId}">启用</button>`}
      </div>
    </section>
  `;
}

function renderAdmissionRecords(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>${detail.supplierName} · 准入记录</h3>
        <span>${detail.admissionStatusName}</span>
      </div>
      ${table(['动作', '操作人', '时间', '说明'], detail.admissionRecords.map((item) => [
        item.actionType,
        item.operator,
        item.actionTime,
        item.actionRemark
      ]))}
    </section>
  `;
}

function renderQualificationDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>${detail.supplierName} · 资质管理</h3>
        <span>${detail.qualificationStatusName}</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-supplier-action="add-qualification" data-supplier-id="${detail.supplierId}">上传资质附件</button>
      </div>
      ${table(['资质名称', '状态', '附件', '有效期', '审核人', '备注'], detail.qualifications.map((item) => [
        item.qualificationName,
        statusBadge(item.qualificationStatus, qualificationStatusLabels[item.qualificationStatus]),
        item.fileName,
        item.expireDate,
        item.reviewer || '-',
        item.remark || '-'
      ]))}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>供应商联系人</h3>
        <span>${detail.contacts.length} 人</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-supplier-action="add-contact" data-supplier-id="${detail.supplierId}">新增联系人</button>
      </div>
      ${table(['姓名', '职位', '电话', '邮箱', '主联系人', '状态'], detail.contacts.map((item) => [
        item.contactName,
        item.position,
        item.contactPhone,
        item.contactEmail,
        item.primaryFlag ? '是' : '否',
        statusBadge(item.status, item.status === 'ENABLED' ? '启用' : '停用')
      ]))}
    </section>
  `;
}

function renderSupplierUserBindingDetail(detail) {
  return `
    <section class="section-block">
      <div class="section-title">
        <h3>${detail.supplierName} · 已绑定用户</h3>
        <span>${detail.users.length} 个账号</span>
      </div>
      <div class="action-row">
        <button class="ghost-button" data-srm-supplier-action="bind-user" data-supplier-id="${detail.supplierId}">绑定供应商用户</button>
      </div>
      ${table(['用户账号', '姓名', '绑定状态', '绑定时间', '说明'], detail.users.map((item) => [
        item.username,
        item.displayName,
        statusBadge(item.status, item.status === 'ENABLED' ? '启用' : '停用'),
        item.bindTime,
        item.remark || '-'
      ]))}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>供应商可见范围预留</h3>
        <span>tenant_id + supplier_id</span>
      </div>
      ${table(['隔离对象', '当前值', '后续真实后端要求'], [
        ['tenant_id', detail.tenantId, '从 token/租户上下文解析，不允许前端自传覆盖'],
        ['supplier_id', detail.supplierId, '从 srm_supplier_user 绑定关系解析'],
        ['可见数据', detail.supplierName, '所有 SRM 业务表追加 tenant_id 和 supplier_id 条件']
      ])}
    </section>
  `;
}

function backAction(path) {
  return `<div class="action-row"><button class="ghost-button" data-route="${path}">返回列表</button></div>`;
}

function supplierTable(rows, options = {}) {
  return table(['供应商编码', '供应商名称', '分类', '采购品类', '准入', '资质', '风险', '合作', '操作'], rows.map((item) => [
    item.supplierCode,
    item.supplierName,
    item.supplierCategory,
    item.purchaseCategory,
    statusBadge(item.admissionStatus, item.admissionStatusName),
    statusBadge(item.qualificationStatus, item.qualificationStatusName),
    statusBadge(item.riskLevel, item.riskLevel),
    statusBadge(item.cooperationStatus, item.cooperationStatusName),
    actionButtons(item, options)
  ]));
}

function actionButtons(item, options) {
  const buttons = [
    `<button class="table-action" data-srm-supplier-action="view" data-supplier-id="${item.supplierId}">详情</button>`
  ];
  if (options.showActions) {
    buttons.push(`<button class="table-action" data-srm-supplier-action="update-profile" data-supplier-id="${item.supplierId}">编辑</button>`);
    buttons.push(item.status === 'ENABLED'
      ? `<button class="table-action" data-srm-supplier-action="disable" data-supplier-id="${item.supplierId}">停用</button>`
      : `<button class="table-action" data-srm-supplier-action="enable" data-supplier-id="${item.supplierId}">启用</button>`);
  }
  if (options.admissionActions) {
    buttons.push(`<button class="table-action" data-srm-supplier-action="submit" data-supplier-id="${item.supplierId}">提交</button>`);
    buttons.push(`<button class="table-action" data-srm-supplier-action="approve" data-supplier-id="${item.supplierId}">通过</button>`);
    buttons.push(`<button class="table-action" data-srm-supplier-action="reject" data-supplier-id="${item.supplierId}">驳回</button>`);
  }
  return `<div class="table-actions">${buttons.join('')}</div>`;
}

function toolbar(labels) {
  return `
    <div class="toolbar">
      ${labels.map((label) => `<label>${label}<input value="" placeholder="查询条件" /></label>`).join('')}
      <button class="ghost-button" type="button">查询</button>
      <button class="ghost-button" type="button">重置</button>
      <button class="ghost-button" type="button">新增</button>
    </div>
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

function field(label, value) {
  return `
    <div class="detail-field">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `;
}

function emptyBlock(title, text) {
  return `
    <section class="section-block">
      <div class="section-title"><h3>${title}</h3></div>
      <div class="empty-state">${text}</div>
    </section>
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

function statusBadge(status, label = status) {
  const normalized = String(status || '').toUpperCase();
  const ok = ['ADMITTED', 'ACTIVE', 'VALID', 'ENABLED', 'LOW'].includes(normalized);
  const warn = ['DRAFT', 'PENDING_REVIEW', 'EXPIRING', 'MEDIUM', 'POTENTIAL', 'SUSPENDED'].includes(normalized);
  const off = ['REJECTED', 'EXPIRED', 'BLACKLIST', 'CRITICAL', 'DISABLED', 'HIGH'].includes(normalized);
  return `<span class="badge ${ok ? 'ok' : warn ? 'warn' : off ? 'off' : 'info'}">${label}</span>`;
}
