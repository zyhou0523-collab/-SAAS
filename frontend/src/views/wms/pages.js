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
  return pageShell('WMS Dashboard', 'Stage 6.5 MySQL validation, base-data commands and inbound draft contracts for tenant isolation, MDM references and SRM adapter boundaries.', `
    <section class="overview-grid">
      ${dashboardCards.map(([label, value, text]) => metricCard(label, value, text)).join('')}
    </section>
    <section class="section-block">
      <div class="section-title">
        <h3>Stage 6.4 Scope</h3>
        <span>${session.user.tenantCode || 'PLATFORM'}</span>
      </div>
      ${table(['Scope', 'Status', 'Note'], [
        ['Read models', 'MySQL path', 'Warehouse, area, location, inventory, ledger, SN, inbound and outbound read contracts map to WMS tables.'],
        ['Base data writes', 'Minimal commands', 'Warehouse, area and location create/update/enable/disable contracts are aligned.'],
        ['Inbound draft', 'No stock mutation', 'Draft, submit, cancel and close-contract only update document state.'],
        ['SRM-WMS link', 'Preview create', 'SRM delivery notice preview can create a WMS inbound draft without changing SRM.']
      ])}
    </section>
  `);
}

export function renderWmsResourceListPage(route, session) {
  const resource = getResourceFromPath(route.path);
  const meta = resourceMeta[resource] || { title: route.title, group: 'WMS', api: `/api/wms/${resource}` };
  const rows = sampleRows(resource, session);

  return pageShell(meta.title, `${meta.group} read model. Query contract: keyword, status, warehouseId, warehouseCode, areaId, locationId, materialCode, supplierCode, customerCode, dateFrom, dateTo, pageNum, pageSize.`, `
    <div class="action-row">
      <button class="ghost-button button-primary" type="button" data-route="${route.path.replace('/list', '/detail/STAGE6-5-DEMO')}">View demo detail</button>
      ${commandButtons(resource)}
    </div>
    ${table(['Code/No.', 'Name/Object', 'Warehouse', 'Material', 'Qty', 'Status', 'Contract API'], rows)}
  `);
}

export function renderWmsResourceDetailPage(route, session) {
  const resource = getResourceFromPath(route.path);
  const id = route.params?.id || 'STAGE6-5-DEMO';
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
          ${field('MDM references', 'plant, storage-location, material, supplier, customer, warehouse, area, location')}
        </div>
      </div>
      <div>
        <div class="section-title">
        <h3>Stage 6.4 Note</h3>
          <span>Contract</span>
        </div>
        ${table(['Item', 'Description'], [
          ['Business writes', 'Warehouse, area, location and inbound draft commands are enabled without inventory mutation.'],
          ['MDM reuse', 'Warehouses, areas, locations, materials, customers and suppliers are represented as references.'],
          ['SRM boundary', 'SRM delivery notice preview creates WMS inbound draft only; SRM source data is unchanged.'],
          ['Options API', '/api/wms/reference/options/{referenceType} and /api/wms/reference/status/{resource}.']
        ])}
      </div>
    </div>
  `);
}

export function renderWmsMobilePage(session) {
  return pageShell('WMS Mobile Operations', 'Mobile WMS remains an independent H5/PDA evolution path. This page reserves platform entry and API contracts only.', `
    ${table(['Mobile capability', 'Reserved API', 'Stage 6.5 status'], [
      ['Scan receive', '/api/wms/mobile/scan-receive', 'Contract reserved'],
      ['Scan pick', '/api/wms/mobile/scan-pick', 'Contract reserved'],
      ['Scan ship', '/api/wms/mobile/scan-ship', 'Contract reserved'],
      ['Mobile tasks', '/api/wms/mobile/tasks', 'Empty list contract'],
      ['Inventory query', '/api/wms/inventories', 'Read model contract'],
      ['SN query', '/api/wms/sns', 'Read model contract']
    ])}
    <p class="muted-text">Current tenant: ${session.user.tenantCode || 'PLATFORM'}. The old mobile implementation is not merged in this stage.</p>
  `);
}

function sampleRows(resource, session) {
  const tenant = session.user.tenantCode || 'PLATFORM';
  const meta = resourceMeta[resource] || { title: resource, api: `/api/wms/${resource}` };
  return [
    [`${resource.toUpperCase()}-DEMO-001`, meta.title, tenantWarehouse(resource), tenantMaterial(resource), sampleQty(resource), statusBadge(sampleStatus(resource)), meta.api],
    [`${resource.toUpperCase()}-TODO-002`, 'Stage 6.4 persistence read target', tenantWarehouse(resource), '-', '-', statusBadge('READ_ONLY'), `${meta.api}/{id}`]
  ];
}

function tenantWarehouse(resource) {
  return ['warehouses', 'areas', 'locations', 'inventories', 'inventory-transactions', 'sns', 'inbound-orders', 'outbound-orders'].includes(resource)
    ? 'WH-A-RAW'
    : '-';
}

function tenantMaterial(resource) {
  return ['inventories', 'inventory-transactions', 'sns', 'inbound-orders', 'outbound-orders'].includes(resource)
    ? 'RM-STEEL-01'
    : '-';
}

function sampleQty(resource) {
  return ['inventories'].includes(resource) ? '1200 KG' : ['inventory-transactions', 'inbound-orders'].includes(resource) ? '100 KG' : '-';
}

function sampleStatus(resource) {
  if (resource === 'inventories') {
    return 'QUALIFIED';
  }
  if (resource === 'inventory-transactions') {
    return 'POSTED';
  }
  if (resource === 'sns') {
    return 'IN_STOCK';
  }
  return 'ENABLED';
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
      <div class="module-tag">WMS Stage 6.5</div>
    </section>
    <section class="section-block">${content}</section>
  `;
}

function commandButtons(resource) {
  if (['warehouses', 'areas', 'locations'].includes(resource)) {
    return `
      <button class="ghost-button button-primary" type="button">Create</button>
      <button class="ghost-button" type="button">Edit</button>
      <button class="ghost-button" type="button">Enable</button>
      <button class="ghost-button" type="button">Disable</button>
      <button class="ghost-button" type="button" disabled>Inventory action disabled</button>
    `;
  }
  if (resource === 'inbound-orders') {
    return `
      <button class="ghost-button button-primary" type="button">Create draft</button>
      <button class="ghost-button" type="button">Submit draft</button>
      <button class="ghost-button" type="button">Cancel draft</button>
      <button class="ghost-button" type="button">SRM preview create</button>
      <button class="ghost-button" type="button" disabled>Receipt posting in Stage 6.6/6.7</button>
    `;
  }
  return `
    <button class="ghost-button" type="button" disabled>Create reserved</button>
    <button class="ghost-button" type="button" disabled>Import reserved</button>
    <button class="ghost-button" type="button" disabled>Export reserved</button>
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
