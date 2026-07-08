import { menus } from './config/menu.js';
import { findRoute } from './config/routes.js';
import {
  authenticate,
  canAccessRoute,
  getVisibleMenusForSession,
  headersForSession
} from './mock/foundation-data.js';
import { renderDashboard, renderLogin, renderPage } from './pages/placeholders.js';
import { handleSrmDeliveryNoticeAction } from './views/srm/delivery-notices.js';
import { handleSrmFulfillmentSettlementAction } from './views/srm/fulfillment-settlement.js';
import { handleSrmPurchaseOrderAction } from './views/srm/purchase-orders.js';
import { handleSrmSupplierAction } from './views/srm/suppliers.js';
import { handleSrmSourcingAction } from './views/srm/sourcing.js';

const app = document.querySelector('#app');
const sessionKey = 'supply-chain-saas-platform.session';
const menuExpandKey = 'supply-chain-saas-platform.menu-expanded';
const platformApiBaseUrl = window.__PLATFORM_API_BASE_URL__ || 'http://127.0.0.1:8080/api/platform';

let loginError = '';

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
    return new Set(JSON.parse(localStorage.getItem(menuExpandKey) || '[]'));
  } catch {
    localStorage.removeItem(menuExpandKey);
    return new Set();
  }
}

function setExpandedMenuKeys(keys) {
  localStorage.setItem(menuExpandKey, JSON.stringify([...keys]));
}

function toggleExpandedMenuKey(key) {
  const expandedKeys = getExpandedMenuKeys();
  if (expandedKeys.has(key)) {
    expandedKeys.delete(key);
  } else {
    expandedKeys.add(key);
  }
  setExpandedMenuKeys(expandedKeys);
}

function renderSidebar(activePath, visibleMenus) {
  const expandedKeys = getExpandedMenuKeys();
  const activeKeys = getActiveMenuKeys(visibleMenus, activePath);
  const openKeys = new Set([...expandedKeys, ...activeKeys]);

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
      <button class="menu-title" type="button" data-menu-toggle="${menuKey}" aria-expanded="${opened}">
        <span class="menu-badge">${menu.badge}</span>
        <span>${menu.title}</span>
        <span class="menu-caret">${opened ? '▾' : '▸'}</span>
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
        <button class="submenu-group-title" type="button" data-menu-toggle="${nodeKey}" aria-expanded="${opened}">
          <span>${node.title}</span>
          <span class="menu-caret">${opened ? '▾' : '▸'}</span>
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
  const visibleMenus = getVisibleMenusForSession(session, menus);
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

  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar(activePath, visibleMenus)}
      <main class="main-area">
        <header class="topbar">
          <div>
            <strong>${route.title}</strong>
            <span>${session.user.displayName} · ${session.user.tenantCode || 'PLATFORM'} · ${session.user.roleCodes.join(', ')}</span>
          </div>
          <button class="ghost-button" data-logout>退出</button>
        </header>
        <div class="content">
          ${content}
        </div>
      </main>
    </div>
  `;

  if (currentPath === '/dashboard') {
    updateHealthStatus(session);
  }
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
    toggleExpandedMenuKey(menuToggle.dataset.menuToggle);
    render();
    return;
  }

  const routeButton = event.target.closest('[data-route]');
  if (routeButton) {
    navigate(routeButton.dataset.route);
  }

  const demoButton = event.target.closest('[data-login-user]');
  if (demoButton) {
    const form = document.querySelector('[data-login-form]');
    form.elements.username.value = demoButton.dataset.loginUser;
    form.elements.password.value = demoButton.dataset.loginPass;
  }

  if (event.target.closest('[data-logout]')) {
    clearSession();
    navigate('/login');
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
        ? `/srm/order-change-records/detail/${orderId}`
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
render();
