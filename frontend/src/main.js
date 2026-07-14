import { menus } from './config/menu.js';
import { findRoute } from './config/routes.js';
import {
  authenticate,
  canAccessRoute,
  getVisibleMenusForSession,
  headersForSession,
  messages,
  organizations
} from './mock/foundation-data.js?v=5613c';
import { renderDashboard, renderLogin, renderPage } from './pages/placeholders.js?v=5613';
import { handleSrmDeliveryNoticeAction } from './views/srm/delivery-notices.js?v=5613';
import { handleSrmFulfillmentSettlementAction } from './views/srm/fulfillment-settlement.js?v=5613';
import { handleSrmPurchaseOrderAction } from './views/srm/purchase-orders.js?v=5613';
import { handleSrmSupplierAction } from './views/srm/suppliers.js?v=5613';
import { handleSrmSourcingAction } from './views/srm/sourcing.js?v=5613';
import { handlePaginationChange, handlePaginationClick } from './utils/pagination.js';

const app = document.querySelector('#app');
const sessionKey = 'supply-chain-saas-platform.session';
const menuExpandKey = 'supply-chain-saas-platform.menu-expanded';
const menuCollapseKey = 'supply-chain-saas-platform.menu-collapsed';
const visitedTagsKey = 'supply-chain-saas-platform.visited-tags';
const platformApiBaseUrl = window.__PLATFORM_API_BASE_URL__ || 'http://127.0.0.1:8080/api/platform';

let loginError = '';
let activeModal = '';

function getSession() {
  try {
    const raw = localStorage.getItem(sessionKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem(sessionKey);
    return null;
  }
}

function setSession(session) {
  localStorage.setItem(sessionKey, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(sessionKey);
}

function getCurrentPath() {
  const hashPath = window.location.hash.replace(/^#/, '');
  return hashPath && hashPath !== '/login' ? hashPath : '/dashboard';
}

function navigate(path) {
  const targetHash = `#${path}`;
  if (window.location.hash === targetHash) {
    render();
    return;
  }
  window.location.hash = path;
  window.requestAnimationFrame(() => {
    if (getCurrentPath() === path) {
      render();
    }
  });
}

function getExpandedMenuKeys() {
  try {
    return normalizeMenuKeys(JSON.parse(localStorage.getItem(menuExpandKey) || '[]'));
  } catch {
    localStorage.removeItem(menuExpandKey);
    return new Set();
  }
}

function setExpandedMenuKeys(keys) {
  localStorage.setItem(menuExpandKey, JSON.stringify([...keys]));
}

function getCollapsedMenuKeys() {
  try {
    return normalizeMenuKeys(JSON.parse(localStorage.getItem(menuCollapseKey) || '[]'));
  } catch {
    localStorage.removeItem(menuCollapseKey);
    return new Set();
  }
}

function setCollapsedMenuKeys(keys) {
  localStorage.setItem(menuCollapseKey, JSON.stringify([...keys]));
}

function normalizeMenuKeys(keys) {
  const normalized = [];
  (Array.isArray(keys) ? keys : []).forEach((key) => {
    const value = String(key);
    const sameLevelIndex = normalized.findIndex((item) => isSameMenuLevel(item, value));
    if (sameLevelIndex >= 0) {
      normalized.splice(sameLevelIndex, 1);
    }
    normalized.push(value);
  });
  return new Set(normalized);
}

function toggleExpandedMenuKey(key, isOpen) {
  const expandedKeys = getExpandedMenuKeys();
  const collapsedKeys = getCollapsedMenuKeys();
  if (isOpen) {
    expandedKeys.delete(key);
    collapsedKeys.add(key);
  } else {
    [...expandedKeys].forEach((expandedKey) => {
      if (isSameMenuLevel(expandedKey, key)) {
        expandedKeys.delete(expandedKey);
      }
    });
    [...collapsedKeys].forEach((collapsedKey) => {
      if (isSameMenuLevel(collapsedKey, key)) {
        collapsedKeys.delete(collapsedKey);
      }
    });
    expandedKeys.add(key);
    collapsedKeys.delete(key);
  }
  setExpandedMenuKeys(expandedKeys);
  setCollapsedMenuKeys(collapsedKeys);
}

function isSameMenuLevel(left, right) {
  const leftParts = String(left).split('/');
  const rightParts = String(right).split('/');
  if (leftParts.length !== rightParts.length) {
    return false;
  }
  return leftParts.slice(0, -1).join('/') === rightParts.slice(0, -1).join('/');
}

function getVisitedTags() {
  try {
    return JSON.parse(localStorage.getItem(visitedTagsKey) || '[]');
  } catch {
    localStorage.removeItem(visitedTagsKey);
    return [];
  }
}

function setVisitedTags(tags) {
  localStorage.setItem(visitedTagsKey, JSON.stringify(tags.slice(-10)));
}

function rememberVisitedTag(route) {
  const path = route.path || route.actualPath || '/dashboard';
  const title = route.title || '页面';
  const tags = getVisitedTags().filter((tag) => tag.path !== path);
  tags.push({ path, title });
  setVisitedTags(tags);
}

function renderSidebar(activePath, visibleMenus) {
  const expandedKeys = getExpandedMenuKeys();
  const collapsedKeys = getCollapsedMenuKeys();
  const activeKeys = getActiveMenuKeys(visibleMenus, activePath);
  const openKeys = new Set([...expandedKeys]);
  activeKeys.forEach((key) => {
    if (!collapsedKeys.has(key)) {
      openKeys.add(key);
    }
  });

  return `
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-mark">SC</span>
        <div>
          <strong>供应链 SaaS</strong>
          <small>Platform Foundation</small>
        </div>
      </div>
      <nav class="menu">
        <button class="menu-link ${activePath === '/dashboard' ? 'active' : ''}" data-route="/dashboard">
          <span class="menu-badge">HO</span>
          <span>平台首页</span>
        </button>
        ${visibleMenus.map((menu, index) => renderMenuSection(menu, activePath, openKeys, menu.id || `module-${index}`)).join('')}
      </nav>
    </aside>
  `;
}

function renderMenuSection(menu, activePath, openKeys, menuKey) {
  const opened = openKeys.has(menuKey);
  return `
    <section class="menu-group ${opened ? 'open' : ''}">
      <button class="menu-title" type="button" data-menu-toggle="${menuKey}" data-menu-open="${opened}" aria-expanded="${opened}">
        <span class="menu-badge">${menu.badge}</span>
        <span>${menu.title}</span>
        <span class="menu-caret">${opened ? 'v' : '>'}</span>
      </button>
      <div class="submenu-list depth-1 ${opened ? 'expanded' : 'collapsed'}">
        ${opened ? menu.children.map((child, index) => renderMenuNode(child, activePath, openKeys, 2, `${menuKey}/${index}`)).join('') : ''}
      </div>
    </section>
  `;
}

function renderMenuNode(node, activePath, openKeys, depth, nodeKey) {
  if (node.children?.length) {
    const opened = openKeys.has(nodeKey);
    return `
      <div class="submenu-group depth-${depth} ${opened ? 'open' : ''}">
        <button class="submenu-group-title" type="button" data-menu-toggle="${nodeKey}" data-menu-open="${opened}" aria-expanded="${opened}">
          <span>${node.title}</span>
          <span class="menu-caret">${opened ? 'v' : '>'}</span>
        </button>
        <div class="submenu-list depth-${depth + 1} ${opened ? 'expanded' : 'collapsed'}">
          ${opened ? node.children.map((child, index) => renderMenuNode(child, activePath, openKeys, depth + 1, `${nodeKey}/${index}`)).join('') : ''}
        </div>
      </div>
    `;
  }

  return `
    <button class="submenu-link depth-${depth} ${activePath === node.path ? 'active' : ''}" data-route="${node.path}">
      ${node.title}
    </button>
  `;
}

function hasActiveDescendant(node, activePath) {
  if (node.path) {
    return node.path === activePath;
  }
  return Boolean(node.children?.some((child) => hasActiveDescendant(child, activePath)));
}

function getActiveMenuKeys(items, activePath, parentKey = '') {
  const keys = new Set();
  items.forEach((item, index) => {
    const key = parentKey ? `${parentKey}/${index}` : item.id || `module-${index}`;
    if (item.children?.length) {
      const childKeys = getActiveMenuKeys(item.children, activePath, key);
      if (childKeys.size || hasActiveDescendant(item, activePath)) {
        keys.add(key);
        childKeys.forEach((childKey) => keys.add(childKey));
      }
    }
  });
  return keys;
}

function renderShell(session) {
  const visibleMenus = normalizeMenuLabelsForDisplay(getVisibleMenusForSession(session, menus));
  const requestedPath = getCurrentPath();
  let route = findRoute(requestedPath);

  if (requestedPath !== '/dashboard' && !canAccessRoute(session, route)) {
    route = findRoute('/dashboard');
    navigate('/dashboard');
  }

  const currentPath = route.path;
  const activePath = route.listPath || route.canonicalPath || route.path;
  const content = currentPath === '/dashboard'
    ? renderDashboard(session, visibleMenus)
    : renderPage(route, session);
  rememberVisitedTag(route);

  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar(activePath, visibleMenus)}
      <main class="main-area">
        <header class="topbar">
          <div>
            <strong>${route.title}</strong>
            <span>${session.user.displayName} / ${session.user.tenantCode || 'PLATFORM'} / ${session.user.roleCodes.join(', ')}</span>
          </div>
          <button class="ghost-button" type="button" data-logout>退出</button>
        </header>
        <div class="content">
          ${content}
        </div>
      </main>
    </div>
  `;
  enhanceShellNavigation(route, session);

  if (currentPath === '/dashboard') {
    updateHealthStatus(session);
  }
}

function normalizeMenuLabelsForDisplay(items) {
  const labelsByPath = {
    '/srm/portal/home': '门户首页',
    '/srm/portal/todos': '待办事项',
    '/srm/portal/my-inquiries': '我的询价',
    '/srm/portal/my-quotations': '我的报价',
    '/srm/portal/my-orders': '我的订单',
    '/srm/portal/my-deliveries': '我的送货通知',
    '/srm/portal/my-fulfillment-results': '我的履约结果',
    '/srm/portal/my-reconciliations': '我的对账单',
    '/srm/portal/my-invoices': '我的发票',
    '/srm/portal/my-profile': '我的企业信息',
    '/srm/portal/my-qualifications': '我的资质信息'
  };

  return items.map((item) => {
    const children = item.children ? normalizeMenuLabelsForDisplay(item.children) : undefined;
    const portalGroup = Boolean(children?.length) && children.every((child) => child.path?.startsWith('/srm/portal/'));
    return {
      ...item,
      title: labelsByPath[item.path] || (portalGroup ? '供应商门户' : item.title),
      ...(children ? { children } : {})
    };
  });
}

function enhanceShellNavigation(route, session) {
  const topbar = document.querySelector('.topbar');
  if (topbar) {
    topbar.outerHTML = renderTopbar(route, session);
  }

  const mainArea = document.querySelector('.main-area');
  const content = document.querySelector('.content');
  if (mainArea && content) {
    content.insertAdjacentHTML('beforebegin', renderTagsView(route));
  }

  if (activeModal) {
    app.insertAdjacentHTML('beforeend', renderUiModal(session));
  }
}

function renderTopbar(route, session) {
  const breadcrumb = [route.section, route.group, route.title].filter(Boolean);
  const tenantName = session.tenant?.tenantName || '平台级账号';
  const roleText = session.user.roleCodes.join(', ');
  const userInitial = getUserInitial(session.user.displayName || session.user.username);

  return `
    <header class="topbar">
      <div class="topbar-main">
        <div class="breadcrumb">${breadcrumb.map((item) => `<span>${item}</span>`).join('<b>/</b>')}</div>
        <div class="topbar-title-row">
          <strong>${route.title}</strong>
          <span class="tenant-chip">${tenantName}</span>
          <span class="role-chip">${roleText}</span>
        </div>
      </div>
      <div class="topbar-actions">
        <button class="icon-button" type="button" title="刷新当前页" data-refresh>↻</button>
        <button class="icon-button" type="button" title="全屏" data-fullscreen>⛶</button>
        ${renderNoticeDropdown(session)}
        ${renderUserDropdown(session, userInitial)}
      </div>
    </header>
  `;
}

function renderNoticeDropdown(session) {
  const visibleMessages = getVisibleMessages(session);
  const unreadCount = visibleMessages.filter((item) => item.readStatus === 'UNREAD').length;
  const previewMessages = visibleMessages.slice(0, 4);

  return `
    <details class="topbar-dropdown notice-dropdown">
      <summary class="icon-button" title="消息通知">
        N
        ${unreadCount ? `<i>${unreadCount}</i>` : ''}
      </summary>
      <div class="dropdown-panel notice-panel">
        <div class="dropdown-title">
          <strong>消息通知</strong>
          <span>${unreadCount} 条未读</span>
        </div>
        <div class="notice-list">
          ${previewMessages.length ? previewMessages.map((item) => `
            <button class="notice-item" type="button" data-route="/settings/messages">
              <span class="notice-type ${item.messageType.toLowerCase()}">${messageTypeLabel(item.messageType)}</span>
              <strong>${item.title}</strong>
              <small>${item.readStatus === 'UNREAD' ? '未读' : '已读'}</small>
            </button>
          `).join('') : '<p class="empty-state">暂无可见消息。</p>'}
        </div>
        <button class="dropdown-link" type="button" data-route="/settings/messages">查看全部消息</button>
      </div>
    </details>
  `;
}

function renderUserDropdown(session, userInitial) {
  return `
    <details class="topbar-dropdown user-dropdown">
      <summary class="user-summary" title="用户菜单">
        <span class="avatar">${userInitial}</span>
        <span>
          <strong>${session.user.displayName}</strong>
          <small>${session.user.username}</small>
        </span>
      </summary>
      <div class="dropdown-panel user-panel">
        <div class="user-card-mini">
          <span class="avatar large">${userInitial}</span>
          <div>
            <strong>${session.user.displayName}</strong>
            <span>${session.user.tenantCode || 'PLATFORM'} / ${session.user.roleCodes.join(', ')}</span>
          </div>
        </div>
        <button type="button" data-ui-modal="profile">个人中心</button>
        <button type="button" data-ui-modal="password">修改密码</button>
        <button type="button" data-ui-modal="settings">布局设置</button>
        <button type="button" data-logout>退出登录</button>
      </div>
    </details>
  `;
}

function renderTagsView(route) {
  const tags = getVisitedTags();
  if (!tags.length) {
    return '';
  }

  return `
    <nav class="tags-view" aria-label="已访问页面">
      ${tags.map((tag) => `
        <span class="tag-view ${tag.path === route.path ? 'active' : ''}">
          <button type="button" data-route="${tag.path}">${tag.title}</button>
          ${tag.path === '/dashboard' ? '' : `<button class="tag-close" type="button" title="关闭页签" data-close-tag="${tag.path}">x</button>`}
        </span>
      `).join('')}
    </nav>
  `;
}

function renderUiModal(session) {
  if (!activeModal) {
    return '';
  }

  const user = session.user;
  const orgName = organizations.find((item) => item.orgId === user.orgId)?.orgName || '未绑定组织';
  const tenantName = session.tenant?.tenantName || '平台级账号';
  const userInitial = getUserInitial(user.displayName || user.username);
  const modalMap = {
    profile: `
      <div class="modal-card">
        <div class="modal-head">
          <strong>个人中心</strong>
          <button class="icon-button" type="button" data-ui-modal-close>x</button>
        </div>
        <div class="profile-panel">
          <span class="avatar profile-avatar">${userInitial}</span>
          <div class="detail-grid">
            ${modalField('姓名', user.displayName)}
            ${modalField('账号', user.username)}
            ${modalField('所属租户', tenantName)}
            ${modalField('所属组织', orgName)}
            ${modalField('当前角色', user.roleCodes.join(', '))}
            ${modalField('数据范围', user.dataScope)}
            ${modalField('手机号', 'Preview Mode 未接入')}
            ${modalField('邮箱', 'Preview Mode 未接入')}
            ${modalField('最近登录', '当前预览会话')}
          </div>
        </div>
      </div>
    `,
    password: `
      <div class="modal-card">
        <div class="modal-head">
          <strong>修改密码</strong>
          <button class="icon-button" type="button" data-ui-modal-close>x</button>
        </div>
        <form class="password-form" data-password-form>
          <label>原密码<input name="oldPassword" type="password" autocomplete="current-password"></label>
          <label>新密码<input name="newPassword" type="password" autocomplete="new-password"></label>
          <label>确认密码<input name="confirmPassword" type="password" autocomplete="new-password"></label>
          <p class="muted-text">当前为 Preview Mode，真实修改密码需接入正式认证服务。</p>
          <div class="form-error" data-password-message hidden></div>
          <div class="form-footer">
            <button class="ghost-button" type="button" data-ui-modal-close>取消</button>
            <button class="ghost-button button-primary" type="submit">保存</button>
          </div>
        </form>
      </div>
    `,
    settings: `
      <div class="modal-card">
        <div class="modal-head">
          <strong>布局设置</strong>
          <button class="icon-button" type="button" data-ui-modal-close>x</button>
        </div>
        <div class="settings-list">
          <label><input type="checkbox" checked disabled> 固定侧边栏</label>
          <label><input type="checkbox" checked disabled> 显示 TagsView</label>
          <label><input type="checkbox" checked disabled> 显示面包屑</label>
          <p class="muted-text">当前为轻量预览设置面板，后续可接入用户偏好保存。</p>
        </div>
      </div>
    `
  };

  return `
    <div class="modal-mask">
      ${modalMap[activeModal] || ''}
    </div>
  `;
}

function modalField(label, value) {
  return `
    <div class="detail-field">
      <span>${label}</span>
      <strong>${value || '-'}</strong>
    </div>
  `;
}

function getVisibleMessages(session) {
  return messages.filter((item) => {
    if (session.user.platformSuperAdmin) {
      return true;
    }
    if (item.receiver === session.user.username) {
      return true;
    }
    return session.user.roleCodes.includes('TENANT_ADMIN') && item.tenantId === session.user.tenantId;
  });
}

function messageTypeLabel(type) {
  const labels = {
    TODO: '待办',
    NOTICE: '通知',
    WARNING: '预警'
  };
  return labels[type] || type;
}

function getUserInitial(name) {
  return String(name || 'U').trim().slice(0, 1).toUpperCase();
}

function render() {
  const session = getSession();
  if (!session) {
    app.innerHTML = renderLogin(loginError);
    return;
  }
  renderShell(session);
}

async function updateHealthStatus(session) {
  const target = document.querySelector('#healthStatus');
  if (!target) {
    return;
  }

  try {
    const response = await fetch(`${platformApiBaseUrl}/health`, {
      headers: headersForSession(session)
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    target.textContent = payload.status === 'UP' ? 'UP' : '异常';
    target.classList.toggle('is-up', payload.status === 'UP');
  } catch {
    target.textContent = '未连接';
    target.classList.remove('is-up');
  }
}

document.addEventListener('click', (event) => {
  const activeSession = getSession();
  if (handlePaginationClick(event)) {
    render();
    return;
  }

  const actionRoute = resolveSrmActionRoute(event, getCurrentPath());
  if (actionRoute) {
    navigate(actionRoute);
    return;
  }

  if (handleSrmSupplierAction(event, activeSession)) {
    render();
    return;
  }
  if (handleSrmSourcingAction(event, activeSession)) {
    render();
    return;
  }
  if (handleSrmPurchaseOrderAction(event, activeSession)) {
    render();
    return;
  }
  if (handleSrmDeliveryNoticeAction(event, activeSession)) {
    render();
    return;
  }
  if (handleSrmFulfillmentSettlementAction(event, activeSession)) {
    render();
    return;
  }

  const menuToggle = event.target.closest('[data-menu-toggle]');
  if (menuToggle) {
    toggleExpandedMenuKey(menuToggle.dataset.menuToggle, menuToggle.dataset.menuOpen === 'true');
    render();
    return;
  }

  if (event.target.closest('[data-refresh]')) {
    render();
    return;
  }

  if (event.target.closest('[data-fullscreen]')) {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      document.documentElement.requestFullscreen?.();
    }
    return;
  }

  const modalButton = event.target.closest('[data-ui-modal]');
  if (modalButton) {
    activeModal = modalButton.dataset.uiModal;
    render();
    return;
  }

  if (event.target.closest('[data-ui-modal-close]') || event.target.classList.contains('modal-mask')) {
    activeModal = '';
    render();
    return;
  }

  const closeTagButton = event.target.closest('[data-close-tag]');
  if (closeTagButton) {
    const closedPath = closeTagButton.dataset.closeTag;
    const tags = getVisitedTags().filter((tag) => tag.path !== closedPath);
    setVisitedTags(tags);
    if (getCurrentPath() === closedPath) {
      navigate(tags[tags.length - 1]?.path || '/dashboard');
    } else {
      render();
    }
    return;
  }

  const routeButton = event.target.closest('[data-route]');
  if (routeButton) {
    activeModal = '';
    navigate(routeButton.dataset.route);
  }

  const demoButton = event.target.closest('[data-login-user]');
  if (demoButton) {
    const form = document.querySelector('[data-login-form]');
    form.elements.username.value = demoButton.dataset.loginUser;
    form.elements.password.value = demoButton.dataset.loginPass;
  }

  if (event.target.closest('[data-logout]')) {
    activeModal = '';
    clearSession();
    navigate('/login');
    render();
  }
});

document.addEventListener('change', (event) => {
  if (handlePaginationChange(event)) {
    render();
  }
});

function resolveSrmActionRoute(event, currentPath) {
  const supplierButton = event.target.closest('[data-srm-supplier-action]');
  if (supplierButton) {
    const supplierId = supplierButton.dataset.supplierId || 'DEMO-001';
    const action = supplierButton.dataset.srmSupplierAction;
    if (action === 'view') {
      if (currentPath.includes('/supplier-admission')) {
        return `/srm/supplier-admission/detail/${supplierId}`;
      }
      if (currentPath.includes('/supplier-qualifications')) {
        return `/srm/supplier-qualifications/detail/${supplierId}`;
      }
      if (currentPath.includes('/supplier-users')) {
        return `/srm/supplier-users/detail/${supplierId}`;
      }
      return `/srm/suppliers/detail/${supplierId}`;
    }
    if (action === 'update-profile') {
      if (currentPath.includes('/supplier-qualifications')) {
        return `/srm/supplier-qualifications/edit/${supplierId}`;
      }
      if (currentPath.includes('/supplier-users')) {
        return `/srm/supplier-users/edit/${supplierId}`;
      }
      return `/srm/suppliers/edit/${supplierId}`;
    }
    if (['approve', 'reject'].includes(action)) {
      return `/srm/supplier-admission/audit/${supplierId}`;
    }
  }

  const sourcingButton = event.target.closest('[data-srm-sourcing-action]');
  if (sourcingButton) {
    const action = sourcingButton.dataset.srmSourcingAction;
    const inquiryId = sourcingButton.dataset.inquiryId || 'DEMO-001';
    const quotationId = sourcingButton.dataset.quotationId || 'DEMO-001';
    if (action === 'new-inquiry') {
      return '/srm/inquiries/create';
    }
    if (action === 'select-inquiry') {
      return currentPath.includes('/price-compare')
        ? `/srm/price-compare/detail/${inquiryId}`
        : `/srm/inquiries/detail/${inquiryId}`;
    }
    if (action === 'select-quotation') {
      return `/srm/quotations/detail/${quotationId}`;
    }
    if (action === 'submit-quotation') {
      return `/srm/quotations/submit/${quotationId}`;
    }
  }

  const purchaseButton = event.target.closest('[data-srm-po-action]');
  if (purchaseButton) {
    const action = purchaseButton.dataset.srmPoAction;
    const orderId = purchaseButton.dataset.purchaseOrderId || 'DEMO-001';
    const confirmId = purchaseButton.dataset.confirmId || orderId;
    if (action === 'new-order') {
      return '/srm/purchase-orders/create';
    }
    if (action === 'select-order') {
      return currentPath.includes('/order-change-records')
        ? `/srm/purchase-orders/detail/${orderId}`
        : `/srm/purchase-orders/detail/${orderId}`;
    }
    if (action === 'select-confirm') {
      return `/srm/order-confirms/detail/${confirmId}`;
    }
    if (['accept-order', 'partial-order', 'reject-order'].includes(action)) {
      return `/srm/purchase-orders/confirm/${orderId}`;
    }
  }

  const deliveryButton = event.target.closest('[data-srm-delivery-action]');
  if (deliveryButton) {
    const action = deliveryButton.dataset.srmDeliveryAction;
    const noticeId = deliveryButton.dataset.deliveryNoticeId || 'DEMO-001';
    if (action === 'new-notice') {
      return '/srm/delivery-notices/create';
    }
    if (action === 'select-notice') {
      return currentPath.includes('/delivery-integration-records')
        ? `/srm/delivery-integration-records/detail/${noticeId}`
        : `/srm/delivery-notices/detail/${noticeId}`;
    }
  }

  const fulfillmentButton = event.target.closest('[data-srm-fulfillment-action]');
  if (fulfillmentButton) {
    const action = fulfillmentButton.dataset.srmFulfillmentAction;
    const resultId = fulfillmentButton.dataset.fulfillmentResultId || 'DEMO-001';
    const reconciliationId = fulfillmentButton.dataset.reconciliationId || 'DEMO-001';
    const invoiceId = fulfillmentButton.dataset.invoiceId || 'DEMO-001';
    if (action === 'manual-result') {
      return '/srm/fulfillment-results/create';
    }
    if (action === 'new-reconciliation') {
      return '/srm/reconciliations/create';
    }
    if (action === 'new-invoice') {
      return '/srm/invoices/create';
    }
    if (action === 'select-result') {
      return currentPath.includes('/fulfillment-exceptions')
        ? `/srm/fulfillment-exceptions/detail/${resultId}`
        : `/srm/fulfillment-results/detail/${resultId}`;
    }
    if (action === 'select-reconciliation') {
      return `/srm/reconciliations/detail/${reconciliationId}`;
    }
    if (action === 'select-invoice') {
      return `/srm/invoices/detail/${invoiceId}`;
    }
    if (['supplier-confirm', 'submit-reconciliation', 'reject-reconciliation'].includes(action)) {
      return `/srm/reconciliations/confirm/${reconciliationId}`;
    }
  }

  return null;
}

document.addEventListener('submit', (event) => {
  if (event.target.matches('[data-password-form]')) {
    event.preventDefault();
    const form = event.target;
    const message = form.querySelector('[data-password-message]');
    const oldPassword = form.elements.oldPassword.value.trim();
    const newPassword = form.elements.newPassword.value.trim();
    const confirmPassword = form.elements.confirmPassword.value.trim();

    if (!oldPassword || !newPassword || !confirmPassword) {
      message.hidden = false;
      message.textContent = '请完整填写原密码、新密码和确认密码。';
      return;
    }
    if (newPassword.length < 6) {
      message.hidden = false;
      message.textContent = '新密码至少需要 6 位。';
      return;
    }
    if (newPassword !== confirmPassword) {
      message.hidden = false;
      message.textContent = '两次输入的新密码不一致。';
      return;
    }

    message.hidden = false;
    message.textContent = '当前为预览模式，已完成前端校验；真实修改需接入正式认证服务。';
    return;
  }

  if (!event.target.matches('[data-login-form]')) {
    return;
  }

  event.preventDefault();
  const form = event.target;
  const session = authenticate(form.elements.username.value.trim(), form.elements.password.value);
  if (!session) {
    loginError = '账号或密码错误，请使用演示账号登录。';
    render();
    return;
  }

  loginError = '';
  setSession(session);
  navigate('/dashboard');
  render();
});

window.addEventListener('hashchange', render);
window.addEventListener('srm:data-ready', render);
render();
