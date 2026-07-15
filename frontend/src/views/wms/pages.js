const resourceMeta = {
  warehouses: { title: 'Warehouse Master', group: 'Master Data', api: '/api/wms/warehouses' },
  areas: { title: 'Area Master', group: 'Master Data', api: '/api/wms/areas' },
  locations: { title: 'Location Master', group: 'Master Data', api: '/api/wms/locations' },
  'inbound-orders': { title: 'Inbound Order', group: 'Inbound', api: '/api/wms/inbound-orders' },
  receipts: { title: 'Receipt', group: 'Inbound', api: '/api/wms/receipts' },
  'outbound-orders': { title: 'Outbound Order', group: 'Outbound', api: '/api/wms/outbound-orders' },
  'pick-tasks': { title: 'Pick Task', group: 'Outbound', api: '/api/wms/pick-tasks' },
  shipments: { title: 'Shipment', group: 'Outbound', api: '/api/wms/shipments' },
  inventories: { title: 'Inventory', group: 'Inventory', api: '/api/wms/inventories' },
  'inventory-transactions': { title: 'Inventory Transaction', group: 'Inventory', api: '/api/wms/inventory-transactions' },
  sns: { title: 'Serial Number', group: 'Inventory', api: '/api/wms/sns' },
  stocktakes: { title: 'Stocktake', group: 'Stocktake', api: '/api/wms/stocktakes' },
  transfers: { title: 'Transfer', group: 'Transfer', api: '/api/wms/transfers' }
};

const dashboardCards = [
  ['Tenant isolation', 'tenant_id', 'Every WMS business table and API contract is scoped by tenant_id.'],
  ['Module grant', 'WMS', 'The platform module grant decides whether WMS menus and /api/wms/** are available.'],
  ['SRM boundary', 'Event/API', 'SRM delivery notices can become WMS inbound orders in later stages.'],
  ['Mobile work', 'H5/PDA', 'Mobile scan contracts are reserved without migrating the old app wholesale.']
];

export function renderWmsDashboardPage(session) {
  return pageShell('WMS Dashboard', 'Stage 6.2 module skeleton for tenant isolation, SaaS authorization, SRM boundary and mobile contracts.', `
    <section class="overview-grid">
      ${dashboardCards.map(([label, value, text]) => metricCard(label, value, text)).join('')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>Stage 6.2 Scope</h3>
        <span>${session.user.tenantCode || 'PLATFORM'}</span>
      </div>
      ${table(['Scope', 'Status', 'Note'], [
        ['Backend module', 'Reserved', 'module-wms exposes /api/wms/** contracts and does not write business stock data.'],
        ['Database schema', 'Designed', 'wms_* tables include tenant_id, audit fields and tenant indexes.'],
        ['Menu permission', 'Extended', 'WMS menus use moduleCode=WMS and platform permissions.'],
        ['SRM-WMS link', 'Reserved', 'The boundary is documented without changing the SRM sealed flow.']
      ])}
    </section>
  `);
}

export function renderWmsResourceListPage(route, session) {
  const resource = getResourceFromPath(route.path);
  const meta = resourceMeta[resource] || { title: route.title, group: 'WMS', api: `/api/wms/${resource}` };
  const rows = sampleRows(resource, session);

  return pageShell(meta.title, `${meta.group} list skeleton. Real business data will connect to ${meta.api} after Stage 6.3.`, `
    <div class="action-row">
      <button class="ghost-button button-primary" type="button" data-route="${route.path.replace('/list', '/detail/STAGE6-2-DEMO')}">View demo detail</button>
      <button class="ghost-button" type="button" disabled>Create reserved</button>
      <button class="ghost-button" type="button" disabled>Import reserved</button>
      <button class="ghost-button" type="button" disabled>Export reserved</button>
    </div>
    ${table(['Code/No.', 'Name/Object', 'Tenant', 'Status', 'Contract API'], rows)}
  `);
}

export function renderWmsResourceDetailPage(route, session) {
  const resource = getResourceFromPath(route.path);
  const id = route.params?.id || 'STAGE6-2-DEMO';
  const meta = resourceMeta[resource] || { title: route.title, group: 'WMS', api: `/api/wms/${resource}` };
  const listPath = route.listPath || route.path.replace(/\/detail\/:.+$/, '/list');

  return pageShell(`${meta.title} Detail`, `${meta.group} detail skeleton for contract fields and tenant isolation.`, `
    <div class="action-row">
      <button class="ghost-button" type="button" data-route="${listPath}">Back to list</button>
      <button class="ghost-button" type="button" disabled>Edit reserved</button>
      <button class="ghost-button" type="button" disabled>Close reserved</button>
    </div>
    <div class="split-grid">
      <div>
        <div class="section-title">
          <h3>Basic Info</h3>
          <span>${id}</span>
        </div>
        <div class="detail-grid">
          ${field('Current tenant', session.user.tenantCode || 'PLATFORM')}
          ${field('Resource type', resource)}
          ${field('Business id', id)}
          ${field('Contract API', `${meta.api}/${id}`)}
          ${field('Module permission', 'WMS / wms:view')}
          ${field('Data boundary', 'tenant_id')}
        </div>
      </div>
      <div>
        <div class="section-title">
          <h3>Stage 6.2 Note</h3>
          <span>Contract</span>
        </div>
        ${table(['Item', 'Description'], [
          ['Business writes', 'This stage does not execute real stock, SN, receipt, pick or shipment transactions.'],
          ['MDM reuse', 'Warehouses, areas, locations, materials, customers and suppliers should reuse MDM first.'],
          ['SRM boundary', 'SRM delivery notices and WMS inbound orders will be linked by an adapter later.'],
          ['Mobile contracts', 'Mobile scan receive, pick and ship are reserved under /api/wms/mobile/**.']
        ])}
      </div>
    </div>
  `);
}

export function renderWmsMobilePage(session) {
  return pageShell('WMS Mobile Operations', 'Mobile WMS remains an independent H5/PDA evolution path. This page reserves platform entry and API contracts only.', `
    ${table(['Mobile capability', 'Reserved API', 'Stage 6.2 status'], [
      ['Scan receive', '/api/wms/mobile/scan-receive', 'Contract reserved'],
      ['Scan pick', '/api/wms/mobile/scan-pick', 'Contract reserved'],
      ['Scan ship', '/api/wms/mobile/scan-ship', 'Contract reserved'],
      ['Mobile tasks', '/api/wms/mobile/tasks', 'Empty list contract'],
      ['Inventory query', '/api/wms/inventories', 'List contract'],
      ['SN query', '/api/wms/sns', 'List contract']
    ])}
    <p class="muted-text">Current tenant: ${session.user.tenantCode || 'PLATFORM'}. The old mobile implementation is not merged in this stage.</p>
  `);
}

function sampleRows(resource, session) {
  const tenant = session.user.tenantCode || 'PLATFORM';
  const meta = resourceMeta[resource] || { title: resource, api: `/api/wms/${resource}` };
  return [
    [`${resource.toUpperCase()}-DEMO-001`, meta.title, tenant, statusBadge('RESERVED'), meta.api],
    [`${resource.toUpperCase()}-TODO-002`, 'Stage 6.3 read API target', tenant, statusBadge('TODO'), `${meta.api}/{id}`]
  ];
}

function getResourceFromPath(path) {
  const parts = String(path || '').split('/').filter(Boolean);
  return parts[1] || '';
}

function pageShell(title, description, content) {
  return `
    <section class="page-head">
      <div>
        <p class="eyebrow">Warehouse Management System</p>
        <h2>${title}</h2>
        <p>${description}</p>
      </div>
      <div class="module-tag">WMS Stage 6.2</div>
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

function table(headers, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.length ? rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${headers.length}">No data</td></tr>`}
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
  const normalized = String(status || '').toUpperCase();
  const cls = normalized === 'RESERVED' ? 'info' : normalized === 'TODO' ? 'warn' : 'ok';
  return `<span class="badge ${cls}">${status}</span>`;
}
