const realBackendBaseUrl = 'http://127.0.0.1:8081/api/wms';
const previewBaseUrl = 'http://127.0.0.1:8080/api/wms';

export function getWmsApiMode() {
  const params = new URLSearchParams(window.location.search || '');
  const configured = params.get('wmsApiMode')
    || window.__WMS_API_MODE__
    || localStorage.getItem('supply-chain-saas-platform.wms-api-mode');
  return configured === 'preview' ? 'preview' : 'real';
}

export function getWmsApiBaseUrl() {
  if (window.__WMS_API_BASE_URL__) {
    return window.__WMS_API_BASE_URL__;
  }
  return getWmsApiMode() === 'preview' ? previewBaseUrl : realBackendBaseUrl;
}

export async function request(path, options = {}) {
  const url = new URL(`${getWmsApiBaseUrl()}${path}`);
  Object.entries(options.params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: options.body || options.data ? JSON.stringify(options.body || options.data) : undefined
  });
  const payload = await response.json();
  const failedCode = payload?.code !== undefined && ![0, 200].includes(Number(payload.code));
  if (!response.ok || failedCode) {
    throw new Error(payload?.message || payload?.msg || `HTTP ${response.status}`);
  }
  return payload?.data ?? payload;
}

export function normalizePageResult(payload, fallback = {}) {
  if (payload && Array.isArray(payload.list)) {
    return {
      list: payload.list,
      total: Number(payload.total ?? payload.list.length),
      pageNum: Number(payload.pageNum || 1),
      pageSize: Number(payload.pageSize || fallback.pageSize || 10)
    };
  }
  const list = Array.isArray(payload) ? payload : [];
  return {
    list,
    total: Number(fallback.total ?? list.length),
    pageNum: Number(fallback.pageNum || 1),
    pageSize: Number(fallback.pageSize || 10)
  };
}
