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
  window.location.hash = path;
}

function renderSidebar(activePath, visibleMenus) {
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
        ${visibleMenus.map((menu) => renderMenuSection(menu, activePath)).join('')}
      </nav>
    </aside>
  `;
}

function renderMenuSection(menu, activePath) {
  return `
    <section class="menu-group ${hasActiveDescendant(menu, activePath) ? 'open' : ''}">
      <div class="menu-title">
        <span class="menu-badge">${menu.badge}</span>
        <span>${menu.title}</span>
      </div>
      <div class="submenu-list depth-1">
        ${menu.children.map((child) => renderMenuNode(child, activePath, 2)).join('')}
      </div>
    </section>
  `;
}

function renderMenuNode(node, activePath, depth) {
  if (node.children?.length) {
    return `
      <div class="submenu-group depth-${depth} ${hasActiveDescendant(node, activePath) ? 'open' : ''}">
        <div class="submenu-group-title">${node.title}</div>
        <div class="submenu-list depth-${depth + 1}">
          ${node.children.map((child) => renderMenuNode(child, activePath, depth + 1)).join('')}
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
