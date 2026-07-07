const defaultSrmApiBaseUrl = 'http://127.0.0.1:8080/api/srm';

export function getSrmApiBaseUrl() {
  if (window.__PLATFORM_SRM_API_BASE_URL__) {
    return window.__PLATFORM_SRM_API_BASE_URL__;
  }
  if (window.__PLATFORM_API_BASE_URL__) {
    return window.__PLATFORM_API_BASE_URL__.replace('/api/platform', '/api/srm');
  }
  return defaultSrmApiBaseUrl;
}

export async function getSrmDashboardSummary(headers = {}) {
  return get('/dashboard/summary', headers);
}

export async function getSrmDashboardOrderStatus(headers = {}) {
  return get('/dashboard/order-status', headers);
}

export async function getSrmDashboardDeliveryStatus(headers = {}) {
  return get('/dashboard/delivery-status', headers);
}

export async function getSrmDashboardRecentOrders(headers = {}) {
  return get('/dashboard/recent-orders', headers);
}

export async function getSrmDashboardRecentDeliveries(headers = {}) {
  return get('/dashboard/recent-deliveries', headers);
}

export async function getSrmDashboardAlerts(headers = {}) {
  return get('/dashboard/alerts', headers);
}

async function get(path, headers) {
  const response = await fetch(`${getSrmApiBaseUrl()}${path}`, { headers });
  if (!response.ok) {
    throw new Error(`SRM API request failed: ${response.status}`);
  }
  return response.json();
}
