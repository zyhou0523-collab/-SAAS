import {
  codingRules,
  demoLogins,
  dictionaryTypes,
  files,
  integrationLogs,
  isSuperAdmin,
  moduleCatalog,
  moduleGrantsForTenant,
  mdmCustomers,
  mdmLocations,
  mdmMaterials,
  mdmPlants,
  mdmRules,
  mdmSuppliers,
  mdmUnits,
  mdmWarehouses,
  operationLogs,
  organizations,
  packagePlans,
  roles,
  tenantOnlyRows,
  tenantRows,
  tenants,
  users,
  messages
} from '../mock/foundation-data.js?v=5613c';
import { renderSrmDashboard } from '../views/srm/dashboard.js?v=5613';
import {
  renderDeliveryIntegrationDetailPage,
  renderDeliveryIntegrationPage,
  renderDeliveryNoticeDetailPage,
  renderDeliveryNoticePage
} from '../views/srm/delivery-notices.js?v=5613';
import {
  renderFulfillmentExceptionDetailPage,
  renderFulfillmentExceptionPage,
  renderFulfillmentResultDetailPage,
  renderFulfillmentResultPage,
  renderInvoiceDetailPage,
  renderInvoicePage,
  renderReconciliationDetailPage,
  renderReconciliationPage
} from '../views/srm/fulfillment-settlement.js?v=5613';
import {
  renderOrderChangeRecordDetailPage,
  renderOrderChangeRecordPage,
  renderOrderConfirmDetailPage,
  renderOrderConfirmPage,
  renderPurchaseOrderDetailPage,
  renderPurchaseOrderPage
} from '../views/srm/purchase-orders.js?v=5613';
import {
  renderSupplierAdmissionDetailPage,
  renderSupplierAdmissionPage,
  renderSupplierProfileDetailPage,
  renderSupplierProfilePage,
  renderSupplierQualificationDetailPage,
  renderSupplierQualificationPage,
  renderSupplierUserBindingDetailPage,
  renderSupplierUserBindingPage
} from '../views/srm/suppliers.js?v=5613';
import {
  renderInquiryDetailPage,
  renderInquiryListPage,
  renderPriceCompareDetailPage,
  renderPriceComparePage,
  renderQuotationDetailPage,
  renderQuotationListPage
} from '../views/srm/sourcing.js?v=5613';
import { pageSizeOptions, paginateRows, renderPagination } from '../utils/pagination.js';

const moduleDescriptions = {
  PLATFORM: '平台底座能力，包含租户、权限、日志、配置和运行治理。',
  MDM: '主数据中心为 SRM、WMS、MES 等模块提供共享基础数据。',
  SRM: '供应商协同模块承载 SRM 业务闭环。',
  WMS: '新 SaaS 平台内的仓储模块边界，与旧 WMS 项目并行。',
  MES: '生产执行模块边界，后续承接工单、工序、报工和异常。',
  QMS: '质量模块授权占位，后续承载检验与不合格处理。',
  EAM: '设备资产模块授权占位，后续承载设备台账和维保。',
  REPORT: '报表与数据看板模块，按租户授权动态展示。',
  AI: 'AI 助手授权占位，后续接知识库和智能问答。'
};

export function renderLogin(error = '') {
  return `
    <main class="login-page">
      <section class="login-panel">
        <div>
          <p class="eyebrow">Manufacturing Supply Chain SaaS</p>
          <h1>渚涘簲閾?SaaS 骞冲彴</h1>
          <p class="login-copy">鐧诲綍涓嶅悓婕旂ず璐﹀彿锛屽彲楠岃瘉绉熸埛銆佽鑹层€佹ā鍧楁巿鏉冨拰鑿滃崟闅旂鏁堟灉銆?/p>
        </div>
        <form class="login-form" data-login-form>
          <label>
            璐﹀彿
            <input name="username" value="superadmin" autocomplete="username" />
          </label>
          <label>
            瀵嗙爜
            <input name="password" type="password" value="admin123" autocomplete="current-password" />
          </label>
          ${error ? `<div class="form-error">${error}</div>` : ''}
          <button type="submit">鐧诲綍骞冲彴</button>
        </form>
        <div class="demo-logins">
          ${demoLogins().map((account) => `
            <button type="button" data-login-user="${account.username}" data-login-pass="${account.password}">
              <strong>${account.username}</strong>
              <span>${account.tenantCode} / ${account.roleCodes.join(', ')}</span>
            </button>
          `).join('')}
        </div>
      </section>
      <aside class="login-side">
        <div><span class="status-dot"></span>骞冲彴瓒呯骇绠＄悊鍛樺彲璺ㄧ鎴风鐞嗐€?/div>
        <div><span class="status-dot amber"></span>绉熸埛绠＄悊鍛樺拰涓氬姟鐢ㄦ埛鍙兘鐪嬪埌鏈鎴锋暟鎹€?/div>
      </aside>
    </main>
  `;
}

export function renderDashboard(session, visibleMenus) {
  const tenantName = session.tenant?.tenantName || '平台级账号';
  const tenantCount = isSuperAdmin(session.user) ? tenants.length : 1;
  const userCount = tenantOnlyRows(session, users).length;
  const moduleNames = session.authorizedModules.map((module) => module.moduleName).join('、') || '无';

  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">Platform Foundation</p>
        <h2>骞冲彴搴曞骇宸ヤ綔鍙?/h2>
        <p>褰撳墠鐧诲綍锛?{session.user.displayName}锛屾暟鎹寖鍥达細${session.user.dataScope}锛岀鎴凤細${tenantName}銆?/p>
      </div>
      <div class="health-card">
        <span class="health-label">鍚庣鍋ュ悍</span>
        <strong id="healthStatus">妫€娴嬩腑</strong>
      </div>
    </section>
    <section class="overview-grid">
      ${metricCard('鍙绉熸埛', tenantCount, isSuperAdmin(session.user) ? '骞冲彴绠＄悊鍛樺彲鏌ョ湅鍏ㄩ儴绉熸埛' : '宸茶嚜鍔ㄩ檺瀹氫负褰撳墠绉熸埛')}
      ${metricCard('鍙鐢ㄦ埛', userCount, '鐢ㄦ埛銆佺粍缁囥€佽鑹叉寜 tenant_id 闅旂')}
      ${metricCard('鎺堟潈妯″潡', session.authorizedModules.length, moduleNames)}
      ${metricCard('鍙鑿滃崟', countMenuLeaves(visibleMenus) + 1, '鐢辫鑹叉潈闄愬拰妯″潡鎺堟潈鍏卞悓鍐冲畾')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>绉熸埛闅旂楠岃瘉</h3>
        <span>${session.user.platformSuperAdmin ? '平台级视图' : session.user.tenantCode}</span>
      </div>
      ${table(['瀵硅薄', '褰撳墠鍙鑼冨洿', '闅旂渚濇嵁'], [
        ['租户数据', isSuperAdmin(session.user) ? '全部租户' : session.user.tenantCode, 'tenant_id + 平台超级管理员例外'],
        ['菜单数据', visibleMenus.map((menu) => menu.title).join('、'), '角色 + 模块授权'],
        ['文件/消息/日志', isSuperAdmin(session.user) ? '全部租户记录' : '仅本租户记录', '统一租户上下文']
      ])}
    </section>
  `;
}

export function renderPage(route, session) {
  const path = route.canonicalPath || route.path;

  const specializedSrmPage = renderSpecializedSrmPage(route, session);
  if (specializedSrmPage) {
    return specializedSrmPage;
  }

  const splitPage = renderSrmSplitPage(route, session);
  if (splitPage) {
    return splitPage;
  }

  if (path === '/srm/dashboard') {
    return renderSrmDashboard(session);
  }
  if (path === '/srm/suppliers/list') {
    return renderSupplierProfilePage(session);
  }
  if (path === '/srm/supplier-admission/list') {
    return renderSupplierAdmissionPage(session);
  }
  if (path === '/srm/supplier-qualifications/list') {
    return renderSupplierQualificationPage(session);
  }
  if (path === '/srm/supplier-users/list') {
    return renderSupplierUserBindingPage(session);
  }
  if (path === '/srm/inquiries/list') {
    return renderInquiryListPage(session);
  }
  if (path === '/srm/quotations/list') {
    return renderQuotationListPage(session);
  }
  if (path === '/srm/price-compare/list') {
    return renderPriceComparePage(session);
  }
  if (path === '/srm/purchase-orders/list') {
    return renderPurchaseOrderPage(session);
  }
  if (path === '/srm/order-confirms/list') {
    return renderOrderConfirmPage(session);
  }
  if (path === '/srm/order-change-records/list') {
    return renderOrderChangeRecordPage(session);
  }
  if (path === '/srm/delivery-notices/list') {
    return renderDeliveryNoticePage(session);
  }
  if (path === '/srm/delivery-integration-records/list') {
    return renderDeliveryIntegrationPage(session);
  }
  if (path === '/srm/fulfillment-results/list') {
    return renderFulfillmentResultPage(session);
  }
  if (path === '/srm/fulfillment-exceptions/list') {
    return renderFulfillmentExceptionPage(session);
  }
  if (path === '/srm/reconciliations/list') {
    return renderReconciliationPage(session);
  }
  if (path === '/srm/invoices/list') {
    return renderInvoicePage(session);
  }
  if (route.path === '/tenant/list') {
    return renderTenants(session);
  }
  if (route.path === '/tenant/packages') {
    return renderPackages();
  }
  if (route.path === '/tenant/modules') {
    return renderModuleGrants(session);
  }
  if (route.path === '/settings/users' || route.path === '/settings/organizations') {
    return renderUsersAndOrganizations(session);
  }
  if (route.path === '/settings/roles' || route.path === '/settings/menus') {
    return renderRoles(session);
  }
  if (route.path === '/settings/dictionaries') {
    return renderDictionaries(session);
  }
  if (route.path === '/settings/coding-rules') {
    return renderCodingRules(session);
  }
  if (route.path === '/settings/files') {
    return renderFiles(session);
  }
  if (route.path === '/settings/messages') {
    return renderMessages(session);
  }
  if (route.path === '/settings/logs' || route.path === '/integration/logs' || route.path === '/settings/login-logs') {
    return renderLogs(session);
  }
  if (route.path === '/mdm/materials') {
    return renderMdmMaterials(session);
  }
  if (route.path === '/mdm/suppliers') {
    return renderMdmSuppliers(session);
  }
  if (route.path === '/mdm/customers') {
    return renderMdmCustomers(session);
  }
  if (['/mdm/warehouses', '/mdm/plants', '/mdm/areas', '/mdm/locations'].includes(route.path)) {
    return renderMdmWarehouses(session);
  }
  if (['/mdm/units', '/mdm/barcode-rules', '/mdm/sn-rules', '/mdm/batch-rules'].includes(route.path)) {
    return renderMdmRules(session);
  }
  return renderPlaceholder(route, session);
}

function renderSpecializedSrmPage(route, session) {
  const pattern = route.pattern || route.path;
  const id = route.params?.id || route.params?.inquiryId;
  if (!id || !route.path.startsWith('/srm/')) {
    return null;
  }

  const detailRoutes = {
    '/srm/suppliers/detail/:id': () => renderSupplierProfileDetailPage(session, id),
    '/srm/suppliers/edit/:id': () => renderSupplierProfileDetailPage(session, id),
    '/srm/supplier-admission/detail/:id': () => renderSupplierAdmissionDetailPage(session, id),
    '/srm/supplier-admission/audit/:id': () => renderSupplierAdmissionDetailPage(session, id),
    '/srm/supplier-qualifications/detail/:id': () => renderSupplierQualificationDetailPage(session, id),
    '/srm/supplier-qualifications/edit/:id': () => renderSupplierQualificationDetailPage(session, id),
    '/srm/supplier-users/detail/:id': () => renderSupplierUserBindingDetailPage(session, id),
    '/srm/supplier-users/edit/:id': () => renderSupplierUserBindingDetailPage(session, id),
    '/srm/inquiries/detail/:id': () => renderInquiryDetailPage(session, id),
    '/srm/quotations/detail/:id': () => renderQuotationDetailPage(session, id),
    '/srm/quotations/submit/:id': () => renderQuotationDetailPage(session, id),
    '/srm/price-compare/detail/:id': () => renderPriceCompareDetailPage(session, id),
    '/srm/purchase-orders/detail/:id': () => renderPurchaseOrderDetailPage(session, id),
    '/srm/purchase-orders/confirm/:id': () => renderPurchaseOrderDetailPage(session, id),
    '/srm/order-confirms/detail/:id': () => renderOrderConfirmDetailPage(session, id),
    '/srm/order-change-records/detail/:id': () => renderOrderChangeRecordDetailPage(session, id),
    '/srm/delivery-notices/detail/:id': () => renderDeliveryNoticeDetailPage(session, id),
    '/srm/delivery-notices/edit/:id': () => renderDeliveryNoticeDetailPage(session, id),
    '/srm/delivery-integration-records/detail/:id': () => renderDeliveryIntegrationDetailPage(session, id),
    '/srm/fulfillment-results/detail/:id': () => renderFulfillmentResultDetailPage(session, id),
    '/srm/fulfillment-exceptions/detail/:id': () => renderFulfillmentExceptionDetailPage(session, id),
    '/srm/reconciliations/detail/:id': () => renderReconciliationDetailPage(session, id),
    '/srm/reconciliations/confirm/:id': () => renderReconciliationDetailPage(session, id),
    '/srm/invoices/detail/:id': () => renderInvoiceDetailPage(session, id),
    '/srm/invoices/edit/:id': () => renderInvoiceDetailPage(session, id)
  };

  return detailRoutes[pattern]?.() || null;
}

function renderSrmSplitPage(route, session) {
  if (!route.listPath || !route.pageMode || !route.path.startsWith('/srm/')) {
    return null;
  }

  const modeLabels = {
    create: '鏂板',
    edit: '缂栬緫',
    detail: '璇︽儏',
    audit: '瀹℃牳',
    publish: '鍙戝竷',
    submit: '鎻愪氦',
    confirm: '纭'
  };
  const modeLabel = modeLabels[route.pageMode] || route.pageMode;
  const businessId = route.params?.id || route.params?.inquiryId || '鑷姩鐢熸垚';

  return pageShell(route.title, `SRM ${modeLabel} 页面，按当前路由承载列表之外的业务查看和处理动作。`, `
    <div class="action-row">
      <button class="ghost-button" data-route="${route.listPath}">杩斿洖鍒楄〃</button>
    </div>
    <div class="split-grid">
      <div>
      <div class="section-title">
        <h3>鍩虹淇℃伅</h3>
        <span>${modeLabel}</span>
      </div>
      <div class="detail-grid">
        ${field('褰撳墠绉熸埛', session.user.tenantCode || 'PLATFORM')}
        ${field('椤甸潰绫诲瀷', modeLabel)}
        ${field('涓氬姟鏍囪瘑', businessId)}
        ${field('鏁版嵁鑼冨洿', session.user.dataScope)}
      </div>
      </div>
      <div>
      <div class="section-title">
        <h3>澶勭悊璁板綍</h3>
        <span>${route.listPath}</span>
      </div>
        ${table(['项目', '内容'], [
          ['所属路由', route.pattern || route.path],
          ['返回列表', route.listPath],
          ['租户隔离', '后端按 tenant_id 过滤，供应商门户按 supplier_id 过滤'],
          ['页面状态', 'Preview Mode 保留路由，正式表单按同一路径接入']
        ])}
      </div>
    </div>
  `);
}

function countMenuLeaves(items) {
  return items.reduce((sum, item) => {
    if (item.children?.length) {
      return sum + countMenuLeaves(item.children);
    }
    return sum + 1;
  }, 0);
}

function renderTenants(session) {
  const rows = tenantRows(session, tenants).map((tenant) => [
    tenant.tenantCode,
    tenant.tenantName,
    tenant.contactName,
    tenant.contactPhone,
    statusBadge(tenant.status),
    tenant.packageId,
    tenant.expireTime
  ]);
  return pageShell('租户管理', '新增、编辑、启用、停用、查看和列表查询的租户管理能力骨架。', `
    ${pagedTable('platform.tenants', ['租户编码', '租户名称', '联系人', '电话', '状态', '套餐', '到期时间'], rows)}
  `);
}

function renderPackages() {
  const rows = packagePlans.map((plan) => [
    plan.packageName,
    plan.moduleCodes.join('、'),
    plan.userLimit,
    plan.supplierLimit,
    plan.warehouseLimit,
    `${plan.validDays} 天`
  ]);
  return pageShell('套餐管理', '控制模块、用户数、供应商数、仓库数和有效期。', `
    ${pagedTable('platform.packages', ['套餐', '模块', '用户数', '供应商数', '仓库数', '有效期'], rows)}
  `);
}

function renderModuleGrants(session) {
  const rows = isSuperAdmin(session.user)
    ? tenants.flatMap((tenant) => moduleGrantsForTenant(tenant.tenantId).map((grant) => ({ ...grant, tenantName: tenant.tenantName })))
    : moduleGrantsForTenant(session.user.tenantId).map((grant) => ({ ...grant, tenantName: session.tenant.tenantName }));
  const tableRows = rows.map((grant) => [
    grant.tenantName,
    grant.moduleName,
    grant.enabled ? '<span class="badge ok">已开通</span>' : '<span class="badge off">未开通</span>',
    grant.expireTime
  ]);

  return pageShell('模块授权', '按租户开通或关闭 SRM、WMS、MES、QMS、EAM、数据看板、AI 助手。', `
    ${pagedTable('platform.moduleGrants', ['租户', '模块', '授权状态', '到期时间'], tableRows)}
  `);
}

function renderUsersAndOrganizations(session) {
  const scopedUsers = tenantOnlyRows(session, users).filter((user) => user.username !== 'superadmin' || isSuperAdmin(session.user));
  const userRows = scopedUsers.map((user) => [
    user.username,
    user.displayName,
    user.tenantCode || 'PLATFORM',
    user.roleCodes.join('、'),
    user.dataScope
  ]);
  const organizationRows = tenantOnlyRows(session, organizations).map((org) => [
    org.orgName,
    org.tenantId,
    org.parentId || '-',
    statusBadge(org.status)
  ]);
  return pageShell('用户与组织', '统一用户、组织、角色、菜单、按钮权限和数据权限框架的租户内视图。', `
    <div class="split-grid">
      <div>
        <h3>鐢ㄦ埛</h3>
        ${pagedTable('platform.users', ['璐﹀彿', '濮撳悕', '绉熸埛', '瑙掕壊', '鏁版嵁鑼冨洿'], userRows)}
      </div>
      <div>
        <h3>缁勭粐</h3>
        ${pagedTable('platform.organizations', ['缁勭粐', '绉熸埛', '涓婄骇', '鐘舵€'], organizationRows)}
      </div>
    </div>
  `);
}

function renderRoles(session) {
  const scopedRoles = isSuperAdmin(session.user) ? roles : roles.filter((role) => role.tenantId === session.user.tenantId);
  const rows = scopedRoles.map((role) => [
    role.roleCode,
    role.roleName,
    role.tenantId || 'PLATFORM',
    role.dataScope,
    role.permissions.slice(0, 6).join('、')
  ]);
  return pageShell('角色与菜单权限', '角色决定菜单与按钮，数据范围决定查询可见边界。', `
    ${pagedTable('platform.roles', ['角色编码', '角色名称', '租户', '数据范围', '权限点'], rows)}
  `);
}

function renderDictionaries(session) {
  const rows = tenantRows(session, dictionaryTypes).map((dict) => [
    dict.dictType,
    dict.dictName,
    dict.tenantId || 'GLOBAL',
    statusBadge(dict.status)
  ]);
  return pageShell('字典管理', '维护订单状态、审批状态、业务类型、单据类型、启停状态等通用枚举。', `
    ${pagedTable('platform.dictionaries', ['字典类型', '字典名称', '租户', '状态'], rows)}
  `);
}

function renderCodingRules(session) {
  const rows = tenantOnlyRows(session, codingRules).map((rule) => [
    rule.ruleName,
    rule.tenantId,
    rule.prefix,
    rule.datePattern,
    rule.sequenceLength,
    rule.nextSequence
  ]);
  return pageShell('编码规则', '按租户独立配置采购订单号、送货单号、入库单号、出库单号、对账单号等业务单号。', `
    ${pagedTable('platform.codingRules', ['规则名称', '租户', '前缀', '日期格式', '流水长度', '下一流水'], rows)}
  `);
}

function renderFiles(session) {
  const rows = tenantOnlyRows(session, files).map((file) => [
    file.fileName,
    file.tenantId,
    file.fileType,
    file.fileSize,
    file.uploader
  ]);
  return pageShell('文件中心', '管理合同、报价单、送货单、附件、导入模板等文件元数据。', `
    ${pagedTable('platform.files', ['文件名', '租户', '类型', '大小', '上传人'], rows)}
  `);
}

function renderMessages(session) {
  const scoped = tenantOnlyRows(session, messages).filter((message) =>
    isSuperAdmin(session.user) || ['TENANT_ADMIN'].includes(session.user.userType) || message.receiver === session.user.username
  );
  const rows = scoped.map((message) => [
    message.title,
    message.tenantId,
    message.receiver,
    message.messageType,
    message.readStatus
  ]);
  return pageShell('消息中心', '预留待办、预警、站内通知能力。普通用户只看自己的消息。', `
    ${pagedTable('platform.messages', ['标题', '租户', '接收人', '类型', '状态'], rows)}
  `);
}

function renderLogs(session) {
  const operationRows = tenantOnlyRows(session, operationLogs).map((log) => [
    log.action,
    log.tenantId,
    log.operator,
    log.content
  ]);
  const integrationRows = tenantOnlyRows(session, integrationLogs).map((log) => [
    log.systemCode,
    log.tenantId,
    log.status,
    log.summary
  ]);
  return pageShell('日志中心', '操作日志记录关键业务动作，接口日志预留 ERP、SAP、第三方系统对接记录。', `
    <div class="split-grid">
      <div>
        <h3>操作日志</h3>
        ${pagedTable('platform.operationLogs', ['动作', '租户', '操作人', '内容'], operationRows)}
      </div>
      <div>
        <h3>接口日志</h3>
        ${pagedTable('platform.integrationLogs', ['系统', '租户', '状态', '摘要'], integrationRows)}
      </div>
    </div>
  `);
}

function renderMdmMaterials(session) {
  const rows = tenantOnlyRows(session, mdmMaterials).map((item) => [
    item.materialCode,
    item.materialName,
    item.productCode,
    item.unitCode,
    item.manageSnFlag ? '是' : '否',
    item.manageBatchFlag ? '是' : '否',
    item.sapPlant,
    item.sapStorageLocation
  ]);
  return pageShell('物料/产品主数据', '统一 material_code，同时兼容 WMS product_code、SN 管理、SAP 工厂和库存地点字段。', `
    ${pagedTable('mdm.materials', ['物料编码', '物料名称', 'WMS 产品编码', '单位', 'SN', '批次', 'SAP 工厂', 'SAP 库存地点'], rows)}
  `);
}

function renderMdmSuppliers(session) {
  return pageShell('渚涘簲鍟嗕富鏁版嵁', '渚涘簲鍟嗙敱 MDM/SRM 缁熶竴娌荤悊锛學MS 鍏ュ簱鍜?VMI 鍦烘櫙寮曠敤渚涘簲鍟嗙紪鐮佷笌蹇収。', `
    ${table(['供应商编码', '供应商名称', '类型', 'VMI', 'WMS 兼容编码', '状态'], tenantOnlyRows(session, mdmSuppliers).map((item) => [
      item.supplierCode,
      item.supplierName,
      item.supplierType,
      item.vmiFlag ? '是' : '否',
      item.legacyWmsCode,
      item.status
    ]))}
  `);
}

function renderMdmCustomers(session) {
  return pageShell('客户主数据', '客户、货主和 VMI 客户先统一纳入客户主数据，后续可按货主模型拆分。', `
    ${table(['客户编码', '客户名称', '类型', 'VMI', 'WMS 兼容编码', '状态'], tenantOnlyRows(session, mdmCustomers).map((item) => [
      item.customerCode,
      item.customerName,
      item.customerType,
      item.vmiFlag ? '是' : '否',
      item.legacyWmsCode,
      item.status
    ]))}
  `);
}

function renderMdmWarehouses(session) {
  return pageShell('工厂仓库库位', '兼容 WMS 仓库、库区、库位、SAP 工厂、SAP 库存地点和库位冻结字段。', `
    <div class="split-grid">
      <div>
        <h3>宸ュ巶涓庝粨搴?/h3>
        ${table(['绫诲瀷', '缂栫爜', '鍚嶇О', 'SAP 宸ュ巶', 'SAP 搴撳瓨鍦扮偣'], [
          ...tenantOnlyRows(session, mdmPlants).map((item) => ['宸ュ巶', item.plantCode, item.plantName, item.sapPlantCode, '-']),
          ...tenantOnlyRows(session, mdmWarehouses).map((item) => ['浠撳簱', item.warehouseCode, item.warehouseName, item.sapPlantCode, item.sapStorageLocation])
        ])}
      </div>
      <div>
        <h3>搴撳尯搴撲綅</h3>
        ${table(['浠撳簱', '搴撳尯', '搴撲綅', '璐ㄩ噺闄愬埗', '鍐荤粨'], tenantOnlyRows(session, mdmLocations).map((item) => [
          item.warehouseCode,
          item.areaCode,
          item.locationCode,
          item.qualityStatusLimit,
          item.frozenFlag ? '是' : '否'
        ]))}
      </div>
    </div>
  `);
}

function renderMdmRules(session) {
  return pageShell('单位与规则', '单位、条码规则、SN 规则和批次规则按租户独立配置。', `
    <div class="split-grid">
      <div>
        <h3>鍗曚綅</h3>
        ${table(['鍗曚綅缂栫爜', '鍗曚綅鍚嶇О', '鍩虹鍗曚綅', '鐘舵€'], tenantOnlyRows(session, mdmUnits).map((item) => [
          item.unitCode,
          item.unitName,
          item.baseUnitFlag ? '是' : '否',
          item.status
        ]))}
      </div>
      <div>
        <h3>瑙勫垯</h3>
        ${table(['瑙勫垯绫诲瀷', '瑙勫垯缂栫爜', '瑙勫垯鍚嶇О', '绀轰緥'], tenantOnlyRows(session, mdmRules).map((item) => [
          item.ruleType,
          item.ruleCode,
          item.ruleName,
          item.sampleCode
        ]))}
      </div>
    </div>
  `);
}

function renderPlaceholder(route, session) {
  const authorized = session.authorizedModules.some((module) => module.moduleCode === route.moduleCode) || !['SRM', 'WMS', 'MES', 'QMS', 'EAM', 'REPORT', 'AI'].includes(route.moduleCode);
  return pageShell(route.title, moduleDescriptions[route.moduleCode] || '模块能力建设预留。', `
    <section class="placeholder-panel">
      <div class="placeholder-step active">
        <span>01</span>
        <strong>授权状态</strong>
        <p>${authorized ? '当前租户已授权该模块。' : '当前租户未授权该模块，菜单不会展示。'}</p>
      </div>
      <div class="placeholder-step">
        <span>02</span>
        <strong>租户隔离</strong>
        <p>后续业务表必须带 tenant_id，查询默认追加当前租户条件。</p>
      </div>
      <div class="placeholder-step">
        <span>03</span>
        <strong>复用底座</strong>
        <p>业务模块复用用户、权限、字典、编码、文件、消息和日志能力。</p>
      </div>
    </section>
  `);
}

function pageShell(title, description, content) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">SaaS Foundation</p>
        <h2>${title}</h2>
        <p>${description}</p>
      </div>
    </section>
    <section class="section-block">${content}</section>
  `;
}

function metricCard(label, value, text) {
  return `
    <article class="module-card">
      <span>${label}</span>
      <h3>${value}</h3>
      <p>${text}</p>
    </article>
  `;
}

function pagedTable(pageId, headers, rows) {
  const page = paginateRows(pageId, rows);
  return `${table(headers, page.rows, { skipAutoPagination: true })}${renderPagination(page)}`;
}

function table(headers, rows, options = {}) {
  if (!options.skipAutoPagination && rows.length > pageSizeOptions[0]) {
    const pageId = `auto.${headers.join('|')}`;
    const page = paginateRows(pageId, rows);
    return `${table(headers, page.rows, { skipAutoPagination: true })}${renderPagination(page)}`;
  }

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.length ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${headers.length}">鏆傛棤鏁版嵁</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function field(label, value) {
  return `
    <div class="detail-field">
      <span>${label}</span>
      <strong>${value || '-'}</strong>
    </div>
  `;
}

function statusBadge(status) {
  return status === 'ENABLED' ? '<span class="badge ok">鍚敤</span>' : '<span class="badge off">鍋滅敤</span>';
}

export { moduleCatalog };
